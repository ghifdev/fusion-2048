# Fusion 2048

A 2048-style puzzle where you fuse hydrogen into iron using real nuclear reactions.

Slide the nuclei around a 4 by 4 board. Two tiles fuse only if the reaction is real, and each one releases its measured energy in MeV. As your star releases energy it heats up and unlocks heavier fusion: hydrogen, helium, carbon, oxygen and silicon burning. Iron fuses with nothing and piles up in the core: make 4 and your star goes supernova.

## How to play

- **Score:** each fusion scores the number on the tile it makes, so helium-4 is 4 points and iron-56 is 56. A positron meeting an electron adds 2.
- **Heat:** the thermometer by the board fills up as your star heats. When it is full the next fuel unlocks, and it starts again. The last goal is the supernova. Fusing hydrogen heats it a quarter less during helium and carbon burning.
- **Move:** swipe, or use the arrow keys or WASD.
- **Inspect:** tap a tile to see what it fuses with.
- **New atoms:** every move adds one, mostly hydrogen. From carbon burning on, 1 in 10 is helium-4.
- **Beryllium-8 is unstable:** hit it with another helium-4 within 3 moves, or it splits.
- **Learn as you play:** a new player's first three swipes are guided, then tips pop up the first time each thing happens. Skip it at the start, or replay it from the menu.
- **Supernova:** the fourth iron crushes the core into a neutron star. Your lighter atoms fly out with fresh nickel-56, which turns into iron. Tap to skip.
- **Fizzling out:** the losing screen shows what to go for next, either the next atom to find or the irons you still need.
- **Listen:** every fusion has its own piano note, rising from G to G as nuclei get heavier. Each new stage plays a higher chord, and the supernova falls from iron's high G and climbs back to it. Achievements ring two soft notes.
- **Gallery:** every atom you fuse for the first time joins it. Tap one for its facts, its uses, and every way to make it. Ones you have not done yet are faded.
- **Achievements:** ten feats, such as a supernova without Undo or doing every reaction. New star and Undo never reset the gallery or the achievements.
- **Leaderboard:** the 100 best games this week and of all time, and the 20 best on this phone under Mine. Weeks start on Monday at 00:00 UTC. A star that ends among the week's 100 best posts itself: a popup asks for a name, or leave it empty to stay Anonymous. OK is final. Offline, or if you start a new star before the popup, the score goes out later under the last name you used.
- **Share:** at the end of a game, sends a picture of your board through the phone's share menu.
- **The Science:** it explains fusion, each stage of a star, the tiles and the particles, and says where the game bends real physics. The full list of fusions is only in [docs/reactions.md](docs/reactions.md), so players can discover it.

## Run it locally

There is nothing to install or build for the game itself. With Python 3 (the shared leaderboard will say you are offline):

```bash
python3 -m http.server 2048 --directory public
```

Then open http://localhost:2048/fusion-2048/

**On a phone on the same Wi-Fi:** find your Mac's address with `ipconfig getifaddr "$(route -n get default | awk '/interface/{print $2}')"` and open `http://<that address>:2048/fusion-2048/`. If macOS asks whether Python may accept incoming connections, allow it. Stop the server with Ctrl+C when you are done, as anyone on the same network can open it.

## Home Screen and sharing

- **iPhone:** in Safari, tap Share, then Add to Home Screen. The game opens full screen, with its own save, so it starts from zero there.
- **Link preview:** the picture is `share.jpg`. Its address is written in full in `index.html`, so change it there if the game ever moves.

## Hosting

Cloudflare Workers serves `public/`, set up in `wrangler.jsonc`, so the game sits at `/fusion-2048/`. `public/_redirects` sends the bare domain to the game.

### Shared leaderboard

`worker/index.js` answers `/fusion-2048/api/scores`. Scores are kept in one Durable Object with its own SQLite database, which Cloudflare creates on the first deploy.

- **Checked scores:** the phone sends the game's seed and moves, and the server replays them. `worker/build.mjs` copies the engine out of `index.html` on every deploy, so both always use the same rules. The positron bonus is the one part it cannot replay, so it only checks the most it could be. It does not stop bots that really play.
- **Raising `RULES`:** the server accepts rules from `OLDEST` up to the current ones, so games in progress can still be posted. Raise `OLDEST` in `worker/index.js`, and the 3 in `sendable` in `index.html`, if older games became unfair.
- **Names:** `worker/names.js` tidies them and refuses rude ones.
- **Stored:** name, score, moves, heaviest atom, time, seed and move log. No accounts, and no internet addresses.

To run it locally with the leaderboard, use `npx wrangler dev` and open the address it prints, plus `/fusion-2048/`.

## Test mode

Add `?test` to the local address (it does nothing on games.ghif.dev) to jump to one swipe before each big moment, such as a stage unlock or the supernova. It keeps a separate save, so your real game is safe.

## Tests

`tests/` plays the game in a real browser, at computer sizes with a mouse and keyboard, and at phone size with touch. GitHub runs it on every push. To run it yourself:

```bash
cd tests && npm install && npx playwright install chromium && npm test
```

## Project layout

The game is one file, `public/fusion-2048/index.html`, plus its piano notes in `piano/`, icons, share picture and `manifest.webmanifest`. The shared leaderboard's server is in `worker/`. The folder matches the address it is meant to be served from, `/fusion-2048`.

Progress is saved in the browser, separately for each address.

## License

[MIT](LICENSE), except the piano notes. Those are from [Salamander Grand Piano V3](https://archive.org/details/SalamanderGrandPianoV3) by Alexander Holm, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/), shortened and converted to mono MP3.
