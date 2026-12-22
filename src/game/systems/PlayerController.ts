import { GameObjects, Scene, Types } from 'phaser';
import { PLAYER_SPEED, PLAYER_FRAME } from '../config';

export class PlayerController {
  readonly sprite: GameObjects.Image;
  private cursors: Types.Input.Keyboard.CursorKeys;

  constructor(scene: Scene, x: number, y: number) {
    this.sprite = scene.add.image(x, y, 'characters', PLAYER_FRAME).setDepth(5);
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
