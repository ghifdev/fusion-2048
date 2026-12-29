# Fusion 2048

Read [`design-taste.md`](design-taste.md) before you design, write or change anything a player will see or hear. It holds the author's taste and how they like to work. Run its quick check before you show your work.

Also useful:

- [`README.md`](README.md): how the game works, test mode and project layout.
- [`docs/reactions.md`](docs/reactions.md): the reactions in the game, the real science, and parked ideas.

## Rules

- For anything big, show mockups and wording before you code.
- Merge each finished fix to `main`, and list what changed every time.
- Keep "Tap to play". iPhones only allow sound after a tap.
- On phones, nothing that fills the screen may be `position:fixed` at z-index 0 or above, or Safari's bars stop following the star's color.
- When a change affects how games play out, raise `RULES` in `index.html` and keep the old behavior for games that started before it. Saved games and logged moves depend on it.
