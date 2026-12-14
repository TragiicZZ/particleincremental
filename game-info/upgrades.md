# Upgrades

Generated from the game code (version 1.0.4). Do not edit by hand; it updates itself.

## How costs work

**Normal levels:** each level costs the previous level's price × the upgrade's cost growth.

**Overcap levels** (the extra levels milestones unlock past the original cap) stack a second multiplier on top: the 1st overcap level costs an extra ×1.75, the 2nd an extra ×1.75² (3.06), the 3rd ×1.75³ (5.36), and so on.

So past the cap, each level costs the previous one × (cost growth × 1.75).

**Example, More Particles** (cost growth ×1.7, cap 30):
- Level 30: 96.39M (normal)
- Level 31: 96.39M × 1.7 × 1.75 = 287M (1st overcap level)
- Level 32: 287M × 1.7 × 1.75 = 853M (2nd overcap level)

In each table, **× vs previous** shows the real jump between levels, so you can see where it speeds up.

## Particles upgrades

| Upgrade | What it does | First cost | Cost × per level | Max level | Unlocks |
|---|---|---|---|---|---|
| **Particle Gain** | Each particle you collect is worth 1 more. | 10 particles | ×1.55 | No cap | From the start |
| **More Particles** | Particles appear 20% more often. | 20 particles | ×1.7 | 30 (35 with milestones) | From the start |
| **Gain Multiplier** | Doubles all particle gain. | 250 particles | ×6 | 20 (25 with milestones) | Particle Gain level 5 |
| **Spawn Rate Multiplier** | Multiplies particle spawn rate by ×1.25. | 400 particles | ×5.5 | 10 (15 with milestones) | More Particles level 5 |
| **Particle Collector** | Automatically collects 0.5 particles per second, starting with the oldest. | 1.00K particles | ×2.2 | 20 (25 with milestones) | From the start |

### Particles upgrade costs by level

#### Particle Gain
Normal levels cost **×1.55** the previous one.

| Level | Cost | × vs previous | Overcap | Total spent to reach it |
|---|---|---|---|---|
| 1 | 10 | first level | normal | 10 |
| 2 | 15 | ×1.55 | normal | 25 |
| 3 | 24 | ×1.55 | normal | 49 |
| 4 | 37 | ×1.55 | normal | 86 |
| 5 | 57 | ×1.55 | normal | 143 |
| 6 | 89 | ×1.55 | normal | 232 |
| 7 | 138 | ×1.55 | normal | 370 |
| 8 | 214 | ×1.55 | normal | 584 |
| 9 | 333 | ×1.55 | normal | 917 |
| 10 | 516 | ×1.55 | normal | 1.43K |
| 15 | 4.62K | ×1.55 | normal | 13.00K |
| 20 | 41.33K | ×1.55 | normal | 116K |
| 25 | 370K | ×1.55 | normal | 1.04M |
| 30 | 3.31M | ×1.55 | normal | 9.32M |
| 35 | 29.60M | ×1.55 | normal | 83.42M |
| 40 | 265M | ×1.55 | normal | 746M |
| 45 | 2.37B | ×1.55 | normal | 6.68B |
| 50 | 21.20B | ×1.55 | normal | 59.73B |

#### More Particles
Normal levels cost **×1.7** the previous one. Levels 31-35 are overcap: each costs the previous × 1.7 × 1.75 = **×2.975**.

| Level | Cost | × vs previous | Overcap | Total spent to reach it |
|---|---|---|---|---|
| 1 | 20 | first level | normal | 20 |
| 2 | 34 | ×1.7 | normal | 54 |
| 3 | 57 | ×1.7 | normal | 111 |
| 4 | 98 | ×1.7 | normal | 209 |
| 5 | 167 | ×1.7 | normal | 376 |
| 6 | 283 | ×1.7 | normal | 659 |
| 7 | 482 | ×1.7 | normal | 1.14K |
| 8 | 820 | ×1.7 | normal | 1.96K |
| 9 | 1.40K | ×1.7 | normal | 3.36K |
| 10 | 2.37K | ×1.7 | normal | 5.73K |
| 15 | 33.67K | ×1.7 | normal | 81.75K |
| 20 | 478K | ×1.7 | normal | 1.16M |
| 25 | 6.79M | ×1.7 | normal | 16.49M |
| 30 | 96.39M | ×1.7 | normal | 234M |
| 31 | 287M | ×2.975 | overcap #1: extra ×1.75 | 521M |
| 35 | 22.46B | ×2.975 | overcap #5: extra ×16.41 | 33.93B |

