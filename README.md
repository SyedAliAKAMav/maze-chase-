# Maze Chase — Neon Arcade

**One maze. Four ghosts. Three lives. Good luck.**

A lightweight retro arcade game built for the browser. Pick a difficulty, clear the maze and try to beat your own high score. No downloads, accounts or unnecessary dependencies.

## Why this exists

A modern, AI-assisted rebuild inspired by my university Data Structures and Algorithms coursework. The goal is to explore graph search and game-state management through a playable application, rather than just a textbook example. This is a new implementation, not the original coursework source.

## Play

Open `index.html` in a modern browser, keeping the other source files in the same directory. Select Chill, Classic or Overdrive and hit Start Game.

- Arrow keys or WASD to move; on-screen directional controls on touch devices.
- Collect every pellet to advance to the next level.
- Power pellets briefly let you capture ghosts for bonus points.
- Three lives per run; progressively faster levels.
- P / Escape to pause; M to mute. Original procedural music and sound effects start after a user interaction.
- High score and sound preferences are saved locally in your browser.

## Under the hood

| Component | Approach |
|---|---|
| Maze | Two-dimensional grid, treated as an unweighted graph |
| Pathfinding | Queue-based breadth-first search (BFS), with a visited set |
| Ghost behaviour | Direct pursuit, projected targets, randomized movement and frightened movement |
| Game state | Maps for pellets, explicit state transitions, buffered direction input |
| Rendering | Canvas 2D and a fixed-step simulation driven by requestAnimationFrame |
| Audio | Web Audio API oscillators and gain envelopes; no downloaded tracks |

`engine.js` contains independent game logic. `app.js` handles rendering, interaction, sound and persistence. `styles.css` handles the interface.

BFS takes O(V + E) time and O(V) auxiliary space on the maze graph, with at most four outgoing edges per walkable tile.

## Run the tests

With Node.js 18+:

```bash
node --test tests/engine.test.js
```

The tests cover maze reachability, shortest paths, movement validation, pellet scoring, power-ups, collisions, life loss and level progression.

## Scope

An unofficial maze-chase homage using a custom layout, programmatically drawn visuals and a newly written audio loop. No official Pac-Man assets, soundtrack or branding are included. No API keys, real payments, analytics, external network calls or personal data collection. High scores are local and editable, not a secure competitive leaderboard.
