# Particle Incremental

An incremental idle game: catch particles, build atoms and molecules, and level up the Particle Accelerator.

**Download for Windows:** https://tragiiczz.github.io/particleincremental/

The app loads the game from `play/`, so updates reach players without reinstalling.
To release an update: change `play/index.html`, raise `GAME_VERSION` in it, and add the new version and its changes to `play/version.json`.

## Beta (testers)
- `beta/` is the tester copy of the game: the admin menu is always on, saves are separate, and every change lands here first.
- Testers download it from the download page with `#dev` added to the address.
- Releasing a tested beta to everyone: `python3 tools/make_beta.py to-main`, then push.

## Game info
`game-info/` lists every upgrade's costs, scaling and caps, plus the reset formulas and milestones. It is generated from the game code by `tools/gen_info.js`, and a GitHub Action regenerates it whenever the game changes.