#### Gain Multiplier
Normal levels cost **×6** the previous one. Levels 21-25 are overcap: each costs the previous × 6 × 1.75 = **×10.5**.

| Level | Cost | × vs previous | Overcap | Total spent to reach it |
|---|---|---|---|---|
| 1 | 250 | first level | normal | 250 |
| 2 | 1.50K | ×6 | normal | 1.75K |
| 3 | 9.00K | ×6 | normal | 10.75K |
| 4 | 54.00K | ×6 | normal | 64.75K |
| 5 | 324K | ×6 | normal | 389K |
| 6 | 1.94M | ×6 | normal | 2.33M |
| 7 | 11.66M | ×6 | normal | 14.00M |
| 8 | 69.98M | ×6 | normal | 83.98M |
| 9 | 420M | ×6 | normal | 504M |
| 10 | 2.52B | ×6 | normal | 3.02B |
| 15 | 19.59T | ×6 | normal | 23.51T |
| 20 | 152Qa | ×6 | normal | 183Qa |
| 21 | 1.60Qi | ×10.5 | overcap #1: extra ×1.75 | 1.78Qi |
| 25 | 19.44Sx | ×10.5 | overcap #5: extra ×16.41 | 21.49Sx |

#### Spawn Rate Multiplier
Normal levels cost **×5.5** the previous one. Levels 11-15 are overcap: each costs the previous × 5.5 × 1.75 = **×9.625**.

| Level | Cost | × vs previous | Overcap | Total spent to reach it |
|---|---|---|---|---|
| 1 | 400 | first level | normal | 400 |
| 2 | 2.20K | ×5.5 | normal | 2.60K |
| 3 | 12.10K | ×5.5 | normal | 14.70K |
| 4 | 66.55K | ×5.5 | normal | 81.25K |
| 5 | 366K | ×5.5 | normal | 447K |
| 6 | 2.01M | ×5.5 | normal | 2.46M |
| 7 | 11.07M | ×5.5 | normal | 13.53M |
| 8 | 60.90M | ×5.5 | normal | 74.43M |
| 9 | 335M | ×5.5 | normal | 409M |
| 10 | 1.84B | ×5.5 | normal | 2.25B |
| 11 | 17.73B | ×9.625 | overcap #1: extra ×1.75 | 19.98B |
| 15 | 152T | ×9.625 | overcap #5: extra ×16.41 | 170T |

#### Particle Collector
Normal levels cost **×2.2** the previous one. Levels 21-25 are overcap: each costs the previous × 2.2 × 1.75 = **×3.85**.

| Level | Cost | × vs previous | Overcap | Total spent to reach it |
|---|---|---|---|---|
| 1 | 1.00K | first level | normal | 1.00K |
| 2 | 2.20K | ×2.2 | normal | 3.20K |
| 3 | 4.84K | ×2.2 | normal | 8.04K |
| 4 | 10.65K | ×2.2 | normal | 18.69K |
| 5 | 23.43K | ×2.2 | normal | 42.11K |
| 6 | 51.54K | ×2.2 | normal | 93.65K |
| 7 | 113K | ×2.2 | normal | 207K |
| 8 | 249K | ×2.2 | normal | 456K |
| 9 | 549K | ×2.2 | normal | 1.01M |
| 10 | 1.21M | ×2.2 | normal | 2.21M |
| 15 | 62.22M | ×2.2 | normal | 114M |
| 20 | 3.21B | ×2.2 | normal | 5.88B |
| 21 | 12.35B | ×3.85 | overcap #1: extra ×1.75 | 18.22B |
| 25 | 2.71T | ×3.85 | overcap #5: extra ×16.41 | 3.67T |

## Atoms upgrades

| Upgrade | What it does | First cost | Cost × per level | Max level | Unlocks |
|---|---|---|---|---|---|
| **Atomic Boost** | Doubles all particle gain. Kept through resets. | 1 atom | ×3 | 10 (25 with milestones) | From the start |
| **Atomic Yield** | Multiplies atoms gained from resets by ×1.5. | 5 atoms | ×3 | 10 (25 with milestones) | From the start |
| **Atomic Spawn** | Multiplies particle spawn rate by ×1.25. Kept through resets. | 2 atoms | ×3 | 10 (25 with milestones) | From the start |
| **Atomic Collection** | Your Particle Collector picks up 1 more particle each time it collects. | 5 atoms | ×3 | 5 (20 with milestones) | From the start |
| **Atomic Collection Speed** | Your Particle Collector collects ×1.5 faster. | 100 atoms | ×3 | 5 (20 with milestones) | From the start |
| **Keep Collector** | Every reset starts you with a level 1 Particle Collector. | 10 atoms | ×1 | 1 | From the start |

