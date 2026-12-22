import { Data } from 'phaser';
import { CROP_IDS, CROP_TYPES, type CropId } from '../config';

export type Harvest = Record<CropId, number>;

const emptyHarvest = (): Harvest =>
  Object.fromEntries(CROP_IDS.map((id) => [id, 0])) as Harvest;

export class Inventory {
  private registry: Data.DataManager;
  private harvested: Harvest = emptyHarvest();
  private goldCount = 0;

  constructor(registry: Data.DataManager) {
    this.registry = registry;
    this.publish();
  }

  /** Total crops of every type. */
  get crops(): number {
    return CROP_IDS.reduce((sum, id) => sum + this.harvested[id], 0);
  }

  get gold(): number {
    return this.goldCount;
  }

  getHarvest(): Harvest {
    return { ...this.harvested };
  }

  addCrop(type: CropId) {
    this.harvested[type]++;
    this.publish();
  }

  sellAll() {
    for (const id of CROP_IDS) {
      this.goldCount += this.harvested[id] * CROP_TYPES[id].sellPrice;
    }
    this.harvested = emptyHarvest();
    this.publish();
  }

  load(harvested: Partial<Harvest>, gold: number) {
    this.harvested = { ...emptyHarvest(), ...harvested };
    this.goldCount = gold;
    this.publish();
  }

  /** Share the numbers through Phaser's registry so any scene (like a HUD) can read them. */
  private publish() {
    this.registry.set('harvest', this.getHarvest());
    this.registry.set('crops', this.crops);
    this.registry.set('gold', this.goldCount);
  }
}
