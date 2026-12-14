# Upgrades

Generated from the game code (version 1.0.38). Do not edit by hand; it updates itself.

## How costs work

**Normal levels:** each level costs the previous level's price × the upgrade's cost growth.

**Overcap levels** (the extra levels milestones unlock past the original cap) stack a second multiplier on top: the 1st overcap level costs an extra ×2, the 2nd an extra ×2² (4), the 3rd ×2³ (8), and so on.

So past the cap, each level costs the previous one × (cost growth × 2).

**Example, More Particles** (cost growth ×1.7, cap 30):
- Level 30: 96.39M (normal)
- Level 31: 96.39M × 1.7 × 2 = 328M (1st overcap level)
- Level 32: 328M × 1.7 × 2 = 1.11B (2nd overcap level)

In each table, **× vs previous** shows the real jump between levels, so you can see where it speeds up.

## Particles upgrades

| Upgrade | What it does | First cost | Cost × per level | Max level | Unlocks |
|---|---|---|---|---|---|
| **Particle Gain** | Each particle you collect is worth 1 more. | 10 particles | ×1.55 | No cap | From the start |
| **More Particles** | Particles appear 20% more often. | 20 particles | ×1.7 | 30 (35 with milestones) | From the start |
| **Gain Multiplier** | Doubles all particle gain. | 250 particles | ×6 | 20 (25 with milestones) | Particle Gain level 5 |
| **Spawn Rate Multiplier** | Multiplies particle spawn rate by ×1.25. | 400 particles | ×5.5 | 10 (20 with milestones) | More Particles level 5 |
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
| 11 | 800 | ×1.55 | normal | 2.23K |
| 12 | 1.24K | ×1.55 | normal | 3.47K |
| 13 | 1.92K | ×1.55 | normal | 5.40K |
| 14 | 2.98K | ×1.55 | normal | 8.38K |
| 15 | 4.62K | ×1.55 | normal | 13.00K |
| 16 | 7.16K | ×1.55 | normal | 20.16K |
| 17 | 11.10K | ×1.55 | normal | 31.26K |
| 18 | 17.20K | ×1.55 | normal | 48.46K |
| 19 | 26.67K | ×1.55 | normal | 75.13K |
| 20 | 41.33K | ×1.55 | normal | 116K |
| 21 | 64.07K | ×1.55 | normal | 181K |
| 22 | 99.30K | ×1.55 | normal | 280K |
| 23 | 154K | ×1.55 | normal | 434K |
| 24 | 239K | ×1.55 | normal | 672K |
| 25 | 370K | ×1.55 | normal | 1.04M |
| 26 | 573K | ×1.55 | normal | 1.62M |
| 27 | 888K | ×1.55 | normal | 2.50M |
| 28 | 1.38M | ×1.55 | normal | 3.88M |
| 29 | 2.13M | ×1.55 | normal | 6.02M |
| 30 | 3.31M | ×1.55 | normal | 9.32M |
| 31 | 5.13M | ×1.55 | normal | 14.45M |
| 32 | 7.95M | ×1.55 | normal | 22.40M |
| 33 | 12.32M | ×1.55 | normal | 34.72M |
| 34 | 19.10M | ×1.55 | normal | 53.82M |
| 35 | 29.60M | ×1.55 | normal | 83.42M |
| 36 | 45.88M | ×1.55 | normal | 129M |
| 37 | 71.11M | ×1.55 | normal | 200M |
| 38 | 110M | ×1.55 | normal | 311M |
| 39 | 171M | ×1.55 | normal | 481M |
| 40 | 265M | ×1.55 | normal | 746M |
| 41 | 410M | ×1.55 | normal | 1.16B |
| 42 | 636M | ×1.55 | normal | 1.79B |
| 43 | 986M | ×1.55 | normal | 2.78B |
| 44 | 1.53B | ×1.55 | normal | 4.31B |
| 45 | 2.37B | ×1.55 | normal | 6.68B |
| 46 | 3.67B | ×1.55 | normal | 10.35B |
| 47 | 5.69B | ×1.55 | normal | 16.04B |
| 48 | 8.82B | ×1.55 | normal | 24.86B |
| 49 | 13.67B | ×1.55 | normal | 38.54B |
| 50 | 21.20B | ×1.55 | normal | 59.73B |

