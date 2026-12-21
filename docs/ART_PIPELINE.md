# Art and Tiled Workflow

## Art direction

Use original or properly licensed art. Aim for a readable pixel-art style that
fits the existing 16 x 16 world tile grid. Keep silhouettes, outlines, palette,
and scale consistent between characters, crops, props, and map tiles. Do not
use ripped assets or recreate a referenced game's distinctive assets.

## Replacing the player rectangle

`src/game/systems/PlayerController.ts` currently creates a yellow Phaser
rectangle. The code change should use an actual Phaser sprite, but the project
does not yet contain a player image. Do not substitute a random sprite sheet:
first get an approved character image from the developer.

Suggested first asset contract (adjust when the actual art is supplied):

- Transparent PNG sprite sheet; keep the original editable source separately.
- Start with 16 x 24 pixel frames, four directions and four frames per
  direction (64 x 96 total); frame dimensions can change to fit the design.
- Suggested row order: down, up, left, right. Suggested column order:
  standing, walk A, standing/alternate, walk B.
- Keep the character's feet near the bottom-center of each frame and leave
  consistent transparent padding.
- If animation art is not ready, a single transparent front-facing frame is
  enough to wire the asset and validate scale; add walk cycles later.

Implementation sequence:

1. Add the approved PNG under `public/assets/characters/` and give it a stable
   Phaser texture key such as `player`.
2. Load it in the owning scene's `preload()` using the existing `assets` path
   convention. Use a spritesheet loader when frames are packed into a grid.
3. In `PlayerController`, create a sprite instead of a rectangle and retain a
   clear public reference for camera follow.
4. Define reusable directional idle/walk animations and select them from
   movement input. Avoid defining duplicate global animations on every scene
   restart.
5. Keep world/interaction coordinates deliberate: a feet-anchored sprite may
   have a different origin from the old center-anchored rectangle. Verify that
   farming still targets the intended tile.
6. Preserve pixel edges (use pixel-art-friendly rendering settings) and test
   at the actual camera zoom.

The developer should provide the character design, image, frame size, row
order, source/license, and whether edits are allowed. A small preview or
reference image is useful for matching the map palette.

## Tiled map source and export

Current paths and behavior:

- Editable map: `farm-assets/farm.tmx`
- Tileset image used by the Tiled project: `farm-assets/tilemap_packed.png`
- Runtime map export: `public/assets/farm.json`
- Runtime tileset image loaded by Phaser: `public/assets/tilemap_packed.png`
- Tiled is configured to export the map JSON to `../public/assets/farm.json`.

Workflow:

1. Edit the `.tmx` map in Tiled; keep its source tileset image beside it.
2. Preserve the 16 x 16 orthogonal grid unless a deliberate art decision changes
   the game-wide grid.
3. Give layers and object types meaningful names (for example `Ground`,
   `Decor`, `Collision`, and `Objects`) before code depends on them.
4. Export the JSON to the configured runtime path. Do not hand-edit generated
   map JSON; make changes in Tiled and export again.
5. Keep the runtime image path valid for the deployed `public/assets` layout.
   The game currently maps the Tiled tileset name `tilesheet` to Phaser's
   texture key `tiles`, so the map's embedded image path is not a substitute
   for that explicit loader mapping.
6. Run the game and verify that the map and tileset load after export.

When adding collision, object layers, or multiple maps, document the layer
names/properties expected by code and update both the Tiled source and runtime
map-loading code together. Avoid moving the current files until those paths are
updated and tested.

## Runtime asset organization

As the asset collection grows, organize runtime files by type:

```text
public/assets/
  characters/
  crops/
  tilesets/
  tilemaps/
  ui/
  audio/
```

The current map files are still at the root of `public/assets`; keep them there
until a deliberate path migration updates Tiled export settings and Phaser
loaders in the same change.
