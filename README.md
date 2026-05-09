# 💣 MineRace — Zero Gravity Edition

> A real-time Minesweeper racing game where you compete against an AI opponent on the same board. Built as part of the "Make a Boring Game Interesting" challenge.

![MineRace](https://img.shields.io/badge/status-active-4fc3f7?style=flat-square&labelColor=03030a)
![React](https://img.shields.io/badge/React-TypeScript-4fc3f7?style=flat-square&labelColor=03030a)
![Vite](https://img.shields.io/badge/built%20with-Vite-4fc3f7?style=flat-square&labelColor=03030a)

---

## What is MineRace?

Classic Minesweeper is a solo puzzle. MineRace turns it into a **live race**.

You and an AI opponent get the **exact same board**. Both play simultaneously. First to clear all safe cells wins. The AI adapts to your chosen difficulty — from a reckless rookie to a probability-calculating oracle.

---

## Features

- **Three AI difficulty levels** — Rookie (random), Detective (constraint solving), Oracle (probability engine)
- **Three grid sizes** — Easy 8×8, Medium 10×10, Hard 12×12
- **Live race UI** — dual boards side by side, real-time progress bars, elapsed timer
- **Live feed** — event ticker showing what both sides are doing in real time
- **Session leaderboard** — tracks all your races with results, time, and cells cleared
- **Animated starfield** — full-screen drifting star canvas for the zero-gravity vibe
- **Smooth animations** — cell reveals, mine hits, result overlay, staggered hero load

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | React + TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Fonts | Orbitron + Space Mono (Google Fonts) |
| State | Custom hooks (no external state library) |

---

## Getting Started

```bash
# Clone the repo
git clone https://github.com/yourusername/minerace.git
cd minerace

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## How to Play

| Action | Input |
|---|---|
| Reveal a cell | Left click |
| Flag a mine | Right click |
| Start a race | Click any cell on your board |
| New game | Click "New Race" |
| Pause / Resume | Click "Pause" |

The game starts the moment you click your **first cell** — the AI kicks in simultaneously.

---

## AI Levels Explained

### Rookie
Clicks a random unrevealed cell every 1.5 seconds. Will detonate on mines. Easiest to beat.

### Detective
Uses **constraint solving** — analyses every revealed numbered cell and its neighbors to deduce:
- Cells that are definitely safe → reveals them
- Cells that are definitely mines → flags them

Falls back to random when no deductions are possible. Never detonates on a mine it can identify.

### Oracle
Everything Detective does, plus a **probability engine** — when no logical deductions exist, it calculates the statistical likelihood of each unrevealed cell being a mine based on adjacent numbers, then picks the safest move. Extremely difficult to beat on Hard mode.

---

## Project Structure

```
src/
├── components/
│   ├── StarField.tsx       # Animated canvas starfield
│   ├── Nav.tsx             # Top navigation bar
│   ├── Hero.tsx            # Landing hero section
│   ├── ConfigBar.tsx       # Difficulty + AI selectors
│   ├── RaceStatus.tsx      # Progress bars + timer
│   ├── Board.tsx           # Game board wrapper
│   ├── Cell.tsx            # Individual cell component
│   ├── LiveFeed.tsx        # Real-time event ticker
│   ├── ResultOverlay.tsx   # Win/loss overlay
│   └── Leaderboard.tsx     # Session results table
├── hooks/
│   ├── useGame.ts          # Core game state + logic
│   ├── useAI.ts            # AI tick behavior
│   ├── useTimer.ts         # Elapsed timer
│   └── useStarField.ts     # Canvas animation loop
├── types/
│   └── game.ts             # Shared TypeScript types
├── App.tsx
├── main.tsx
└── index.css               # CSS variables, global styles
```

---

## Design System

The UI uses a dark space aesthetic with two primary accent colors:

```css
--blue: #4fc3f7   /* Player color — progress, hovers, highlights */
--red:  #ff6b6b   /* AI color — flags, AI progress, defeat state */
--gold: #ffd54f   /* Leaderboard rank #1 */
--void: #03030a   /* Page background */
```

Fonts: **Orbitron** for display/scores, **Space Mono** for UI and data.

---

## Deploying

### Vercel (recommended)
```bash
npm run build
vercel deploy dist/
```

### Netlify
```bash
npm run build
# Drag and drop the dist/ folder into netlify.com/drop
```

### GitHub Pages
```bash
npm run build
# Push dist/ to your gh-pages branch
```

---

## Roadmap

- [ ] Sound effects (mine hit, clear, win)
- [ ] Theme switcher (Cyberpunk, Retro Terminal)
- [ ] Co-op mode — play with the AI against a harder board
- [ ] Persistent leaderboard with localStorage
- [ ] Shareable result cards
- [ ] Mobile touch support

---

## Built For

> **"Make a Boring Game Interesting"** — redesign a simple/basic game using creativity.
> Added: Better UI/Animations · AI Opponent · Themes · Score Tracking / Leaderboard

---

## License

MIT — do whatever you want with it.