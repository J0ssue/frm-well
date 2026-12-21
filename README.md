# Farm Game

An early 2D farm-life game prototype built with Phaser 4, TypeScript, and Vite.
The goal is to grow an original game around farming, rural community, and a
mysterious story. Cozy farming and darker rural-life games are genre
inspirations; this project will have its own characters, world, writing, art,
and identity.

The current prototype includes:

- A Tiled-authored farm map.
- Keyboard movement.
- Basic tilling, planting, crop growth, and harvesting.
- A simple day clock, crop selling, and HUD.

The player and crop visuals are still colored-shape placeholders. See
[project progress](docs/PROJECT_STATUS.md) for what is implemented and what is
next.

## Run locally

### Requirements

- [Node.js](https://nodejs.org/) and npm.
- [Tiled](https://www.mapeditor.org/) is only needed to edit or export the farm
  map.

### Setup and start

From the project directory:

```bash
npm install
npm run dev-nolog
```

Open the local URL printed by Vite in the terminal (usually
`http://localhost:8080`). Leave the terminal running while playing; Vite
refreshes the browser when source files change.

To check a production build:

```bash
npm run build-nolog
```

The generated site is written to `dist/`.

The `-nolog` scripts skip the Phaser template's anonymous template-usage
logging script. `npm run dev` and `npm run build` are also available and invoke
that script.

## Current controls

| Input | Action |
|---|---|
| Arrow keys | Move |
| Space | Till the ground tile under the player |
| E | Plant on tilled ground or harvest a ripe crop |
| S | Sell harvested crops |

These are prototype controls and may change as the game develops.

## Project layout

```text
farm-assets/             Editable Tiled map and tileset source
public/assets/           Runtime-loaded maps, tilesets, and game art
src/
  main.ts                Browser bootstrap
  game/
    main.ts              Phaser game and scene setup
    config.ts            Shared game constants
    scenes/              Game world and HUD scenes
    systems/              Player, crops, time, and inventory logic
docs/                    Project status, art workflow, and architecture
```

See [architecture and folder structure](docs/ARCHITECTURE.md) before adding
larger features. The structure is intentionally small for now; grow it as
responsibilities emerge rather than adding speculative layers.

## Working with Tiled and art

Edit the farm map at `farm-assets/farm.tmx`. Its tileset source is
`farm-assets/tilemap_packed.png`; export the map JSON to
`public/assets/farm.json`. Phaser currently loads the exported map and runtime
tileset from `public/assets/`. Make map changes in Tiled and re-export instead
of editing generated JSON by hand.

The next art milestone is an original or properly licensed player sprite.
Provide a transparent PNG and its frame size / row order; a single frame is
enough to begin, and directional walk cycles can follow. See the
[art and Tiled workflow](docs/ART_PIPELINE.md) for asset recommendations and
integration steps.

## Project guides

- [Progress and next milestone](docs/PROJECT_STATUS.md)
- [Art and Tiled workflow](docs/ART_PIPELINE.md)
- [Architecture and code organization](docs/ARCHITECTURE.md)
- [Instructions for coding agents](AGENTS.md)
