# Code Structure and Growth Guidelines

## Current structure

```text
src/
  main.ts                    # Browser bootstrap
  game/
    main.ts                  # Phaser configuration and scene registration
    config.ts                # Shared tuning constants
    scenes/
      Game.ts                # World scene and feature coordination
      UI.ts                  # HUD scene
    systems/
      PlayerController.ts    # Player input and movement (currently visual too)
      CropSystem.ts          # Planting, growth, harvesting
      Inventory.ts           # Crop and gold counts
      TimeSystem.ts          # Day progression
farm-assets/                 # Editable Tiled source project
public/assets/               # Files loaded by the running game
docs/                        # Project, art, and architecture guidance
```

## Responsibilities

- **Bootstrap (`src/main.ts`)** starts the Phaser app; keep browser startup and
  DOM concerns out of gameplay systems.
- **Game setup (`src/game/main.ts`, `config.ts`)** configures Phaser scenes and
  shared game-wide values.
- **Scenes (`scenes/`)** own lifecycle and coordinate world/UI objects. Keep
  scene methods focused on setup, update orchestration, and translating input
  into calls to gameplay systems.
- **Systems (`systems/`)** own reusable gameplay rules and state transitions.
  Keep them independent of UI rendering where practical; communicate changes
  through return values, events, or explicit methods.
- **Entities (`entities/`, add when needed)** represent persistent world actors
  and objects, such as a player or NPC, when behavior/state has outgrown a
  simple system. Keep visual animation and identity distinct from unrelated
  rules.
- **Data (`data/`, add when needed)** holds structured content such as crop,
  item, NPC, and location definitions when those lists become too large for
  focused config modules.
- **UI (`ui/`, add when needed)** is for reusable HUD, menu, and dialog
  components if the UI scene grows beyond a small scene.
- **Assets** live in `public/assets/`; editable map sources stay in
  `farm-assets/`. Avoid embedding asset paths throughout gameplay logic.

## Growth rules

1. Do not create folders or abstraction layers just to anticipate hypothetical
   features. Move code when a clear responsibility or repeated use appears.
2. Keep scenes thin: put rules in systems and keep input, rendering, and
   persistence concerns separate.
3. Prefer small classes/modules with one reason to change. Avoid one
   all-purpose `GameManager` or giant scene.
4. Make dependencies visible through constructor parameters or explicit method
   calls; avoid hidden global state. Phaser's registry/events are appropriate
   for simple cross-scene communication, but should not become an untyped
   database.
5. Keep gameplay definitions and balance values centralized and typed. Use
   stable IDs for content rather than matching display labels.
6. Keep save data separate from live Phaser objects. Persist plain data (IDs,
   positions, inventory, crop states), then reconstruct display objects when a
   save is loaded.
7. Respect scene lifecycle: remove listeners and stop timers owned by a scene
   or system when it shuts down, so restarts do not multiply callbacks.
8. Keep rendering details out of core rules where reasonable, and test rules
   without requiring a rendered scene when a test setup is introduced.
9. Update the Tiled layer/property contract when code begins depending on map
   metadata.
10. Keep naming consistent, use strict TypeScript types, and run the project's
    build after implementation changes.

## Incremental destination

Do not reorganize everything now. As features grow, evolve toward:

```text
src/game/
  scenes/       # Phaser scene lifecycle and coordination
  entities/     # Player, NPC, and world-entity behavior
  systems/      # Farming, time, inventory, interaction, save rules
  ui/           # Reusable HUD, menus, and dialogs
  data/         # Typed content definitions
  config/       # Shared settings when config.ts is no longer sufficient
  assets/       # Asset keys/load helpers only if asset loading grows complex
```

Make each move as part of a feature, update imports and relevant documentation,
and build before considering the refactor complete.