#### More Particles
Normal levels cost **×1.7** the previous one. Levels 31-35 are overcap: each costs the previous × 1.7 × 2 = **×3.4**.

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
| 11 | 4.03K | ×1.7 | normal | 9.76K |
| 12 | 6.85K | ×1.7 | normal | 16.61K |
| 13 | 11.65K | ×1.7 | normal | 28.26K |
| 14 | 19.81K | ×1.7 | normal | 48.07K |
| 15 | 33.67K | ×1.7 | normal | 81.75K |
| 16 | 57.25K | ×1.7 | normal | 139K |
| 17 | 97.32K | ×1.7 | normal | 236K |
| 18 | 165K | ×1.7 | normal | 402K |
| 19 | 281K | ×1.7 | normal | 683K |
| 20 | 478K | ×1.7 | normal | 1.16M |
| 21 | 813K | ×1.7 | normal | 1.97M |
| 22 | 1.38M | ×1.7 | normal | 3.36M |
| 23 | 2.35M | ×1.7 | normal | 5.70M |
| 24 | 3.99M | ×1.7 | normal | 9.70M |
| 25 | 6.79M | ×1.7 | normal | 16.49M |
| 26 | 11.54M | ×1.7 | normal | 28.03M |
| 27 | 19.62M | ×1.7 | normal | 47.65M |
| 28 | 33.35M | ×1.7 | normal | 81.00M |
| 29 | 56.70M | ×1.7 | normal | 138M |
| 30 | 96.39M | ×1.7 | normal | 234M |
| 31 | 328M | ×3.4 | overcap #1: extra ×2 | 562M |
| 32 | 1.11B | ×3.4 | overcap #2: extra ×4 | 1.68B |
| 33 | 3.79B | ×3.4 | overcap #3: extra ×8 | 5.46B |
| 34 | 12.88B | ×3.4 | overcap #4: extra ×16 | 18.35B |
| 35 | 43.80B | ×3.4 | overcap #5: extra ×32 | 62.14B |

#### Gain Multiplier
Normal levels cost **×6** the previous one. Levels 21-25 are overcap: each costs the previous × 6 × 2 = **×12**.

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
| 11 | 15.12B | ×6 | normal | 18.14B |
| 12 | 90.70B | ×6 | normal | 109B |
| 13 | 544B | ×6 | normal | 653B |
| 14 | 3.27T | ×6 | normal | 3.92T |
| 15 | 19.59T | ×6 | normal | 23.51T |
| 16 | 118T | ×6 | normal | 141T |
| 17 | 705T | ×6 | normal | 846T |
| 18 | 4.23Qa | ×6 | normal | 5.08Qa |
| 19 | 25.39Qa | ×6 | normal | 30.47Qa |
| 20 | 152Qa | ×6 | normal | 183Qa |
| 21 | 1.83Qi | ×12 | overcap #1: extra ×2 | 2.01Qi |
| 22 | 21.94Qi | ×12 | overcap #2: extra ×4 | 23.95Qi |
| 23 | 263Qi | ×12 | overcap #3: extra ×8 | 287Qi |
| 24 | 3.16Sx | ×12 | overcap #4: extra ×16 | 3.45Sx |
| 25 | 37.91Sx | ×12 | overcap #5: extra ×32 | 41.35Sx |

