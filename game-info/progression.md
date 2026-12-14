# Progression and formulas

Generated from the game code (version 1.0.38).

## Particles
- Spawn rate at the start: 0.5 per second (More Particles adds +20% of that per level).
- Particles last 7 seconds before fading. At most 160 are on screen; extra spawns still pay out through the collector.
- Golden particles: 1% chance each (after your first atom), worth ×10.
- Particle Collector: 0.5 grabs per second per level.
- Gain Multiplier: ×2 per level. Spawn Rate Multiplier: ×1.25 per level.

## Atoms (first reset)
- Unlocks at 10.00K particles.
- Atoms from a reset = (particles ÷ 10.00K) ^ 0.5, times Atomic Yield and milestone bonuses, rounded down to 0.1.
- Example without bonuses: 10.00K → 1, 40.00K → 2, 1.00M → 10, 100M → 100, 10.00B → 1000.
- Atom resets are held at 1.00M atoms until your first molecule, then at 5.00B until Milestone 2.
- Resets particles and particle upgrades.

## Molecules (second reset)
- Needs 1.00M atoms that you own (atoms from an atom reset you have not done yet do not count).
- Your first molecule is always exactly 1.
- After that: molecules = (atoms ÷ 1.00M) ^ 1/3, rounded down to 0.1. Example: 1.00M → 1, 8.00M → 2, 35.00M → 3.2, 1.00B → 10.
- Resets particles, atoms, and all particle and atom upgrades.

## Milestones
| # | Name | Unlocks at | Rewards |
|---|---|---|---|
| 1 | First Molecule | Free with your first molecule | ×2 particle gain; ×1.5 particle spawn rate; ×1.5 atom gain; ×1.25 collector speed; +5 max level on every capped upgrade |
| 2 | Molecular Momentum | 20 molecules earned in total (nothing is spent) | ×5 particle gain; +10 max level on capped atom upgrades (+5 for Atomic Collection and Atomic Collection Speed); Start every run with Atomic Collection level 1; Free Keep Collector, kept through molecule resets; Removes the 5B atom reset cap; Unlocks the Particle Accelerator |
| 3 | Molecular Mastery | 1000 molecules earned in total (nothing is spent) | ×2 Energy gain in the Particle Accelerator; ×2 atom gain; Particle upgrades no longer spend particles (you still need enough to buy them); +5 max level on Spawn Rate Multiplier |

## Matter (molecule upgrade: Unlock Matter, 1,000 molecules)
- Feed molecules into the core; they are used up.
- Matter per minute = 1% for every 1,000 molecules fed, up to 10% a minute (10,000 fed), or 20% a minute (20,000 fed) at Accelerator level 30.
- What you fed is kept through molecule resets, and Matter keeps forming while minimized.

## Particle Accelerator (leveling)
- Click as the beams meet: Perfect = 2 Energy, Good = 1. Each hit in a row adds +10% Energy, up to ×3; a miss resets the streak.
- Energy for the next level = 10 × 1.35 ^ level. Each level gives +5% particle gain. Levels last through atom resets; a molecule reset sets them back to 0.
- Level 10: ×2 particle spawn rate.
- Level 15: ×2 atom gain, and every level (including earlier ones) gives +10% particle gain instead of +5%.
- Level 20: ×1.5 molecule gain.
- Level 25: ×2 collector speed, and +10% atom gain per level (earlier levels too).
- Level 30: Matter cap raised to 20% a minute (20,000 molecules fed).
- Example: level 1 needs 10 total Energy, level 5 needs 98 total Energy, level 10 needs 541 total Energy, level 20 needs 11.51K total Energy, level 30 needs 232K total Energy.
