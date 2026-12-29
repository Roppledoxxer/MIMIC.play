# MIMIC — A World That Learns You

A playable 3D first-person survival sandbox built with HTML, CSS, JavaScript, and Three.js.

You wake up inside an abandoned futuristic research facility inhabited by autonomous robots that **observe, remember, learn, and repeat** actions demonstrated by you and by each other — without hardcoded task scripts or external AI APIs.

## Quick Start

### Play directly (GitHub Pages or local)
Open `index.html` in a modern desktop browser (Chrome, Edge, or Firefox). All textures, geometry, audio, and Three.js code are bundled into `js/game.bundle.js` with zero external assets.

### Run with the included local server (recommended)
```bash
node server.js
```
Then open `http://127.0.0.1:4173`.

### Develop / rebuild bundle
```bash
npm install
npm run build
```
Use `npm run dev` to watch and rebuild `js/game.bundle.js` while editing `src/`.

## Controls

| Key | Action |
|---|---|
| `WASD` / Arrow Keys | Move |
| `SHIFT` | Sprint |
| `SPACE` | Jump |
| `E` | Interact (pick up, door panels, sockets, repair, elevator, terminals) |
| `LMB` | Use / insert battery / throw held object |
| `RMB` / `Q` | Grab or drop object |
| `F` / `Tab` | Open Robot Neural Inspection & Command Terminal |
| `C` | Quick Field Command Bar (`1`–`9` hotkeys, Unit or ALL) |
| `ESC` | Pause / unlock mouse |

## Core Systems

- **`src/ai.js`** — Observation (FOV + distance + ray-AABB line-of-sight through glass windows), multi-step sequence recording, episodic & spatial object memory, peer-to-peer memory sync, low-confidence mistakes/retries, utility-based autonomous execution, and `localStorage` persistence.
- **`src/robots.js`** — Five distinct articulated chassis archetypes:
  - **Echo** (`COMPANION`) — expressive OLED visor moods, fast mirror learner
  - **Mule** & **Fork** (`WORKER`) — tracked industrial haulers
  - **Gauge** (`ENGINEER`) — bipedal manipulator chassis with repair weld tool
  - **Scout** (`EXPLORER`) — hovering recon unit with rotating radar dish
  - **Aegis** (`GUARD`) — heavy armored sentinel for threat suppression
- **`src/facility.js`** — Seamless multi-room complex (Cryo Wakeup Bay, Central Observation Atrium, Storage & Salvage Bay, Auxiliary Relay Room, Main Spine Corridor, Reactor Power Hall with spinning core & working freight elevator, Research Lab, Security Bay).
- **`src/textures.js`** — Procedural PBR `CanvasTexture` generator (albedo, bump, roughness maps, signage, and live terminal screens).
- **`src/objects.js`** — Physical interactive objects with gravity, bounce, wall sliding, and thrown-projectile collision.
- **`src/audio.js`** — Procedural Web Audio synthesizer (ambience, footsteps, servos, robot chirps, door pneumatics, reactor hum, sparks).
- **`src/particles.js`** — Pooled dust motes, sparks, and steam emitters.
- **`src/player.js`** & **`src/ui.js`** & **`src/storage.js`** & **`src/game.js`** — First-person controller, minimal sci-fi HUD, floating `[WATCHING]` / `[LEARNED]` indicators, Robot Inspection Terminal, Settings menu, and `localStorage` save/load.

## License

MIT — customize freely.
