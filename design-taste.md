---
name: design-taste
description: The user's design taste for interfaces, games and visual pages. Use when designing, restyling or reviewing anything they will look at or tap, especially on mobile.
---

# Design taste

Drawn from several long design sessions on Fusion 2048, a mobile puzzle game (December 2026). Each rule has the decision behind it, so it can be judged in a new context and not just copied.

## In short

Few words, real objects, phone first. Show the thing itself instead of describing it. Make important moments loud and everything else quiet. Never let the layout mislead. Fun first, but everything it teaches is true.

## 1. Words

- **Use as few words as possible.** This is the strongest and most repeated preference.
- **Prefer an icon when its meaning is obvious.** Undo became an arrow, achievements a trophy, the menu three lines.
- **Keep the word when an icon could mislead or do damage.** "New star" stayed as text, because a plus sign that suddenly resets the game would be painful. A gear that opened more than settings became a menu icon.
- **Say it once.** Nicknames for the atoms went, because each already had a funny quote. The quote then went from the "New atom" card, because the atom's page has it.
- **Name things plainly.** "Compendium" was questioned and became "The Science".
- **Be witty in small doses,** in achievement names and atom quotes: "Been There, Fused That". The line under it says plainly what to do.
- **Choose relatable quantities.** Temperature stayed on screen; energy in MeV went.

## 2. Show the object, not its name

- **Reuse the real visual element.** Messages, match lists and the "Heaviest" stat show the same colored blocks as the board, so people match by color without reading.
- **Give a value a form people already know.** Heat became a thermometer beside the board, not another number or bar.
- **Keep separate ideas separate.** Score and temperature are different things, so each has its own display.
- **Use one notation everywhere.** ²H on the tiles and H-2 in the captions was a flaw. When choosing between them, prefer the more formal one.
- **Show one goal at a time.** Five stage marks on the thermometer became one: it fills, unlocks, empties and starts again.

## 3. Clarity

- **A loss must never look like a win.** "The core is full", with a gentle chord, was read as winning. Now it says "Your star fizzled out", then "3 of 4 irons. So close!"
- **Track only what matters.** Reactions show found or "Not yet". Counting how often was unnecessary.
- **Never let a layout imply something false.** "³He + ³He ²H" read as one sum. Two columns of reactions had a misleading second plus.
- **One option per row,** with its result shown.
- **Prefer one tall list to several columns.** If it still doesn't fit, scroll inside the box as a last resort.

## 4. Layout

- **Phone first.** Judge it on a real phone, in the real browser.
- **The main thing gets the space.** The board should be as big as the screen allows, and size itself dynamically.
- **The page itself should not scroll on a phone.** Only reading material, such as a guide or a long list, scrolls.
- **Notice where empty space goes.** Don't move it around and call that an improvement. Bars pinned to the top and bottom were questioned for this reason.
- **Put secondary controls to the side** as small icons, so the content gets the room.
- **Few buttons on the main screen.** Four was too many. Leaderboard, achievements, gallery and The Science sit behind the one menu, and so does New star.
- **Edges must blend.** A color seam against the browser's top or bottom bar counts as a bug.

## 5. Emphasis and color

- **Milestones must be unmissable.** A gradual color shift went unnoticed; a flash with the stage name fixed it.
- **Ambient detail stays quiet.** The first redrawn neutrino, with a label and a trail, was "too obvious". Decoration sits behind everything.
- **Things of the same kind share one style.** Electron, positron and neutrino look like siblings. The guide button matches the settings button, with no special highlight.
- **A change must be big enough to see.** The browser bar technically followed the star, but every shade was nearly black, so it looked broken.
- **Subtle depth is welcome, in small doses.** Tiles are slightly see-through, so particles show behind them.

## 6. Motion and sound

- **Motion tells the true story.** Beryllium turns into helium where it stands, and the second helium slides out from under it. Blur and stretch effects were rejected.
- **Same kind of event, same motion.** Hydrogen leaves a fusion the way helium leaves a split.
- **Silence is the default.** Only meaningful events make a sound. Moving tiles is silent.
- **One instrument, one key.** Real piano, in G major, because the author is Ghif. Even losing resolves gently in G major, not minor.
- **Pitch signals progress.** Heavier fusions and later stages sound higher.
- **Keep notes short.** One second each. Several at once play as a quick arpeggio, low to high.

