import { GameObjects, Scene, Types } from 'phaser';
import { PLAYER_SPEED } from '../config';

export class PlayerController {
  readonly sprite: GameObjects.Rectangle;
  private cursors: Types.Input.Keyboard.CursorKeys;

  constructor(scene: Scene, x: number, y: number) {
    this.sprite = scene.add.rectangle(x, y, 12, 12, 0xf2c14e).setDepth(5);
    this.cursors = scene.input.keyboard!.createCursorKeys();
  }

  update(delta: number) {
    const speed = PLAYER_SPEED * delta;
    if (this.cursors.left.isDown) this.sprite.x -= speed;
    if (this.cursors.right.isDown) this.sprite.x += speed;
    if (this.cursors.up.isDown) this.sprite.y -= speed;
    if (this.cursors.down.isDown) this.sprite.y += speed;
  }
}