#### Spawn Rate Multiplier
Normal levels cost **×5.5** the previous one. Levels 11-20 are overcap: each costs the previous × 5.5 × 2 = **×11**.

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
| 11 | 20.26B | ×11 | overcap #1: extra ×2 | 22.52B |
| 12 | 223B | ×11 | overcap #2: extra ×4 | 245B |
| 13 | 2.45T | ×11 | overcap #3: extra ×8 | 2.70T |
| 14 | 26.97T | ×11 | overcap #4: extra ×16 | 29.67T |
| 15 | 297T | ×11 | overcap #5: extra ×32 | 326T |
| 16 | 3.26Qa | ×11 | overcap #6: extra ×64 | 3.59Qa |
| 17 | 35.90Qa | ×11 | overcap #7: extra ×128 | 39.49Qa |
| 18 | 395Qa | ×11 | overcap #8: extra ×256 | 434Qa |
| 19 | 4.34Qi | ×11 | overcap #9: extra ×512 | 4.78Qi |
| 20 | 47.78Qi | ×11 | overcap #10: extra ×1024 | 52.56Qi |

#### Particle Collector
Normal levels cost **×2.2** the previous one. Levels 21-25 are overcap: each costs the previous × 2.2 × 2 = **×4.4**.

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
| 11 | 2.66M | ×2.2 | normal | 4.87M |
| 12 | 5.84M | ×2.2 | normal | 10.71M |
| 13 | 12.86M | ×2.2 | normal | 23.57M |
| 14 | 28.28M | ×2.2 | normal | 51.85M |
| 15 | 62.22M | ×2.2 | normal | 114M |
| 16 | 137M | ×2.2 | normal | 251M |
| 17 | 301M | ×2.2 | normal | 552M |
| 18 | 662M | ×2.2 | normal | 1.21B |
| 19 | 1.46B | ×2.2 | normal | 2.67B |
| 20 | 3.21B | ×2.2 | normal | 5.88B |
| 21 | 14.11B | ×4.4 | overcap #1: extra ×2 | 19.99B |
| 22 | 62.08B | ×4.4 | overcap #2: extra ×4 | 82.06B |
| 23 | 273B | ×4.4 | overcap #3: extra ×8 | 355B |
| 24 | 1.20T | ×4.4 | overcap #4: extra ×16 | 1.56T |
| 25 | 5.29T | ×4.4 | overcap #5: extra ×32 | 6.85T |

## Atoms upgrades

| Upgrade | What it does | First cost | Cost × per level | Max level | Unlocks |
|---|---|---|---|---|---|
| **Atomic Boost** | Doubles all particle gain. Kept through resets. | 1 atom | ×3 | 10 (25 with milestones) | From the start |
| **Atomic Yield** | Multiplies atoms gained from resets by ×1.5. | 5 atoms | ×3 | 10 (25 with milestones) | From the start |
| **Atomic Spawn** | Multiplies particle spawn rate by ×1.25. Kept through resets. | 2 atoms | ×3 | 10 (25 with milestones) | From the start |
| **Atomic Collection** | Your Particle Collector picks up 1 more particle each time it collects. | 5 atoms | ×3 | 5 (15 with milestones) | From the start |
| **Atomic Collection Speed** | Your Particle Collector collects ×1.5 faster. | 100 atoms | ×3 | 5 (15 with milestones) | From the start |
| **Energy Surge** | Each level adds +0.5× to the Energy you gain in the Particle Accelerator (not compounding). | 15.00B atoms | ×3 | 10 (25 with milestones) | Milestone 2 |
| **Keep Collector** | Every reset starts you with a level 1 Particle Collector. | 10 atoms | ×1 | 1 | From the start |

### Atoms upgrade costs by level

