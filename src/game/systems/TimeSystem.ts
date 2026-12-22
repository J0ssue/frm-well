import { Scene } from 'phaser';
import { DAY_LENGTH_MS } from '../config';

export class TimeSystem {
  private scene: Scene;
  private day = 1;

  constructor(scene: Scene) {
    this.scene = scene;
    this.scene.registry.set('day', this.day);

    this.scene.time.addEvent({
      delay: DAY_LENGTH_MS,
      loop: true,
      callback: () => this.nextDay(),
    });
  }

  getDay(): number {
    return this.day;
  }

  setDay(day: number) {
    this.day = day;
    this.scene.registry.set('day', this.day);
  }

  private nextDay() {
    this.day++;
    this.scene.registry.set('day', this.day);
    this.scene.events.emit('new-day', this.day);
  }
}
