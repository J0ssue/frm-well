import { GameObjects, Scene, Tilemaps } from 'phaser';
import {
  CROP_COLORS,
  CROP_DAYS_PER_STAGE,
  CROP_RIPE_STAGE,
  CROP_SIZES,
  DIRT_TILE,
  TILE_SIZE,
} from '../config';
import type { SaveData } from './SaveSystem';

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
    if (this.crops.has(this.keyOf(tx, ty))) return false;
    if (this.ground.getTileAt(tx, ty)?.index !== DIRT_TILE) return false;

    this.spawn(tx, ty, 0, 0);
    return true;
  }

  getPlants(): SaveData['plants'] {
    return [...this.crops.entries()].map(([key, crop]) => {
      const [x, y] = key.split(',').map(Number);
      return { x, y, stage: crop.stage, daysInStage: crop.daysInStage };
    });
  }

  loadPlants(plants: SaveData['plants']) {
    for (const p of plants) this.spawn(p.x, p.y, p.stage, p.daysInStage);
  }

  private spawn(tx: number, ty: number, stage: number, daysInStage: number) {
    const rect = this.scene.add.rectangle(
      tx * TILE_SIZE + TILE_SIZE / 2,
      ty * TILE_SIZE + TILE_SIZE / 2,
      CROP_SIZES[stage],
      CROP_SIZES[stage],
      CROP_COLORS[stage],
    );
    this.crops.set(this.keyOf(tx, ty), { rect, stage, daysInStage });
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