#### Atomic Boost
Normal levels cost **×3** the previous one. Levels 11-25 are overcap: each costs the previous × 3 × 2 = **×6**.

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
| 11 | 118K | ×6 | overcap #1: extra ×2 | 148K |
| 12 | 709K | ×6 | overcap #2: extra ×4 | 856K |
| 13 | 4.25M | ×6 | overcap #3: extra ×8 | 5.11M |
| 14 | 25.51M | ×6 | overcap #4: extra ×16 | 30.62M |
| 15 | 153M | ×6 | overcap #5: extra ×32 | 184M |
| 16 | 918M | ×6 | overcap #6: extra ×64 | 1.10B |
| 17 | 5.51B | ×6 | overcap #7: extra ×128 | 6.61B |
| 18 | 33.06B | ×6 | overcap #8: extra ×256 | 39.67B |
| 19 | 198B | ×6 | overcap #9: extra ×512 | 238B |
| 20 | 1.19T | ×6 | overcap #10: extra ×1024 | 1.43T |
| 21 | 7.14T | ×6 | overcap #11: extra ×2048 | 8.57T |
| 22 | 42.85T | ×6 | overcap #12: extra ×4096 | 51.41T |
| 23 | 257T | ×6 | overcap #13: extra ×8192 | 308T |
| 24 | 1.54Qa | ×6 | overcap #14: extra ×16384 | 1.85Qa |
| 25 | 9.25Qa | ×6 | overcap #15: extra ×32768 | 11.11Qa |

#### Atomic Yield
Normal levels cost **×3** the previous one. Levels 11-25 are overcap: each costs the previous × 3 × 2 = **×6**.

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
| 11 | 590K | ×6 | overcap #1: extra ×2 | 738K |
| 12 | 3.54M | ×6 | overcap #2: extra ×4 | 4.28M |
| 13 | 21.26M | ×6 | overcap #3: extra ×8 | 25.54M |
| 14 | 128M | ×6 | overcap #4: extra ×16 | 153M |
| 15 | 765M | ×6 | overcap #5: extra ×32 | 918M |
| 16 | 4.59B | ×6 | overcap #6: extra ×64 | 5.51B |
| 17 | 27.55B | ×6 | overcap #7: extra ×128 | 33.06B |
| 18 | 165B | ×6 | overcap #8: extra ×256 | 198B |
| 19 | 992B | ×6 | overcap #9: extra ×512 | 1.19T |
| 20 | 5.95T | ×6 | overcap #10: extra ×1024 | 7.14T |
| 21 | 35.70T | ×6 | overcap #11: extra ×2048 | 42.85T |
| 22 | 214T | ×6 | overcap #12: extra ×4096 | 257T |
| 23 | 1.29Qa | ×6 | overcap #13: extra ×8192 | 1.54Qa |
| 24 | 7.71Qa | ×6 | overcap #14: extra ×16384 | 9.25Qa |
| 25 | 46.27Qa | ×6 | overcap #15: extra ×32768 | 55.53Qa |

#### Atomic Spawn
Normal levels cost **×3** the previous one. Levels 11-25 are overcap: each costs the previous × 3 × 2 = **×6**.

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
| 11 | 236K | ×6 | overcap #1: extra ×2 | 295K |
| 12 | 1.42M | ×6 | overcap #2: extra ×4 | 1.71M |
| 13 | 8.50M | ×6 | overcap #3: extra ×8 | 10.22M |
| 14 | 51.02M | ×6 | overcap #4: extra ×16 | 61.23M |
| 15 | 306M | ×6 | overcap #5: extra ×32 | 367M |
| 16 | 1.84B | ×6 | overcap #6: extra ×64 | 2.20B |
| 17 | 11.02B | ×6 | overcap #7: extra ×128 | 13.22B |
| 18 | 66.12B | ×6 | overcap #8: extra ×256 | 79.34B |
| 19 | 397B | ×6 | overcap #9: extra ×512 | 476B |
| 20 | 2.38T | ×6 | overcap #10: extra ×1024 | 2.86T |
| 21 | 14.28T | ×6 | overcap #11: extra ×2048 | 17.14T |
| 22 | 85.69T | ×6 | overcap #12: extra ×4096 | 103T |
| 23 | 514T | ×6 | overcap #13: extra ×8192 | 617T |
| 24 | 3.08Qa | ×6 | overcap #14: extra ×16384 | 3.70Qa |
| 25 | 18.51Qa | ×6 | overcap #15: extra ×32768 | 22.21Qa |

