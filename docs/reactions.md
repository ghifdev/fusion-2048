# Reactions

Thousands of nuclear reactions are possible. This covers the ones that matter in stars. The Tuning columns are for notes on game balance.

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

**Unchecked:** this table was written from memory. Check it against a nuclear data source before building from it.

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

**Difficulty idea, not built:** make older fuels run out as the star heats up. Two things to watch:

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
