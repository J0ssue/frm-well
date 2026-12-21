# Project Overview and Progress

## Premise

An original 2D farm-life game: grow crops, improve a rural home, meet the
community, and gradually uncover a more mysterious side of the setting. The
intended feel combines cozy daily routines with darker folklore/story
possibilities. Genre references are inspiration, not a source for copied art,
characters, writing, maps, or UI.

## Current prototype

The project is Phaser 4 + TypeScript + Vite. Its current playable loop includes
keyboard movement, tilling, planting/harvesting, crop growth over game days,
selling crops, and a small HUD. The farm map is edited in Tiled. The player and
crop stages currently use colored rectangles, not final art.

## Progress

Use `[x]` for implemented and checked, `[~]` for a basic prototype, and `[ ]`
for not started. Keep these honest and update them when work lands.

- [x] App boots and builds with Phaser, TypeScript, and Vite.
- [x] A Tiled-exported farm map loads in the game.
- [~] Basic movement and farm interactions work; world collision and polished
  controls are not yet listed as complete.
- [~] Day, crop growth, selling, and HUD form a minimal playable loop.
- [ ] Replace the yellow player rectangle with an original character sprite;
  add directional idle/walk animations when the sprite sheet is available.
- [ ] Replace crop rectangles with crop art and define a consistent visual
  palette/style.
- [ ] Expand the farm map with purposeful layers, landmarks, and collision
  properties.
- [ ] Add persistent saves and broader progression only after their design is
  defined.

**Current stage:** playable prototype / visual foundation. The next visible
milestone is the real player character. A single overall percentage is not
meaningful yet because the full game scope has not been estimated; use the
checklist above rather than implying the game is nearly complete.

## Next milestone: player character

1. Provide an original or properly licensed transparent PNG sprite sheet (see
   `ART_PIPELINE.md`).
2. Put the approved runtime image under `public/assets/characters/`.
3. Load it in the game scene, create a Phaser sprite and animations, and adapt
   `PlayerController` to use that sprite while preserving movement behavior.
4. Check its in-game size, pixel sharpness, feet position, camera follow, and
   interaction tile targeting.
5. Mark the character item complete only after checking it in the running game.

## What the developer can provide

- The player design or reference you own/have permission to use: outfit,
  colors, silhouette, hair/hat, and any farming-tool details.
- A transparent PNG sprite sheet (or a static front-facing placeholder to start)
  and its frame dimensions / row order.
- The art source/license and whether it may be edited.
- A Tiled project/map update when you are ready; keep the `.tmx` source and
  tileset image together under `farm-assets/`, then export to the configured
  runtime location.
- Feedback on whether the direction should lean more cozy, more eerie, or
  balance both.

## Progress update rule

When finishing a feature, update this checklist and mention what was checked.
Keep technical debt or deferred design choices in the relevant documentation;
do not inflate progress by counting scaffolding as finished gameplay.
