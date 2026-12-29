# Reactions

Thousands of nuclear reactions are possible. This starts with the ones in the game, then ideas, then a [full list](#full-list) of the ones that matter in stars. The Tuning columns are for notes on game balance.

## In the game (21)

Taken from the game's code.

| Unlocks at | Reaction | MeV | Tuning |
|---|---|---:|---|
| Hydrogen | ¹H + ¹H → ²H + e⁺ + ν | 1.44 | |
| Hydrogen | ²H + ¹H → ³He | 5.49 | |
| Hydrogen | ³He + ³He → ⁴He + 2 ¹H | 12.86 | |
| Hydrogen | ²H + ²H → ³He + n | 3.27 | |
| Hydrogen | ²H + ³He → ⁴He + ¹H | 18.35 | |
| Helium | ⁴He + ⁴He → ⁸Be | −0.09 | |
| Helium | ⁸Be + ⁴He → ¹²C | 7.37 | |
| Helium | ¹²C + ⁴He → ¹⁶O | 7.16 | |
| Carbon | ¹⁶O + ⁴He → ²⁰Ne | 4.73 | |
| Carbon | ²⁰Ne + ⁴He → ²⁴Mg | 9.32 | |
| Carbon | ¹²C + ¹²C → ²⁰Ne + ⁴He | 4.62 | |
| Oxygen | ²⁴Mg + ⁴He → ²⁸Si | 9.98 | |
| Oxygen | ¹²C + ¹⁶O → ²⁴Mg + ⁴He | 6.77 | |
| Oxygen | ¹⁶O + ¹⁶O → ²⁸Si + ⁴He | 9.59 | |
| Silicon | ²⁸Si + ⁴He → ³²S | 6.95 | |
| Silicon | ³²S + ⁴He → ³⁶Ar | 6.64 | |
| Silicon | ³⁶Ar + ⁴He → ⁴⁰Ca | 7.04 | |
| Silicon | ⁴⁰Ca + ⁴He → ⁴⁴Ti | 5.13 | |
| Silicon | ⁴⁴Ti + ⁴He → ⁴⁸Cr | 7.70 | |
| Silicon | ⁴⁸Cr + ⁴He → ⁵²Fe | 7.94 | |
| Silicon | ⁵²Fe + ⁴He → ⁵⁶Fe (shortcut through ⁵⁶Ni) | 14.70 | |

⁸Be splitting back into 2 ⁴He is also in the game.

## Not in the game

Candidates and picks for the game. Energies are in the [full list](#full-list).

| Group | Reactions | Pick | Tuning |
|---|---|---|---|
| Beryllium-7 | ³He + ⁴He → ⁷Be | Try first | |
| Lithium finish | ⁷Be + e⁻ → ⁷Li + ν, then ⁷Li + ¹H → 2 ⁴He | Only with ⁷Be | |
| Boron branch | ⁷Be + ¹H → ⁸B → 2 ⁴He + e⁺ + ν | Skip | |
| Tritium | ²H + ²H → ³H + ¹H; ³H + ²H → ⁴He + n | Skip | |
| Rare hydrogen | ¹H + e⁻ + ¹H → ²H + ν; ³He + ¹H → ⁴He + e⁺ + ν | Skip | |
| CNO cycle | ¹²C + ¹H → ¹³N → ¹³C; ¹³C + ¹H → ¹⁴N; ¹⁴N + ¹H → ¹⁵O → ¹⁵N; ¹⁵N + ¹H → ¹²C + ⁴He | Skip | |
| Neutron sources | ¹³C + ⁴He → ¹⁶O + n; ²²Ne + ⁴He → ²⁵Mg + n | Skip | |
| Carbon branches | ¹²C + ¹²C → ²³Na + ¹H, or ²³Mg + n | Skip | |
| Carbon and oxygen branches | ¹²C + ¹⁶O → ²⁷Al + ¹H, or ²⁷Si + n | Skip | |
| Oxygen branches | ¹⁶O + ¹⁶O → ³¹P + ¹H, or ³¹S + n | Skip | |
| Neon burning | ²⁰Ne + ²⁰Ne → ²⁴Mg + ¹⁶O, 4.59 MeV (checked). Really two steps: heat breaks one ²⁰Ne into ¹⁶O + ⁴He, then that ⁴He fuses with another ²⁰Ne | Maybe, with the oxygen stage | Easier: two neons fuse without a helium. Decide after full games |
| Broken by heat | ²⁰Ne → ¹⁶O + ⁴He; ²⁸Si → ²⁴Mg + ⁴He | Skip | |
| Nickel decay | ⁵⁶Ni → ⁵⁶Co → ⁵⁶Fe | Maybe, as a win animation | |

## Each stage uses up the last one

In a real star, a new stage starts because the core has run out of the fuel before it. By helium burning the core has no hydrogen left, by carbon burning no helium, and so on. The older fuels only keep burning in shells around the core, like the layers of an onion.

The game bends this: hydrogen keeps arriving at every stage, and every earlier fusion still works.

**In the game now:** from carbon burning on, 1 in 10 new atoms is ⁴He (8 in 10 ¹H, 1 in 10 ²H). It is a light version of this idea, because stopping hydrogen fully was unwinnable when bots tried it.

Fusions of ¹H, ²H and ³He also give 75% heat during helium and carbon burning (`RULES` 3). Before that, swiping in circles without looking won 18% of bot games, and a first-time player won that way. Bots after the change: circles 3%, beginner 2%, medium 38%, careful 93%. At 50% heat in the helium stage alone the results were similar, and 80% at every later stage was harder on careful play (85%).

**The rest of the idea, not built:** make older fuels run out as the star heats up. Two things to watch:

- Most fusions after carbon need ⁴He, which mostly comes from hydrogen. A real core gets its late helium from atoms broken apart by heat, and the game gets a little from ¹²C and ¹⁶O fusions.
- Leftover ¹H, ²H and ³He could get stuck on the board if their fusions stop working. Changing what arrives is gentler than switching fusions off.

## Idea: breaking apart

**Not built.** Only beryllium-8 is unstable in the game. In real stars, heat also breaks heavier atoms apart, and that is where the late helium comes from.

| Atom | Breaks into | Costs | From stage | Real? |
|---|---|---:|---|---|
| ²⁰Ne | ¹⁶O + ⁴He | 4.73 MeV | Oxygen | Yes, this starts neon burning |
| ²⁸Si | ²⁴Mg + ⁴He | 9.98 MeV | Silicon | Yes, this starts silicon burning |

- **It could reuse beryllium's rules:** a countdown on the tile, then it splits where it stands and the ⁴He slides out.
- **It cuts both ways:** you lose progress and a free square, but gain the helium that late fusions need. All 13 fusions from carbon onward either need a ⁴He or throw one out.
- **It pairs with fuels running out:** less hydrogen arriving, more helium from breaking apart, as in a real core.
- **Radioactive atoms are a different thing:** ⁴⁴Ti, ⁴⁸Cr and ⁵²Fe are unstable too, but they take hours to years, far slower than fusion in the core.

## Where the other atoms come from

| Atom | Mostly made by |
|---|---|
| Lithium | The Big Bang, cosmic rays smashing heavier atoms, and probably novae. Stars destroy it at about 2.5 million °C |
| Beryllium, boron | Cosmic rays smashing heavier atoms |
| Nitrogen | The CNO cycles. The step that uses it up is the slowest, so it piles up |
| Fluorine | Still debated: old swollen stars, very heavy stars that blow off their layers, and neutrinos hitting neon in supernovae |
| Heavier than iron | Atoms swallowing neutrons, slowly in old stars or quickly in violent events such as neutron star collisions |

## Full list

Not literally every reaction: any two atoms can react somehow, so there are thousands. This is the main path of every stage, plus the side paths that make or destroy something interesting. None of it has to fit the game.

- Energies are calculated from measured atomic masses (AME 2020). Every row was checked to balance.
- **Minus** means it costs energy.
- e⁺ is a positron, e⁻ an electron, ν a neutrino, ν̄ an antineutrino, n a neutron. ¹H is a proton.
- Gamma rays are left out.

### Hydrogen: the proton chains

How the Sun shines.

| Reaction | MeV | Note |
|---|---:|---|
| ¹H + ¹H → ²H + e⁺ + ν | 1.44 | **In the game** |
| ¹H + e⁻ + ¹H → ²H + ν | 1.44 | Rare |
| ²H + ¹H → ³He | 5.49 | **In the game** |
| ³He + ³He → ⁴He + 2 ¹H | 12.86 | **In the game** |
| ³He + ⁴He → ⁷Be | 1.59 |  |
| ⁷Be + e⁻ → ⁷Li + ν | 0.86 |  |
| ⁷Li + ¹H → 2 ⁴He | 17.35 | Destroys lithium |
| ⁷Be + ¹H → ⁸B | 0.14 | Rare |
| ⁸B → ⁸Be + e⁺ + ν | 17.98 |  |
| ⁸Be → 2 ⁴He | 0.09 |  |
| ³He + ¹H → ⁴He + e⁺ + ν | 19.80 | Very rare |

### Hydrogen: deuterium, tritium and light atoms

Mostly the Big Bang, young stars and fusion reactors. The last few destroy light atoms.

| Reaction | MeV | Note |
|---|---:|---|
| ¹H + n → ²H | 2.22 | Big Bang |
| ²H + ²H → ³He + n | 3.27 | **In the game** |
| ²H + ²H → ³H + ¹H | 4.03 |  |
| ²H + ³He → ⁴He + ¹H | 18.35 | **In the game** |
| ³H + ²H → ⁴He + n | 17.59 | Fusion reactors |
| ³H + ³H → ⁴He + 2 n | 11.33 |  |
| ³He + n → ³H + ¹H | 0.76 | Big Bang |
| ³H + ⁴He → ⁷Li | 2.47 | Big Bang |
| ²H + ⁴He → ⁶Li | 1.47 | Big Bang, very little |
| ⁷Li + ²H → 2 ⁴He + n | 15.12 |  |
| ⁶Li + ¹H → ³He + ⁴He | 4.02 |  |
| ⁹Be + ¹H → ⁶Li + ⁴He | 2.13 |  |
| ⁹Be + ¹H → 2 ⁴He + ²H | 0.65 |  |
| ¹⁰B + ¹H → ⁷Be + ⁴He | 1.15 |  |
| ¹¹B + ¹H → 3 ⁴He | 8.68 |  |

### Hydrogen: the CNO cycles

How stars heavier than the Sun burn hydrogen. Carbon helps and comes back at the end. Along the way, almost all the carbon turns into nitrogen.

| Reaction | MeV | Note |
|---|---:|---|
| ¹²C + ¹H → ¹³N | 1.94 |  |
| ¹³N → ¹³C + e⁺ + ν | 2.22 |  |
| ¹³C + ¹H → ¹⁴N | 7.55 |  |
| ¹⁴N + ¹H → ¹⁵O | 7.30 | The slowest step, so nitrogen piles up |
| ¹⁵O → ¹⁵N + e⁺ + ν | 2.75 |  |
| ¹⁵N + ¹H → ¹²C + ⁴He | 4.97 | Back to carbon |
| ¹⁵N + ¹H → ¹⁶O | 12.13 | Second loop starts |
| ¹⁶O + ¹H → ¹⁷F | 0.60 |  |
| ¹⁷F → ¹⁷O + e⁺ + ν | 2.76 |  |
| ¹⁷O + ¹H → ¹⁴N + ⁴He | 1.19 |  |
| ¹⁷O + ¹H → ¹⁸F | 5.61 | Third loop starts |
| ¹⁸F → ¹⁸O + e⁺ + ν | 1.66 |  |
| ¹⁸O + ¹H → ¹⁵N + ⁴He | 3.98 |  |
| ¹⁸O + ¹H → ¹⁹F | 7.99 | Fourth loop. Makes fluorine |
| ¹⁹F + ¹H → ¹⁶O + ⁴He | 8.11 | Destroys fluorine |
| ¹³N + ¹H → ¹⁴O | 4.63 | Only when very hot |
| ¹⁴O → ¹⁴N + e⁺ + ν | 5.14 |  |

### Hydrogen: the neon, sodium, magnesium and aluminum chains

In hot hydrogen shells of heavy or old stars.

| Reaction | MeV | Note |
|---|---:|---|
| ²⁰Ne + ¹H → ²¹Na | 2.43 |  |
| ²¹Na → ²¹Ne + e⁺ + ν | 3.55 |  |
| ²¹Ne + ¹H → ²²Na | 6.74 |  |
| ²²Na → ²²Ne + e⁺ + ν | 2.84 |  |
| ²²Ne + ¹H → ²³Na | 8.79 |  |
| ²³Na + ¹H → ²⁰Ne + ⁴He | 2.38 |  |
| ²³Na + ¹H → ²⁴Mg | 11.69 |  |
| ²⁴Mg + ¹H → ²⁵Al | 2.27 |  |
| ²⁵Al → ²⁵Mg + e⁺ + ν | 4.28 |  |
| ²⁵Mg + ¹H → ²⁶Al | 6.31 |  |
| ²⁶Al → ²⁶Mg + e⁺ + ν | 4.00 |  |
| ²⁶Mg + ¹H → ²⁷Al | 8.27 |  |
| ²⁷Al + ¹H → ²⁴Mg + ⁴He | 1.60 |  |
| ²⁷Al + ¹H → ²⁸Si | 11.58 |  |

### Helium

| Reaction | MeV | Note |
|---|---:|---|
| ⁴He + ⁴He → ⁸Be | −0.09 | **In the game** |
| ⁸Be + ⁴He → ¹²C | 7.37 | **In the game** |
| ¹²C + ⁴He → ¹⁶O | 7.16 | **In the game** |
| ¹⁶O + ⁴He → ²⁰Ne | 4.73 | **In the game**. Slow at this stage |
| ¹⁴N + ⁴He → ¹⁸F | 4.42 |  |
| ¹⁸O + ⁴He → ²²Ne | 9.67 |  |
| ¹⁵N + ⁴He → ¹⁹F | 4.01 | Makes fluorine |
| ¹⁹F + ⁴He → ²²Ne + ¹H | 1.67 | Destroys fluorine |
| ¹³C + ⁴He → ¹⁶O + n | 2.22 | Frees neutrons |
| ¹⁷O + ⁴He → ²⁰Ne + n | 0.59 |  |
| ²²Ne + ⁴He → ²⁵Mg + n | −0.48 | Frees neutrons |
| ²²Ne + ⁴He → ²⁶Mg | 10.61 |  |

### Carbon

| Reaction | MeV | Note |
|---|---:|---|
| ¹²C + ¹²C → ²⁰Ne + ⁴He | 4.62 | **In the game** |
| ¹²C + ¹²C → ²³Na + ¹H | 2.24 |  |
| ¹²C + ¹²C → ²³Mg + n | −2.60 |  |
| ²³Mg → ²³Na + e⁺ + ν | 4.06 |  |
| ²⁰Ne + ⁴He → ²⁴Mg | 9.32 | **In the game** |
| ¹²C + ¹⁶O → ²⁴Mg + ⁴He | 6.77 | **In the game**. Rare: carbon is mostly gone when oxygen lights |
| ¹²C + ¹⁶O → ²⁷Al + ¹H | 5.17 | Rare |
| ¹²C + ¹⁶O → ²⁷Si + n | −0.42 | Rare |

### Neon

Heat breaks neon apart, and the helium fuses with what is left.

| Reaction | MeV | Note |
|---|---:|---|
| ²⁰Ne → ¹⁶O + ⁴He | −4.73 | Broken by heat |
| ²⁰Ne + ²⁰Ne → ¹⁶O + ²⁴Mg | 4.59 | The two steps added up |
| ²¹Ne + ⁴He → ²⁴Mg + n | 2.56 |  |
| ²⁴Mg + ⁴He → ²⁸Si | 9.98 | **In the game** |
| ²⁵Mg + ⁴He → ²⁸Si + n | 2.65 |  |
| ²⁶Mg + ⁴He → ²⁹Si + n | 0.03 |  |

### Oxygen

| Reaction | MeV | Note |
|---|---:|---|
| ¹⁶O + ¹⁶O → ²⁸Si + ⁴He | 9.59 | **In the game** |
| ¹⁶O + ¹⁶O → ³¹P + ¹H | 7.68 |  |
| ¹⁶O + ¹⁶O → ³¹S + n | 1.50 |  |
| ¹⁶O + ¹⁶O → ³²S | 16.54 |  |
| ³¹S → ³¹P + e⁺ + ν | 5.40 |  |
| ³¹P + ¹H → ²⁸Si + ⁴He | 1.92 |  |
| ³¹P + ¹H → ³²S | 8.86 |  |
| ²⁸Si + ⁴He → ³²S | 6.95 | **In the game** |

### Silicon

Heat breaks atoms down while others climb one helium at a time. Every climbing step also runs backward.

| Reaction | MeV | Note |
|---|---:|---|
| ²⁸Si → ²⁴Mg + ⁴He | −9.98 | Broken by heat |
| ²⁴Mg → ²⁰Ne + ⁴He | −9.32 | Broken by heat |
| ¹²C → 3 ⁴He | −7.27 | Broken by heat |
| ³²S + ⁴He → ³⁶Ar | 6.64 | **In the game** |
| ³⁶Ar + ⁴He → ⁴⁰Ca | 7.04 | **In the game** |
| ⁴⁰Ca + ⁴He → ⁴⁴Ti | 5.13 | **In the game** |
| ⁴⁴Ti + ⁴He → ⁴⁸Cr | 7.70 | **In the game** |
| ⁴⁸Cr + ⁴He → ⁵²Fe | 7.94 | **In the game** |
| ⁵²Fe + ⁴He → ⁵⁶Ni | 8.00 | The game goes straight to ⁵⁶Fe, 14.70 MeV with the decays |
| ⁵⁶Ni + ⁴He → ⁶⁰Zn | 2.69 | Barely happens: the star is out of time |

### Afterward: decay

Not fusion. Unstable atoms settle down, some of them long after the supernova.

| Reaction | MeV | Note |
|---|---:|---|
| ⁵⁶Ni + e⁻ → ⁵⁶Co + ν | 2.13 | Half gone in 6 days. Makes supernovae glow |
| ⁵⁶Co + e⁻ → ⁵⁶Fe + ν | 4.57 | Half gone in 77 days |
| ⁵²Fe → ⁵²Mn + e⁺ + ν | 2.38 | 8 hours |
| ⁵²Mn → ⁵²Cr + e⁺ + ν | 4.71 |  |
| ⁴⁸Cr + e⁻ → ⁴⁸V + ν | 1.66 | 22 hours |
| ⁴⁸V → ⁴⁸Ti + e⁺ + ν | 4.01 |  |
| ⁴⁴Ti + e⁻ → ⁴⁴Sc + ν | 0.27 | About 60 years |
| ⁴⁴Sc → ⁴⁴Ca + e⁺ + ν | 3.65 |  |

### The collapse

Why the core falls in: heat and pressure undo everything and take energy away.

| Reaction | MeV | Note |
|---|---:|---|
| ⁵⁶Fe → 13 ⁴He + 4 n | −124.42 | Broken by heat |
| ⁴He → 2 ¹H + 2 n | −28.30 | Broken by heat |
| ¹H + e⁻ → n + ν | −0.78 | Squeezed into neutrons |

### Neutrons: heavier than iron

Fusion stops paying at iron, so heavier atoms grow by swallowing neutrons. One example of each step. The chain runs all the way to gold, lead and uranium.

| Reaction | MeV | Note |
|---|---:|---|
| ⁵⁶Fe + n → ⁵⁷Fe | 7.65 |  |
| ⁵⁷Fe + n → ⁵⁸Fe | 10.04 |  |
| ⁵⁸Fe + n → ⁵⁹Fe | 6.58 |  |
| ⁵⁹Fe → ⁵⁹Co + e⁻ + ν̄ | 1.56 | A neutron turns into a proton: one element up |

### Smashing: lithium, beryllium and boron

Cosmic rays break heavier atoms in space. Not fusion. A few examples of many.

| Reaction | MeV | Note |
|---|---:|---|
| ¹²C + ¹H → ¹¹B + 2 ¹H | −15.96 |  |
| ¹²C + ¹H → ⁷Li + 4 ¹H + 2 n | −52.92 |  |
| ¹⁶O + ¹H → ⁶Li + ⁴He + 4 ¹H + 3 n | −67.33 |  |
| ⁴He + ⁴He → ⁶Li + ¹H + n | −24.60 |  |
| ⁴He + ⁴He → ⁷Li + ¹H | −17.35 |  |

### Neutrinos: fluorine

In a supernova, a flood of neutrinos can knock a particle out of neon.

| Reaction | MeV | Note |
|---|---:|---|
| ²⁰Ne + ν → ¹⁹F + ¹H + ν | −12.84 |  |
| ²⁰Ne + ν → ¹⁹Ne + n + ν | −16.87 |  |
| ¹⁹Ne → ¹⁹F + e⁺ + ν | 3.24 |  |
