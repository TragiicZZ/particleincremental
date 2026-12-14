// Builds the game-info/ pages from the game's own code (beta/index.html, the newest version).
// Run: node tools/gen_info.js   (GitHub runs this automatically whenever the game changes)
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'beta', 'index.html'), 'utf8');
const js = html.match(/<script>([\s\S]*?)<\/script>\s*<\/body>/)[1];
const num = name => { const m = js.match(new RegExp('[\\s,]' + name + '\\s*=\\s*([0-9.e+*/() -]+)[,;]')); return m && /^[0-9.e+*\/() -]+$/.test(m[1]) ? Function('return ' + m[1])() : null; };
function block(start) { // the [...] that follows `start`
  let i = js.indexOf(start); if (i < 0) throw new Error('not found: ' + start);
  i = js.indexOf('[', i); let d = 0, j = i;
  for (; j < js.length; j++) { if (js[j] === '[') d++; else if (js[j] === ']' && --d === 0) break; }
  return js.slice(i, j + 1);
}
// eff functions are never called here, so the names they use do not need to exist
const UP = new Function('return ' + block('const UP='))();
const MS = new Function('return ' + block('const MS='))();
const C = {}; for (const n of ['BASE_EVERY','GOLD_CHANCE','GOLD_MULT','AUTO','GMULT','SMULT','ATOM_AT','ATOM_POW','MOL_NEED','MOL_POW','LVL_BONUS','OVERCAP','MOL_AT','ATOM_CAP2']) C[n] = num(n);
const ver = (js.match(/const GAME_VERSION='([^']+)'/) || [])[1];
const LIFE = (js.match(/const life=\(\)=>(\d+)/) || [])[1];

const CUR = { p: 'Particles', a: 'Atoms', m: 'Molecules', t: 'Matter' };
const curOf = u => u.cur || 'p';
const extra = u => u.max === Infinity || u.max === 1 || u.cur === 'm' || u.cur === 'q' ? 0 : 5 + (u.cur === 'a' ? (['a_collect', 'a_cspeed'].includes(u.id) ? 5 : 10) : 0) + (u.id === 'smult' ? 5 : 0);
const costAt = (u, l) => Math.floor(u.base * u.mult ** l * (u.max !== Infinity && l >= u.max ? C.OVERCAP ** (l - u.max + 1) : 1));
const S = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'Dc'];
const short = n => { if (!isFinite(n)) return '∞'; if (n < 1000) return String(+n.toFixed(2)); const e = Math.floor(Math.log10(n) / 3); if (e >= S.length) return n.toExponential(2); const v = n / 1000 ** e; return (v >= 100 ? v.toFixed(0) : v.toFixed(2)) + S[e]; };
const cell = t => String(t).replace(/\|/g, '/');
const req = u => u.reqMs ? `Milestone ${u.reqMs + 1}` : u.req ? `${UP.find(x => x.id === u.req.id).name} level ${u.req.lv}` : u.reqGem ? `Discover ${u.reqGem}` : 'From the start';
const maxTxt = u => u.max === Infinity ? 'No cap' : extra(u) ? `${u.max} (${u.max + extra(u)} with milestones)` : String(u.max);

let md = `# Upgrades\n\nGenerated from the game code (version ${ver}). Do not edit by hand; it updates itself.\n\n`;
{ const ex = UP.find(u => u.id === 'more') || UP.find(u => u.max !== Infinity && u.max > 1);
  const c0 = costAt(ex, ex.max - 1), c1 = costAt(ex, ex.max), c2 = costAt(ex, ex.max + 1);
  md += `## How costs work\n\n**Normal levels:** each level costs the previous level's price × the upgrade's cost growth.\n\n` +
  `**Overcap levels** (the extra levels milestones unlock past the original cap) stack a second multiplier on top: the 1st overcap level costs an extra ×${C.OVERCAP}, the 2nd an extra ×${C.OVERCAP}² (${+(C.OVERCAP ** 2).toFixed(2)}), the 3rd ×${C.OVERCAP}³ (${+(C.OVERCAP ** 3).toFixed(2)}), and so on.\n\n` +
  `So past the cap, each level costs the previous one × (cost growth × ${C.OVERCAP}).\n\n` +
  `**Example, ${ex.name}** (cost growth ×${ex.mult}, cap ${ex.max}):\n` +
  `- Level ${ex.max}: ${short(c0)} (normal)\n` +
  `- Level ${ex.max + 1}: ${short(c0)} × ${ex.mult} × ${C.OVERCAP} = ${short(c1)} (1st overcap level)\n` +
  `- Level ${ex.max + 2}: ${short(c1)} × ${ex.mult} × ${C.OVERCAP} = ${short(c2)} (2nd overcap level)\n\n` +
  `In each table, **× vs previous** shows the real jump between levels, so you can see where it speeds up.\n\n`; }

