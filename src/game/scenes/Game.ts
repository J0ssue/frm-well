import { Input, Scene, Tilemaps } from 'phaser';
import { DIRT_TILE } from '../config';
import { CropSystem } from '../systems/CropSystem';
import { PlayerController } from '../systems/PlayerController';
import { Inventory } from '../systems/Inventory';
import { TimeSystem } from '../systems/TimeSystem';

export class Game extends Scene {
  private ground!: Tilemaps.TilemapLayer;
  private player!: PlayerController;
  private crops!: CropSystem;

  private tillKey!: Input.Keyboard.Key;
  private actKey!: Input.Keyboard.Key;
  private sellKey!: Input.Keyboard.Key;

  private inventory!: Inventory;

  private clock!: TimeSystem;

  constructor() {
    super('Game');
  }

  preload() {
    this.load.setPath('assets');
    this.load.tilemapTiledJSON('farm', 'farm.json');
    this.load.image('tiles', 'tilemap_packed.png');
  }

  create() {
    this.createMap();
    this.player = new PlayerController(this, 100, 100);
    this.clock = new TimeSystem(this);
    this.crops = new CropSystem(this, this.ground);
    this.inventory = new Inventory(this.registry);
    this.setupKeys();
    this.setupCamera();
    this.scene.launch('UI');
  }

  update(_time: number, delta: number) {
    this.player.update(delta);
    this.handleFarmingInput();
    this.handleSellInput();
  }

  private createMap() {
    const map = this.add.tilemap('farm');
    const tileset = map.addTilesetImage('tilesheet', 'tiles');
    this.ground = map.createLayer('Ground', tileset!) as Tilemaps.TilemapLayer;
  }

  private setupKeys() {
    const keyboard = this.input.keyboard!;
    this.tillKey = keyboard.addKey('SPACE');
    this.actKey = keyboard.addKey('E');
    this.sellKey = keyboard.addKey('S');
  }

  private setupCamera() {
    this.cameras.main.setZoom(2);
    this.cameras.main.startFollow(this.player.sprite);
  }

  private handleFarmingInput() {
    const tile = this.ground.worldToTileXY(
      this.player.sprite.x,
      this.player.sprite.y,
    );
    if (!tile) return;

    if (Input.Keyboard.JustDown(this.tillKey)) {
      this.ground.putTileAt(DIRT_TILE, tile.x, tile.y);
    }
    if (Input.Keyboard.JustDown(this.actKey)) {
      if (this.crops.tryHarvest(tile.x, tile.y)) {
        this.inventory.addCrop();
      } else {
        this.crops.tryPlant(tile.x, tile.y);
      }
    }
  }

  private handleSellInput() {
    if (Input.Keyboard.JustDown(this.sellKey)) this.inventory.sellAll();
  }
}