## 7. Behavior

- **Rules should feel fair and logical.** Undo works once, and a new game cannot be undone.
- **Guard against painful accidents.** New star sits inside the menu, so one stray tap can't reset a game. That makes a "Sure?" unnecessary.
- **Make it challenging.** "Too easy" was a complaint. Thrown-out tiles land as far away as possible, and the win takes four irons.
- **The biggest moment ends the story.** The game builds to a supernova, not to the first iron, but "Keep fusing" stays for those who want it.
- **Difficulty should come from thinking.** Swiping without looking should usually lose, and careful play should win. Helium arriving from carbon burning on got this right: "the current difficulty is good".
- **Change difficulty gently, one thing at a time.** Test with bots, then trust how it feels to play.
- **No accounts.** Type a name or stay Anonymous.
- **Reward the small events.** A positron meeting an electron scores a bonus.

## 8. Rewards and collecting

- **Achievements are for feats, not for progress.** "Fuse your first helium" and one for each heat stage were dropped, because the game already shows those.
- **Reward what is rare or takes long.** Rare carbon and oxygen pairs, 5 fusions in one swipe, 150 positrons in one star. If it happens in every game, raise the bar.
- **Collecting is its own thing.** Atoms go in a gallery, with facts, uses, a witty quote and how to make each one.
- **Achievements look like Steam's:** a big icon, a witty title and one plain line.
- **Leave some things to discover.** The full list of reactions isn't laid out in one place. You find them atom by atom.

## 9. Teaching

- **Teach how to play inside the game, never on a separate page.** The first moves are fixed and guided by an animated finger. After that, a tip pops up the first time each thing happens.
- **Tips never block play,** show once, and can be skipped at the start or replayed from the menu.
- **Point at the thing.** Highlight the atoms a tip is about, and don't cover them.
- **Keep the deeper science for the curious,** in The Science: what fusion is, and what happens at each stage. Nobody needs it to play.
- **Be accurate, because people learn from it.** Show the whole reaction, including the particles that escape.
- **Bending reality is fine if you know how far you bent it.** Ask "how unrealistic is this?" and be able to answer.

## 10. Working together

- **Mockups and wording before code** for anything big. Tidy the rough wording, wait for the green light, then list the test scenarios.
- **Merge each finished fix to `main`,** and list what changed every time.
- **Make things easy to test.** Test mode (`?test`) jumps to one swipe before each big moment. Add a button there for every new moment.
- **Say what could not be checked,** such as sound or real iPhone Safari, and ask for a look on the phone.
- **Tell the full truth even when it can't be built.** "I want all possible fusion reactions, it's okay if it is not feasible, I just want to know."
- **Park good ideas in the docs** when they don't fit yet, so they aren't lost.
- **Question anything redundant,** in the game and in the plan.
- **Show pictures.** Screenshots at several screen sizes, or options side by side, work better than descriptions.
- **Give an opinion.** Recommend one option, say why, and change your mind when the pushback is right.
- **Work in small rounds.** Change, look at it on the phone, adjust.
- **Explain the reasoning in plain language.** Questions like "why is it like this?" are common and deserve a real answer.
- **Treat experiments as experiments.** "Give it a try, just slightly" means a light touch that is easy to reverse.

## Less certain

These were Claude's suggestions, accepted without much comment. Treat them as starting points, not firm taste.

- Dark, warm backgrounds with bright, saturated tiles.
- Stage colors running red, orange, gold, sky blue, electric blue.
- Rounded corners and a heavy, friendly typeface (already in the game before the session).
- The supernova sequence: silence, collapse, one white flash, then your atoms fly out.
- One true line at the end: "The iron in your blood was made in exploding stars."
- Showing progress, such as 9/21, on achievements you collect toward.
- Tiles at 88% solid, choosing clean colors over more transparency.

## Quick check before showing work

1. Can any word go, or become an icon or an object?
2. Could anything on screen be read the wrong way?
3. Does it fit on a phone without scrolling, with the main thing as big as possible?
4. Are the important moments obvious and the decoration quiet?
5. Do things of the same kind look the same everywhere?
6. Can one careless tap ruin something?
7. Is anything said or counted twice, or not needed at all?
8. Could a loss be mistaken for a win?
9. Does it still work on an iPhone: bars blending in, and sound after the first tap?
