import { GameObjects, Scene } from 'phaser';
import { CROP_IDS, CROP_TYPES, type CropId } from '../config';

export class UI extends Scene {
  private label!: GameObjects.Text;

  constructor() {
    super('UI');
  }

  create() {
    this.label = this.add.text(16, 16, '', {
      fontSize: '24px',
      color: '#ffffff',
    });
    this.refresh();

    this.registry.events.on('changedata', this.refresh, this);
    this.events.once('shutdown', () => {
      this.registry.events.off('changedata', this.refresh, this);
    });
  }

  private refresh() {
    const day = this.registry.get('day') ?? 1;
    const crops = this.registry.get('crops') ?? 0;
    const gold = this.registry.get('gold') ?? 0;
    const selected: CropId = this.registry.get('selectedCrop') ?? 'carrot';

    this.label.setText(
      `Day ${day}   Crops: ${crops}   Gold: ${gold}\n` +
        `Planting: ${CROP_TYPES[selected].name} (keys 1-${CROP_IDS.length})`,
    );
  }
}
