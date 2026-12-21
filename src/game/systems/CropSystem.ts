import { GameObjects, Scene, Tilemaps } from 'phaser';
import {
  CROP_COLORS,
  CROP_DAYS_PER_STAGE,
  CROP_RIPE_STAGE,
  CROP_SIZES,
  DIRT_TILE,
  TILE_SIZE,
} from '../config';

type Crop = { rect: GameObjects.Rectangle; stage: number; daysInStage: number };

export class CropSystem {
  private scene: Scene;
  private ground: Tilemaps.TilemapLayer;
  private crops = new Map<string, Crop>();

  constructor(scene: Scene, ground: Tilemaps.TilemapLayer) {
    this.scene = scene;
    this.ground = ground;
    this.scene.events.on('new-day', this.onNewDay, this);
  }

  /** Returns true if a ripe crop was harvested. */
  tryHarvest(tx: number, ty: number): boolean {
    const key = this.keyOf(tx, ty);
    const crop = this.crops.get(key);
    if (!crop || crop.stage !== CROP_RIPE_STAGE) return false;

    crop.rect.destroy();
    this.crops.delete(key);
    return true;
  }

  /** Returns true if a new crop was planted. */
  tryPlant(tx: number, ty: number): boolean {
    const key = this.keyOf(tx, ty);
    if (this.crops.has(key)) return false;
    if (this.ground.getTileAt(tx, ty)?.index !== DIRT_TILE) return false;

    const rect = this.scene.add.rectangle(
      tx * TILE_SIZE + TILE_SIZE / 2,
      ty * TILE_SIZE + TILE_SIZE / 2,
      CROP_SIZES[0],
      CROP_SIZES[0],
      CROP_COLORS[0],
    );
    this.crops.set(key, { rect, stage: 0, daysInStage: 0 });
    return true;
  }

  private onNewDay() {
    for (const crop of this.crops.values()) {
      if (crop.stage >= CROP_RIPE_STAGE) continue;

      crop.daysInStage++;
      if (crop.daysInStage >= CROP_DAYS_PER_STAGE) {
        crop.daysInStage = 0;
        this.grow(crop);
      }
    }
  }

  private grow(crop: Crop) {
    crop.stage++;
    crop.rect.setSize(CROP_SIZES[crop.stage], CROP_SIZES[crop.stage]);
    crop.rect.setFillStyle(CROP_COLORS[crop.stage]);
  }

  private keyOf(tx: number, ty: number): string {
    return `${tx},${ty}`;
  }
}
