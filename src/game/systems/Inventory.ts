import { Data } from 'phaser';
import { CROP_SELL_PRICE } from '../config';

export class Inventory {
  private registry: Data.DataManager;
  private cropCount = 0;
  private goldCount = 0;

  constructor(registry: Data.DataManager) {
    this.registry = registry;
    this.publish();
  }

  get crops() {
    return this.cropCount;
  }

  get gold() {
    return this.goldCount;
  }

  addCrop() {
    this.cropCount++;
    this.publish();
  }

  sellAll() {
    this.goldCount += this.cropCount * CROP_SELL_PRICE;
    this.cropCount = 0;
    this.publish();
  }

  load(crops: number, gold: number) {
    this.cropCount = crops;
    this.goldCount = gold;
    this.publish();
  }

  /** Share the numbers through Phaser's registry so any scene (like a HUD) can read them. */
  private publish() {
    this.registry.set('crops', this.cropCount);
    this.registry.set('gold', this.goldCount);
  }
}