#### Atomic Collection
Normal levels cost **×3** the previous one. Levels 6-15 are overcap: each costs the previous × 3 × 2 = **×6**.

| Level | Cost | × vs previous | Overcap | Total spent to reach it |
|---|---|---|---|---|
| 1 | 5 | first level | normal | 5 |
| 2 | 15 | ×3 | normal | 20 |
| 3 | 45 | ×3 | normal | 65 |
| 4 | 135 | ×3 | normal | 200 |
| 5 | 405 | ×3 | normal | 605 |
| 6 | 2.43K | ×6 | overcap #1: extra ×2 | 3.04K |
| 7 | 14.58K | ×6 | overcap #2: extra ×4 | 17.61K |
| 8 | 87.48K | ×6 | overcap #3: extra ×8 | 105K |
| 9 | 525K | ×6 | overcap #4: extra ×16 | 630K |
| 10 | 3.15M | ×6 | overcap #5: extra ×32 | 3.78M |
| 11 | 18.90M | ×6 | overcap #6: extra ×64 | 22.67M |
| 12 | 113M | ×6 | overcap #7: extra ×128 | 136M |
| 13 | 680M | ×6 | overcap #8: extra ×256 | 816M |
| 14 | 4.08B | ×6 | overcap #9: extra ×512 | 4.90B |
| 15 | 24.49B | ×6 | overcap #10: extra ×1024 | 29.39B |

#### Atomic Collection Speed
Normal levels cost **×3** the previous one. Levels 6-15 are overcap: each costs the previous × 3 × 2 = **×6**.

| Level | Cost | × vs previous | Overcap | Total spent to reach it |
|---|---|---|---|---|
| 1 | 100 | first level | normal | 100 |
| 2 | 300 | ×3 | normal | 400 |
| 3 | 900 | ×3 | normal | 1.30K |
| 4 | 2.70K | ×3 | normal | 4.00K |
| 5 | 8.10K | ×3 | normal | 12.10K |
| 6 | 48.60K | ×6 | overcap #1: extra ×2 | 60.70K |
| 7 | 292K | ×6 | overcap #2: extra ×4 | 352K |
| 8 | 1.75M | ×6 | overcap #3: extra ×8 | 2.10M |
| 9 | 10.50M | ×6 | overcap #4: extra ×16 | 12.60M |
| 10 | 62.99M | ×6 | overcap #5: extra ×32 | 75.59M |
| 11 | 378M | ×6 | overcap #6: extra ×64 | 453M |
| 12 | 2.27B | ×6 | overcap #7: extra ×128 | 2.72B |
| 13 | 13.60B | ×6 | overcap #8: extra ×256 | 16.33B |
| 14 | 81.63B | ×6 | overcap #9: extra ×512 | 97.96B |
| 15 | 490B | ×6 | overcap #10: extra ×1024 | 588B |

#### Energy Surge
Normal levels cost **×3** the previous one. Levels 11-25 are overcap: each costs the previous × 3 × 2 = **×6**.

