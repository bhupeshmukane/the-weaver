# THE WEAVER

> *You do not destroy the hero. You design his fate.*

A browser-based narrative strategy game built for the **Hackathon: Forces Working Quietly in the Background**.

---

## Concept

You play as an ancient, unseen Fate-Weaver — not a villain, not a god of destruction, but a cosmic architect who designs trials for heroes. You don't fight anyone. You **arrange circumstances**.

As you grow more powerful, the world grows more silent.

The horror creeps in when players realize: the "hero" whose path you've been shaping... is terrified of you.

---

## How to Play

Open `index.html` in any modern browser. No build step. No server needed.

### Game Loop
- **Hard trade-offs** across 3 phases (you cannot choose every option)
- Each decision increases your **Power** and decreases world **Hope**
- After every decision, a *justification* appears — cold, logical, reasonable
- As power grows: NPCs go quiet, the world desaturates, silence spreads
- The **quiet ending**: the hero wins. Alone. Unreachable.
- **Multiple endings** based on how much of the world you erased
- **The Mirror**: your decisions replay — stripped of all justification

---

## Folder Structure

```
the-weaver/
├── index.html              ← Entry point (open this)
├── css/
│   ├── variables.css       ← Design tokens
│   ├── base.css            ← Reset + shared components
│   ├── title.css           ← Title screen
│   ├── game.css            ← 3-panel game layout
│   ├── ending.css          ← Mirror replay + ending
│   └── polish.css          ← Animations, mobile, effects
├── js/
│   ├── data.js             ← All 15 decisions + NPC dialogue (pure data)
│   ├── state.js            ← Game engine + event bus (no DOM)
│   ├── renderer.js         ← All DOM updates (no game logic)
│   ├── audio.js            ← Web Audio API ambient drone
│   ├── particles.js        ← Ambient floating particles
│   └── main.js             ← Bootstrap, wires everything
├── assets/svg/
│   └── threads.svg         ← Reusable radial thread art
└── villain-logic.md        ← Hackathon submission document
```

---

## Deploy to GitHub Pages

```bash
# 1. Create a GitHub repo
git init
git add .
git commit -m "The Weaver — initial build"
git remote add origin https://github.com/YOUR_USERNAME/the-weaver.git
git push -u origin main

# 2. In GitHub repo settings → Pages → Source: main branch / root
# 3. Your game will be live at:
#    https://YOUR_USERNAME.github.io/the-weaver/
```

---

## Deploy to itch.io

```bash
# 1. Zip project contents with index.html at archive root
#    (avoid nesting everything under a top-level folder)
zip -r the-weaver.zip index.html README.md villain-logic.md css js assets

# 2. Go to itch.io → Create New Project
# 3. Upload the .zip
# 4. Set "Kind of Project" to HTML
# 5. Check "This file will be played in the browser"
# 6. Set viewport size to 1280 × 800
# 7. Publish
```

---

## Architecture Notes

The codebase uses a clean **event-driven separation**:

| Layer | File | Responsibility |
|---|---|---|
| Data | `data.js` | Static content only — no logic |
| Logic | `state.js` | Game engine, event bus — zero DOM |
| View | `renderer.js` | DOM updates only — zero game logic |
| Audio | `audio.js` | Web Audio API — isolated |
| FX | `particles.js` | Canvas particles — isolated |
| Bootstrap | `main.js` | Wires everything, handles UI events |

This means: you can modify the story content in `data.js` without touching any logic. You can redesign the UI in CSS without changing how the game works.

---

## Hackathon Submission

- **Playable Build**: Open `index.html` — works in any modern browser
- **Villain's Logic Document**: See `villain-logic.md`
- **Decay Preview**: Record Phase I → Phase III transition showing world desaturation and NPC silence

---

## The Philosophical Core

*The Mirror Effect* — By the end, players see their own choices replayed without the justifications that made each one feel reasonable. The game does not call the player a villain. It simply shows them what they did. The realization is theirs to make.

> "I optimised perfectly. For the wrong thing."

---

*Built with HTML, CSS, and JavaScript. No frameworks. No libraries. No build tools.*
