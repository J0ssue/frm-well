import { GameObjects, Scene, Tilemaps } from 'phaser';
import {
  CROP_RIPE_STAGE,
  CROP_TYPES,
  DIRT_TILE,
  TILE_SIZE,
  type CropId,
} from '../config';
import type { SaveData } from './SaveSystem';

type Crop = {
  type: CropId;
  rect: GameObjects.Rectangle;
  stage: number;
  daysInStage: number;
};

export class CropSystem {
  private scene: Scene;
  private ground: Tilemaps.TilemapLayer;
  private crops = new Map<string, Crop>();

  constructor(scene: Scene, ground: Tilemaps.TilemapLayer) {
    this.scene = scene;
    this.ground = ground;
    this.scene.events.on('new-day', this.onNewDay, this);
  }

  /** Returns the harvested crop type, or null if nothing was ripe. */
  tryHarvest(tx: number, ty: number): CropId | null {
    const key = this.keyOf(tx, ty);
    const crop = this.crops.get(key);
    if (!crop || crop.stage !== CROP_RIPE_STAGE) return null;

    crop.rect.destroy();
    this.crops.delete(key);
    return crop.type;
  }

  /** Returns true if a new crop was planted. */
  tryPlant(tx: number, ty: number, type: CropId = 'carrot'): boolean {
    if (this.crops.has(this.keyOf(tx, ty))) return false;
    if (this.ground.getTileAt(tx, ty)?.index !== DIRT_TILE) return false;

    this.spawn(type, tx, ty, 0, 0);
    return true;
  }

  getPlants(): SaveData['plants'] {
    return [...this.crops.entries()].map(([key, crop]) => {
      const [x, y] = key.split(',').map(Number);
      return {
        type: crop.type,
        x,
        y,
        stage: crop.stage,
        daysInStage: crop.daysInStage,
      };
    });
  }

  loadPlants(plants: SaveData['plants']) {
    for (const p of plants)
      this.spawn(p.type, p.x, p.y, p.stage, p.daysInStage);
  }

  private spawn(
    type: CropId,
    tx: number,
    ty: number,
    stage: number,
    daysInStage: number,
  ) {
    const look = CROP_TYPES[type];
    const rect = this.scene.add.rectangle(
      tx * TILE_SIZE + TILE_SIZE / 2,
      ty * TILE_SIZE + TILE_SIZE / 2,
      look.sizes[stage],
      look.sizes[stage],
      look.colors[stage],
    );
    this.crops.set(this.keyOf(tx, ty), { type, rect, stage, daysInStage });
  }

  private onNewDay() {
    for (const crop of this.crops.values()) {
      if (crop.stage >= CROP_RIPE_STAGE) continue;

      crop.daysInStage++;
      if (crop.daysInStage >= CROP_TYPES[crop.type].daysPerStage) {
        crop.daysInStage = 0;
        this.grow(crop);
      }
    }
  }

  private grow(crop: Crop) {
    const look = CROP_TYPES[crop.type];
    crop.stage++;
    crop.rect.setSize(look.sizes[crop.stage], look.sizes[crop.stage]);
    crop.rect.setFillStyle(look.colors[crop.stage]);
  }

  private keyOf(tx: number, ty: number): string {
    return `${tx},${ty}`;
  }
}