| Level | Cost | × vs previous | Overcap | Total spent to reach it |
|---|---|---|---|---|
| 1 | 15.00B | first level | normal | 15.00B |
| 2 | 45.00B | ×3 | normal | 60.00B |
| 3 | 135B | ×3 | normal | 195B |
| 4 | 405B | ×3 | normal | 600B |
| 5 | 1.22T | ×3 | normal | 1.81T |
| 6 | 3.65T | ×3 | normal | 5.46T |
| 7 | 10.94T | ×3 | normal | 16.39T |
| 8 | 32.80T | ×3 | normal | 49.20T |
| 9 | 98.42T | ×3 | normal | 148T |
| 10 | 295T | ×3 | normal | 443T |
| 11 | 1.77Qa | ×6 | overcap #1: extra ×2 | 2.21Qa |
| 12 | 10.63Qa | ×6 | overcap #2: extra ×4 | 12.84Qa |
| 13 | 63.77Qa | ×6 | overcap #3: extra ×8 | 76.62Qa |
| 14 | 383Qa | ×6 | overcap #4: extra ×16 | 459Qa |
| 15 | 2.30Qi | ×6 | overcap #5: extra ×32 | 2.76Qi |
| 16 | 13.77Qi | ×6 | overcap #6: extra ×64 | 16.53Qi |
| 17 | 82.65Qi | ×6 | overcap #7: extra ×128 | 99.18Qi |
| 18 | 496Qi | ×6 | overcap #8: extra ×256 | 595Qi |
| 19 | 2.98Sx | ×6 | overcap #9: extra ×512 | 3.57Sx |
| 20 | 17.85Sx | ×6 | overcap #10: extra ×1024 | 21.42Sx |
| 21 | 107Sx | ×6 | overcap #11: extra ×2048 | 129Sx |
| 22 | 643Sx | ×6 | overcap #12: extra ×4096 | 771Sx |
| 23 | 3.86Sp | ×6 | overcap #13: extra ×8192 | 4.63Sp |
| 24 | 23.14Sp | ×6 | overcap #14: extra ×16384 | 27.76Sp |
| 25 | 139Sp | ×6 | overcap #15: extra ×32768 | 167Sp |

## Molecules upgrades

| Upgrade | What it does | First cost | Cost × per level | Max level | Unlocks |
|---|---|---|---|---|---|
| **Golden Collector** | Your Particle Collector can collect golden particles too. | 1 molecule | ×1 | 1 | From the start |
| **Golden Chance** | Golden particles appear 1% more often. | 3 molecules | ×2 | 9 | From the start |
| **Auto-Buy Particle Upgrades** | Automatically buys particle upgrades, cheapest first. | 5 molecules | ×1 | 1 | From the start |
| **Energy Catalyst** | Multiplies the Energy you gain in the Particle Accelerator: ×3 at level 1, ×6 at level 2. Level 2 unlocks with Milestone 3. Stacks with Energy Surge. | 100 molecules | ×10 | 2 | Milestone 2 |
| **Passive Atoms** | Every second, gain 1% of the atoms your atom reset would give, without resetting. +1% per level. | 500 molecules | ×2.5 | 10 | From the start |
| **Auto-Buy Atom Upgrades** | Automatically buys atom upgrades, cheapest first. | 1.00K molecules | ×1 | 1 | From the start |
| **Unlock Matter** | Opens the Matter tab. Feed molecules into it and Matter slowly forms: 1% of a Matter per minute for every 1,000 molecules fed, up to 10% a minute (20% at Accelerator level 30). | 1.00K molecules | ×1 | 1 | From the start |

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

#### Energy Catalyst
Normal levels cost **×10** the previous one.

| Level | Cost | × vs previous | Overcap | Total spent to reach it |
|---|---|---|---|---|
| 1 | 100 | first level | normal | 100 |
| 2 | 1.00K | ×10 | normal | 1.10K |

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

## Matter upgrades

| Upgrade | What it does | First cost | Cost × per level | Max level | Unlocks |
|---|---|---|---|---|---|
| **Auto-Collide** | The Particle Accelerator scores a Good collision for you on every crossing you do not hit yourself. You can still go for Perfect hits. | 1 matter | ×1 | 1 | From the start |
| **Dense Energy** | Triples the Energy you gain in the Particle Accelerator. | 1 matter | ×1 | 1 | From the start |
| **Matter Compression** | Matter forms twice as fast: 10% a minute becomes 10% every 30 seconds. | 5 matter | ×1 | 1 | From the start |

### Matter upgrade costs by level