### Atoms upgrade costs by level

#### Atomic Boost
Normal levels cost **×3** the previous one. Levels 11-25 are overcap: each costs the previous × 3 × 1.75 = **×5.25**.

| Level | Cost | × vs previous | Overcap | Total spent to reach it |
|---|---|---|---|---|
| 1 | 1 | first level | normal | 1 |
| 2 | 3 | ×3 | normal | 4 |
| 3 | 9 | ×3 | normal | 13 |
| 4 | 27 | ×3 | normal | 40 |
| 5 | 81 | ×3 | normal | 121 |
| 6 | 243 | ×3 | normal | 364 |
| 7 | 729 | ×3 | normal | 1.09K |
| 8 | 2.19K | ×3 | normal | 3.28K |
| 9 | 6.56K | ×3 | normal | 9.84K |
| 10 | 19.68K | ×3 | normal | 29.52K |
| 11 | 103K | ×5.25 | overcap #1: extra ×1.75 | 133K |
| 15 | 78.50M | ×5.25 | overcap #5: extra ×16.41 | 96.98M |
| 20 | 313B | ×5.25 | overcap #10: extra ×269.39 | 387B |
| 25 | 1.25Qa | ×5.25 | overcap #15: extra ×4421.51 | 1.54Qa |

#### Atomic Yield
Normal levels cost **×3** the previous one. Levels 11-25 are overcap: each costs the previous × 3 × 1.75 = **×5.25**.

| Level | Cost | × vs previous | Overcap | Total spent to reach it |
|---|---|---|---|---|
| 1 | 5 | first level | normal | 5 |
| 2 | 15 | ×3 | normal | 20 |
| 3 | 45 | ×3 | normal | 65 |
| 4 | 135 | ×3 | normal | 200 |
| 5 | 405 | ×3 | normal | 605 |
| 6 | 1.22K | ×3 | normal | 1.82K |
| 7 | 3.65K | ×3 | normal | 5.46K |
| 8 | 10.94K | ×3 | normal | 16.40K |
| 9 | 32.80K | ×3 | normal | 49.20K |
| 10 | 98.42K | ×3 | normal | 148K |
| 11 | 517K | ×5.25 | overcap #1: extra ×1.75 | 664K |
| 15 | 393M | ×5.25 | overcap #5: extra ×16.41 | 485M |
| 20 | 1.57T | ×5.25 | overcap #10: extra ×269.39 | 1.93T |
| 25 | 6.24Qa | ×5.25 | overcap #15: extra ×4421.51 | 7.71Qa |

#### Atomic Spawn
Normal levels cost **×3** the previous one. Levels 11-25 are overcap: each costs the previous × 3 × 1.75 = **×5.25**.

| Level | Cost | × vs previous | Overcap | Total spent to reach it |
|---|---|---|---|---|
| 1 | 2 | first level | normal | 2 |
| 2 | 6 | ×3 | normal | 8 |
| 3 | 18 | ×3 | normal | 26 |
| 4 | 54 | ×3 | normal | 80 |
| 5 | 162 | ×3 | normal | 242 |
| 6 | 486 | ×3 | normal | 728 |
| 7 | 1.46K | ×3 | normal | 2.19K |
| 8 | 4.37K | ×3 | normal | 6.56K |
| 9 | 13.12K | ×3 | normal | 19.68K |
| 10 | 39.37K | ×3 | normal | 59.05K |
| 11 | 207K | ×5.25 | overcap #1: extra ×1.75 | 266K |
| 15 | 157M | ×5.25 | overcap #5: extra ×16.41 | 194M |
| 20 | 626B | ×5.25 | overcap #10: extra ×269.39 | 774B |
| 25 | 2.50Qa | ×5.25 | overcap #15: extra ×4421.51 | 3.09Qa |

#### Atomic Collection
Normal levels cost **×3** the previous one. Levels 6-20 are overcap: each costs the previous × 3 × 1.75 = **×5.25**.

