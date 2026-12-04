# 🚀 BLAST Math Academy

**Live app:** <https://nikisidirop-lab.github.io/blast-math-academy/>

A colourful, kid-friendly maths practice app with **62 original Kangaroo-style puzzles**:
two grade bands (Grades 1 & 2, Grades 3 & 4) × three point levels (3, 4 and 5 points) × ten problems each,
plus one big **Super Challenge** per band (worth 10 points, with its own picture).
Every problem comes with its own hand-drawn SVG sketch, a hint, and a friendly worked explanation.

## Open it

There is nothing to install and no build step:

- **Double-click `index.html`** (or drag it into any modern browser). Everything — fonts, drawings, sounds — is local and works offline.
- Prefer a local server? `python3 -m http.server 8000` in this folder, then open <http://localhost:8000>.

## How it works

1. **Pick a grade band** — Grades 1 & 2 or Grades 3 & 4.
2. **Pick a mission** — 3 points (Warm-Up), 4 points (Explorer), 5 points (Champion), or the gold **Super Challenge**. Each regular mission has 10 problems, and every problem is worth the full 3, 4 or 5 points — so a perfect Warm-Up run scores 30. The Super Challenge is one giant puzzle worth 10 points: the mushroom shelter for Grades 1 & 2, and Emil's clothes pegs for Grades 3 & 4.
3. **Answer** — tap a choice (or press keys 1–5). You get instant feedback with the reason, plus an optional **Hint** before answering.
4. **Results** — score, stars (3 stars for 90 %+, 2 for 70 %+, 1 for 50 %+) and a per-question track. Your best score per mission is saved in the browser, so the level cards show it next time.

Extras: a sound on/off toggle, confetti on a great run, keyboard play, and a layout that works from phone to desktop.

## Project layout

```
index.html                  app shell (home, level select, quiz, results screens)
assets/css/style.css        theme, layout, animations, responsive rules
assets/js/sketches-base.js  shared drawing helpers (ladybug, kid, clock, scale, …)
assets/js/sketches-12a.js   drawings for Grades 1 & 2 — 3 and 4 point missions
assets/js/sketches-12b.js   drawings for Grades 1 & 2 — 5 point mission
assets/js/sketches-34a.js   drawings for Grades 3 & 4 — 3 and 4 point missions
assets/js/sketches-34b.js   drawings for Grades 3 & 4 — 5 point mission
assets/js/sketches-super.js drawings for the two Super Challenges (mushrooms, pegs)
assets/js/problems-12.js    Grades 1 & 2 problem sets (prompt, choices, answer, hint, why)
assets/js/problems-34.js    Grades 3 & 4 problem sets
assets/js/app.js            quiz engine, scoring, storage, sound, confetti
assets/fonts/               Fredoka + Nunito (self-hosted, offline)
```

## Adding your own problems

Add an object to the right tier array in `assets/js/problems-12.js` or `problems-34.js`
(the tiers are `3`, `4`, `5` and `super`):

```js
{ id: 'g34-3-11', skill: 'Fractions', sketch: 'pizza',
  prompt: 'A pizza is cut into 8 equal slices…',
  choices: ['3/8', '5/8', '1/2', '3/5'],
  answer: 1,                    // index of the correct choice
  hint: 'Count the slices still in the box.',
  why: '5 of the 8 slices are left, so the answer is 5/8.' }
```

`sketch` is the key of a drawing function in one of the `sketches-*.js` files (each returns an SVG string).
A sketch is optional — leave the key out and the card simply shows the question text.

## Credits

- All 62 puzzles and all 62 sketches are original, written for this app. The style is inspired by Kangaroo-style maths competitions (the source PDFs in the project folder were used only as inspiration for format and difficulty).
- Fonts: **Fredoka** and **Nunito**, self-hosted here under the SIL Open Font License.
