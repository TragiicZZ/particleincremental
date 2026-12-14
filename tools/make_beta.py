"""Turns the main game files into the beta (tester) copy, or a beta copy back into main.
   python3 tools/make_beta.py to-beta    play/ -> beta/   (admin on, own saves and cache)
   python3 tools/make_beta.py to-main    beta/ -> play/   (release a tested beta to everyone)"""
import sys, json, shutil, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SWAPS = [  # (main text, beta text)
    ("const KEY='pidle.saves'", "const KEY='pidle.beta.saves'"),
    ("let DEV=false;try{", "let DEV=true;try{"),
    ("if(!DEV)$('adminBtn').classList.add('hide');", "DEV=true; // beta: admin always on\nif(!DEV)$('adminBtn').classList.add('hide');"),
    ("localStorage.getItem('pidle.seenVersion')", "localStorage.getItem('pidle.beta.seenVersion')"),
    ("localStorage.setItem('pidle.seenVersion'", "localStorage.setItem('pidle.beta.seenVersion'"),
    ("caches.open('particle-incremental-game')", "caches.open('particle-incremental-beta')"),
    ("<h1>Particle Incremental</h1>", "<h1>Particle Incremental</h1>\n  <p class=\"tag\" style=\"margin:6px 0 0;color:#ff9a9a;font-weight:600\">Beta · Tester Version</p>"),
    ("<title>Particle Incremental</title>", "<title>Particle Incremental Beta</title>"),
]
def convert(src, dst, to_beta):
    os.makedirs(dst, exist_ok=True)
    s = open(os.path.join(src, 'index.html')).read()
    for a, b in SWAPS:
        x, y = (a, b) if to_beta else (b, a)
        if x in s: s = s.replace(x, y)
        elif y not in s: sys.exit(f'Could not find: {x[:60]}')
    open(os.path.join(dst, 'index.html'), 'w').write(s)
    sw = open(os.path.join(src, 'sw.js')).read()
    a, b = "const CACHE='particle-incremental-game';", "const CACHE='particle-incremental-beta';"
    sw = sw.replace(a, b) if to_beta else sw.replace(b, a)
    open(os.path.join(dst, 'sw.js'), 'w').write(sw)
    for f in ['version.json', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png']:
        shutil.copy(os.path.join(src, f), os.path.join(dst, f))
    if to_beta:
        m = json.load(open(os.path.join(dst, 'manifest.webmanifest'))); m['name'] = 'Particle Incremental Beta'; m['short_name'] = 'Particles Beta'
        json.dump(m, open(os.path.join(dst, 'manifest.webmanifest'), 'w'), indent=2)
    else:
        m = json.load(open(os.path.join(dst, 'manifest.webmanifest'))); m['name'] = 'Particle Incremental'; m['short_name'] = 'Particles'
        json.dump(m, open(os.path.join(dst, 'manifest.webmanifest'), 'w'), indent=2)
if __name__ == '__main__':
    mode = sys.argv[1]
    if mode == 'to-beta': convert(os.path.join(R, 'play'), os.path.join(R, 'beta'), True)
    elif mode == 'to-main': convert(os.path.join(R, 'beta'), os.path.join(R, 'play'), False)
    else: sys.exit(__doc__)
    print('done:', mode)
