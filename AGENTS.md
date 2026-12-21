# Agent Guide

## Project premise

Build an original 2D farm-life game with approachable farming and town-life
systems, alongside room for a more mysterious, darker rural story. Stardew
Valley and Graveyard Keeper are high-level genre references only. Do not copy
their characters, artwork, maps, writing, names, UI, or other protected content.
Keep the game's own setting, tone, mechanics, and visual identity.

## Before changing code

- Read `docs/PROJECT_STATUS.md` for the current scope and priorities.
- Read `docs/ARCHITECTURE.md` before adding or moving game code.
- Read `docs/ART_PIPELINE.md` when changing Tiled maps or visual assets.
- Inspect the relevant source files and preserve existing behavior unless the
  task asks for a behavior change.
- Prefer a small, working feature over speculative systems for future content.

## Project conventions

- Runtime: Phaser 4, TypeScript, and Vite.
- Keep scene lifecycle and orchestration in `src/game/scenes/`.
- Keep reusable gameplay rules in `src/game/systems/`; avoid putting entire
  game systems in a scene or UI class.
- Keep tuning values in `src/game/config.ts` or focused data modules, not
  duplicated as unexplained literals.
- Store runtime-loaded files under `public/assets/`. Keep editable Tiled source
  files under `farm-assets/`; treat exported JSON as generated output.
- Use clear, stable Phaser asset keys. Load assets during scene `preload()`,
  create game objects during scene setup, and clean up event listeners/timers
  with the owning scene lifecycle.
- Keep presentation separate from gameplay rules. Replacing placeholder
  rectangles with sprites must not change planting, harvesting, or movement
  rules unintentionally.
- Do not add a dependency, abstraction, or new folder layer without a current
  use case.
- Update the relevant status/documentation checklist when a feature is
  completed or its scope changes.

## Validation

- Run `npm run build-nolog` after TypeScript or asset-loading changes.
- For visual changes, run `npm run dev-nolog` and verify the feature in the
  browser; report if visual validation was not possible.
- Do not mark a feature complete merely because it compiles.