| Level | Cost | × vs previous | Overcap | Total spent to reach it |
|---|---|---|---|---|
| 1 | 5 | first level | normal | 5 |
| 2 | 15 | ×3 | normal | 20 |
| 3 | 45 | ×3 | normal | 65 |
| 4 | 135 | ×3 | normal | 200 |
| 5 | 405 | ×3 | normal | 605 |
| 6 | 2.13K | ×5.25 | overcap #1: extra ×1.75 | 2.73K |
| 7 | 11.16K | ×5.25 | overcap #2: extra ×3.06 | 13.89K |
| 8 | 58.60K | ×5.25 | overcap #3: extra ×5.36 | 72.50K |
| 9 | 308K | ×5.25 | overcap #4: extra ×9.38 | 380K |
| 10 | 1.62M | ×5.25 | overcap #5: extra ×16.41 | 2.00M |
| 15 | 6.44B | ×5.25 | overcap #10: extra ×269.39 | 7.96B |
| 20 | 25.69T | ×5.25 | overcap #15: extra ×4421.51 | 31.74T |

#### Atomic Collection Speed
Normal levels cost **×3** the previous one. Levels 6-20 are overcap: each costs the previous × 3 × 1.75 = **×5.25**.

| Level | Cost | × vs previous | Overcap | Total spent to reach it |
|---|---|---|---|---|
| 1 | 100 | first level | normal | 100 |
| 2 | 300 | ×3 | normal | 400 |
| 3 | 900 | ×3 | normal | 1.30K |
| 4 | 2.70K | ×3 | normal | 4.00K |
| 5 | 8.10K | ×3 | normal | 12.10K |
| 6 | 42.52K | ×5.25 | overcap #1: extra ×1.75 | 54.63K |
| 7 | 223K | ×5.25 | overcap #2: extra ×3.06 | 278K |
| 8 | 1.17M | ×5.25 | overcap #3: extra ×5.36 | 1.45M |
| 9 | 6.15M | ×5.25 | overcap #4: extra ×9.38 | 7.60M |
| 10 | 32.31M | ×5.25 | overcap #5: extra ×16.41 | 39.91M |
| 15 | 129B | ×5.25 | overcap #10: extra ×269.39 | 159B |
| 20 | 514T | ×5.25 | overcap #15: extra ×4421.51 | 635T |

## Molecules upgrades

| Upgrade | What it does | First cost | Cost × per level | Max level | Unlocks |
|---|---|---|---|---|---|
| **Golden Collector** | Your Particle Collector can collect golden particles too. | 1 molecule | ×1 | 1 | From the start |
| **Golden Chance** | Golden particles appear 1% more often. | 3 molecules | ×2 | 9 | From the start |
| **Auto-Buy Particle Upgrades** | Automatically buys particle upgrades, cheapest first. | 5 molecules | ×1 | 1 | From the start |
| **Passive Atoms** | Every second, gain 1% of the atoms your atom reset would give, without resetting. +1% per level. | 500 molecules | ×2.5 | 10 | From the start |
| **Auto-Buy Atom Upgrades** | Automatically buys atom upgrades, cheapest first. | 1.00K molecules | ×1 | 1 | From the start |

### Molecules upgrade costs by level

#### Golden Chance
Normal levels cost **×2** the previous one.

| Level | Cost | × vs previous | Overcap | Total spent to reach it |
|---|---|---|---|---|
| 1 | 3 | first level | normal | 3 |
| 2 | 6 | ×2 | normal | 9 |
| 3 | 12 | ×2 | normal | 21 |
| 4 | 24 | ×2 | normal | 45 |
| 5 | 48 | ×2 | normal | 93 |
| 6 | 96 | ×2 | normal | 189 |
| 7 | 192 | ×2 | normal | 381 |
| 8 | 384 | ×2 | normal | 765 |
| 9 | 768 | ×2 | normal | 1.53K |

#### Passive Atoms
Normal levels cost **×2.5** the previous one.

| Level | Cost | × vs previous | Overcap | Total spent to reach it |
|---|---|---|---|---|
| 1 | 500 | first level | normal | 500 |
| 2 | 1.25K | ×2.5 | normal | 1.75K |
| 3 | 3.13K | ×2.5 | normal | 4.88K |
| 4 | 7.81K | ×2.5 | normal | 12.69K |
| 5 | 19.53K | ×2.5 | normal | 32.22K |
| 6 | 48.83K | ×2.5 | normal | 81.05K |
| 7 | 122K | ×2.5 | normal | 203K |
| 8 | 305K | ×2.5 | normal | 508K |
| 9 | 763K | ×2.5 | normal | 1.27M |
| 10 | 1.91M | ×2.5 | normal | 3.18M |