let csv = 'currency,upgrade,description,base cost,cost growth per level,max level,max with milestones,unlocks\n';
for (const k of ['p', 'a', 'm', 't']) {
  const list = UP.filter(u => curOf(u) === k);
  md += `## ${CUR[k]} upgrades\n\n| Upgrade | What it does | First cost | Cost × per level | Max level | Unlocks |\n|---|---|---|---|---|---|\n`;
  for (const u of list) {
    md += `| **${cell(u.name)}** | ${cell(u.desc)} | ${short(u.base)} ${u.base === 1 ? CUR[k].toLowerCase().replace(/s$/, '') : CUR[k].toLowerCase()} | ×${u.mult} | ${maxTxt(u)} | ${req(u)} |\n`;
    csv += [CUR[k], u.name, u.desc, u.base, u.mult, u.max === Infinity ? '' : u.max, u.max === Infinity ? '' : u.max + extra(u), req(u)].map(x => `"${String(x).replace(/"/g, '""')}"`).join(',') + '\n';
  }
  md += `\n### ${CUR[k]} upgrade costs by level\n\n`;
  for (const u of list.filter(u => u.max !== 1)) {
    const top = u.max === Infinity ? 50 : u.max + extra(u);
    const show = [...Array(top).keys()]; // every level
    let total = 0, rows = [];
    for (let l = 0; l < top; l++) {
      const c = costAt(u, l); total += c; if (!show.includes(l)) continue;
      const oc = u.max !== Infinity && l >= u.max ? l - u.max + 1 : 0;
      const step = l ? (u.mult * (oc ? C.OVERCAP : 1)) : null;
      rows.push(`| ${l + 1} | ${short(c)} | ${step ? '×' + +step.toFixed(3) : 'first level'} | ${oc ? `overcap #${oc}: extra ×${+(C.OVERCAP ** oc).toFixed(2)}` : 'normal'} | ${short(total)} |`);
    }
    const capNote = u.max !== Infinity && extra(u) ? ` Levels ${u.max + 1}-${u.max + extra(u)} are overcap: each costs the previous × ${u.mult} × ${C.OVERCAP} = **×${+(u.mult * C.OVERCAP).toFixed(3)}**.` : '';
    md += `#### ${u.name}\nNormal levels cost **×${u.mult}** the previous one.${capNote}\n\n| Level | Cost | × vs previous | Overcap | Total spent to reach it |\n|---|---|---|---|---|\n${rows.join('\n')}\n\n`;
  }
}
fs.mkdirSync(path.join(ROOT, 'game-info'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'game-info', 'upgrades.md'), md);
fs.writeFileSync(path.join(ROOT, 'game-info', 'upgrades.csv'), csv);

let pr = `# Progression and formulas\n\nGenerated from the game code (version ${ver}).\n\n`;
pr += `## Particles\n- Spawn rate at the start: ${short(1 / C.BASE_EVERY)} per second (More Particles adds +20% of that per level).\n- Particles last ${LIFE} seconds before fading. At most 160 are on screen; extra spawns still pay out through the collector.\n- Golden particles: ${C.GOLD_CHANCE * 100}% chance each (after your first atom), worth ×${C.GOLD_MULT}.\n- Particle Collector: ${C.AUTO} grabs per second per level.\n- Gain Multiplier: ×${C.GMULT} per level. Spawn Rate Multiplier: ×${C.SMULT} per level.\n\n`;
pr += `## Atoms (first reset)\n- Unlocks at ${short(C.ATOM_AT)} particles.\n- Atoms from a reset = (particles ÷ ${short(C.ATOM_AT)}) ^ ${C.ATOM_POW}, times Atomic Yield and milestone bonuses, rounded down to 0.1.\n- Example without bonuses: ` + [1e4, 4e4, 1e6, 1e8, 1e10].map(p => `${short(p)} → ${(Math.floor((p / C.ATOM_AT) ** C.ATOM_POW * 10 + 1e-9) / 10)}`).join(', ') + `.\n- Atom resets are held at ${short(C.MOL_AT / 10)} atoms until your first molecule, then at ${short(C.ATOM_CAP2 / 10)} until Milestone 2.\n- Resets particles and particle upgrades.\n\n`;
pr += `## Molecules (second reset)\n- Needs ${short(C.MOL_NEED / 10)} atoms that you own (atoms from an atom reset you have not done yet do not count).\n- Your first molecule is always exactly 1.\n- After that: molecules = (atoms ÷ ${short(C.MOL_NEED / 10)}) ^ ${Math.abs(C.MOL_POW - 1 / 3) < 1e-9 ? '1/3' : +C.MOL_POW.toFixed(3)}, rounded down to 0.1. Example: ` + [1e6, 8e6, 3.5e7, 1e9].map(a => `${short(a)} → ${Math.floor((a / (C.MOL_NEED / 10)) ** C.MOL_POW * 10 + 1e-9) / 10}`).join(', ') + `.\n- Resets particles, atoms, and all particle and atom upgrades.\n\n`;
pr += `## Milestones\n| # | Name | Unlocks at | Rewards |\n|---|---|---|---|\n` + MS.map((m, i) => `| ${i + 1} | ${m.name} | ${i === 0 ? 'Free with your first molecule' : m.need + ' molecules earned in total (nothing is spent)'} | ${m.rewards.join('; ')} |`).join('\n') + '\n\n';
pr += `## Matter (molecule upgrade: Unlock Matter, 1,000 molecules)\n- Feed molecules into the core; they are used up.\n- Matter per minute = 1% for every 1,000 molecules fed, up to 10% a minute (10,000 fed), or 20% a minute (20,000 fed) at Accelerator level 30.\n- What you fed is kept through molecule resets, and Matter keeps forming while minimized.\n\n`;
pr += `## Particle Accelerator (leveling)\n- Click as the beams meet: Perfect = 2 Energy, Good = 1. Each hit in a row adds +10% Energy, up to ×3; a miss resets the streak.\n- Energy for the next level = 10 × 1.35 ^ level. Each level gives +${C.LVL_BONUS * 100}% particle gain. Levels last through atom resets; a molecule reset sets them back to 0.\n- Level 10: ×2 particle spawn rate.\n- Level 15: ×2 atom gain, and every level (including earlier ones) gives +10% particle gain instead of +5%.\n- Level 20: ×1.5 molecule gain.\n- Level 25: ×2 collector speed, and +10% atom gain per level (earlier levels too).\n- Level 30: Matter cap raised to 20% a minute (20,000 molecules fed).\n- Example: ` + [1, 5, 10, 20, 30].map(L => { let t = 0; for (let l = 0; l < L; l++) t += Math.floor(10 * 1.35 ** l); return `level ${L} needs ${short(t)} total Energy`; }).join(', ') + `.\n`;
fs.writeFileSync(path.join(ROOT, 'game-info', 'progression.md'), pr);
fs.writeFileSync(path.join(ROOT, 'game-info', 'README.md'), `# Game Info (for the developer)\n\nEverything here is generated from the game code and updates itself whenever the game changes.\n\n- [upgrades.md](upgrades.md): every upgrade with its cost, cost growth, caps and a cost table by level\n- [upgrades.csv](upgrades.csv): the same upgrades as a spreadsheet\n- [progression.md](progression.md): spawn rates, reset formulas, milestones and accelerator leveling\n\nSource: the beta (newest) version, ${ver}.\n`);
console.log('game-info written for version', ver);
