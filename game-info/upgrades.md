# Upgrades

Generated from the game code (version 1.0.17). Do not edit by hand; it updates itself.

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
| 31 | 287M | ×2.975 | overcap #1: extra ×1.75 | 521M |
| 32 | 853M | ×2.975 | overcap #2: extra ×3.06 | 1.37B |
| 33 | 2.54B | ×2.975 | overcap #3: extra ×5.36 | 3.91B |
| 34 | 7.55B | ×2.975 | overcap #4: extra ×9.38 | 11.46B |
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
| 21 | 1.60Qi | ×10.5 | overcap #1: extra ×1.75 | 1.78Qi |
| 22 | 16.80Qi | ×10.5 | overcap #2: extra ×3.06 | 18.58Qi |
| 23 | 176Qi | ×10.5 | overcap #3: extra ×5.36 | 195Qi |
| 24 | 1.85Sx | ×10.5 | overcap #4: extra ×9.38 | 2.05Sx |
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
| 12 | 171B | ×9.625 | overcap #2: extra ×3.06 | 191B |
| 13 | 1.64T | ×9.625 | overcap #3: extra ×5.36 | 1.83T |
| 14 | 15.81T | ×9.625 | overcap #4: extra ×9.38 | 17.64T |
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
| 21 | 12.35B | ×3.85 | overcap #1: extra ×1.75 | 18.22B |
| 22 | 47.53B | ×3.85 | overcap #2: extra ×3.06 | 65.75B |
| 23 | 183B | ×3.85 | overcap #3: extra ×5.36 | 249B |
| 24 | 704B | ×3.85 | overcap #4: extra ×9.38 | 953B |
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
| 12 | 543K | ×5.25 | overcap #2: extra ×3.06 | 675K |
| 13 | 2.85M | ×5.25 | overcap #3: extra ×5.36 | 3.52M |
| 14 | 14.95M | ×5.25 | overcap #4: extra ×9.38 | 18.48M |
| 15 | 78.50M | ×5.25 | overcap #5: extra ×16.41 | 96.98M |
| 16 | 412M | ×5.25 | overcap #6: extra ×28.72 | 509M |
| 17 | 2.16B | ×5.25 | overcap #7: extra ×50.27 | 2.67B |
| 18 | 11.36B | ×5.25 | overcap #8: extra ×87.96 | 14.03B |
| 19 | 59.64B | ×5.25 | overcap #9: extra ×153.94 | 73.67B |
| 20 | 313B | ×5.25 | overcap #10: extra ×269.39 | 387B |
| 21 | 1.64T | ×5.25 | overcap #11: extra ×471.43 | 2.03T |
| 22 | 8.63T | ×5.25 | overcap #12: extra ×825.01 | 10.66T |
| 23 | 45.31T | ×5.25 | overcap #13: extra ×1443.76 | 55.97T |
| 24 | 238T | ×5.25 | overcap #14: extra ×2526.58 | 294T |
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
| 12 | 2.71M | ×5.25 | overcap #2: extra ×3.06 | 3.38M |
| 13 | 14.24M | ×5.25 | overcap #3: extra ×5.36 | 17.62M |
| 14 | 74.77M | ×5.25 | overcap #4: extra ×9.38 | 92.38M |
| 15 | 393M | ×5.25 | overcap #5: extra ×16.41 | 485M |
| 16 | 2.06B | ×5.25 | overcap #6: extra ×28.72 | 2.55B |
| 17 | 10.82B | ×5.25 | overcap #7: extra ×50.27 | 13.36B |
| 18 | 56.80B | ×5.25 | overcap #8: extra ×87.96 | 70.16B |
| 19 | 298B | ×5.25 | overcap #9: extra ×153.94 | 368B |
| 20 | 1.57T | ×5.25 | overcap #10: extra ×269.39 | 1.93T |
| 21 | 8.22T | ×5.25 | overcap #11: extra ×471.43 | 10.15T |
| 22 | 43.15T | ×5.25 | overcap #12: extra ×825.01 | 53.30T |
| 23 | 227T | ×5.25 | overcap #13: extra ×1443.76 | 280T |
| 24 | 1.19Qa | ×5.25 | overcap #14: extra ×2526.58 | 1.47Qa |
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
| 12 | 1.09M | ×5.25 | overcap #2: extra ×3.06 | 1.35M |
| 13 | 5.70M | ×5.25 | overcap #3: extra ×5.36 | 7.05M |
| 14 | 29.91M | ×5.25 | overcap #4: extra ×9.38 | 36.95M |
| 15 | 157M | ×5.25 | overcap #5: extra ×16.41 | 194M |
| 16 | 824M | ×5.25 | overcap #6: extra ×28.72 | 1.02B |
| 17 | 4.33B | ×5.25 | overcap #7: extra ×50.27 | 5.35B |
| 18 | 22.72B | ×5.25 | overcap #8: extra ×87.96 | 28.07B |
| 19 | 119B | ×5.25 | overcap #9: extra ×153.94 | 147B |
| 20 | 626B | ×5.25 | overcap #10: extra ×269.39 | 774B |
| 21 | 3.29T | ×5.25 | overcap #11: extra ×471.43 | 4.06T |
| 22 | 17.26T | ×5.25 | overcap #12: extra ×825.01 | 21.32T |
| 23 | 90.61T | ×5.25 | overcap #13: extra ×1443.76 | 112T |
| 24 | 476T | ×5.25 | overcap #14: extra ×2526.58 | 588T |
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
| 11 | 8.48M | ×5.25 | overcap #6: extra ×28.72 | 10.48M |
| 12 | 44.52M | ×5.25 | overcap #7: extra ×50.27 | 55.00M |
| 13 | 234M | ×5.25 | overcap #8: extra ×87.96 | 289M |
| 14 | 1.23B | ×5.25 | overcap #9: extra ×153.94 | 1.52B |
| 15 | 6.44B | ×5.25 | overcap #10: extra ×269.39 | 7.96B |
| 16 | 33.82B | ×5.25 | overcap #11: extra ×471.43 | 41.78B |
| 17 | 178B | ×5.25 | overcap #12: extra ×825.01 | 219B |
| 18 | 932B | ×5.25 | overcap #13: extra ×1443.76 | 1.15T |
| 19 | 4.89T | ×5.25 | overcap #14: extra ×2526.58 | 6.05T |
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
| 11 | 170M | ×5.25 | overcap #6: extra ×28.72 | 210M |
| 12 | 890M | ×5.25 | overcap #7: extra ×50.27 | 1.10B |
| 13 | 4.67B | ×5.25 | overcap #8: extra ×87.96 | 5.77B |
| 14 | 24.54B | ×5.25 | overcap #9: extra ×153.94 | 30.32B |
| 15 | 129B | ×5.25 | overcap #10: extra ×269.39 | 159B |
| 16 | 676B | ×5.25 | overcap #11: extra ×471.43 | 836B |
| 17 | 3.55T | ×5.25 | overcap #12: extra ×825.01 | 4.39T |
| 18 | 18.64T | ×5.25 | overcap #13: extra ×1443.76 | 23.03T |
| 19 | 97.88T | ×5.25 | overcap #14: extra ×2526.58 | 121T |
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

