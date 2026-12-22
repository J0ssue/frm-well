import { Input, Scene, Tilemaps } from 'phaser';
import { DIRT_TILE, CAMERA_PADDING, CROP_IDS, type CropId } from '../config';
import { CropSystem } from '../systems/CropSystem';
import { PlayerController } from '../systems/PlayerController';
import { Inventory } from '../systems/Inventory';
import { TimeSystem } from '../systems/TimeSystem';
import { SaveSystem } from '../systems/SaveSystem';

const SEED_KEYS_NAMES = ['ONE', 'TWO', 'THREE', 'FOUR'];

export class Game extends Scene {
  private ground!: Tilemaps.TilemapLayer;
  private player!: PlayerController;
  private crops!: CropSystem;

  private tillKey!: Input.Keyboard.Key;
  private actKey!: Input.Keyboard.Key;
  private sellKey!: Input.Keyboard.Key;
  private seedKeys: Input.Keyboard.Key[] = [];
  private selectedCrop: CropId = 'carrot';

  private inventory!: Inventory;

  private mapWidth = 0;
  private mapHeight = 0;

  private clock!: TimeSystem;

  constructor() {
    super('Game');
  }

  preload() {
    this.load.setPath('assets');
    this.load.tilemapTiledJSON('farm', 'farm.json');
    this.load.image('tiles', 'tilemap_packed.png');
    this.load.spritesheet('characters', 'characters.png', {
      frameWidth: 16,
      frameHeight: 16,
    });
  }

  create() {
    this.createMap();
    this.player = new PlayerController(this, 100, 100);
    this.clock = new TimeSystem(this);
    this.crops = new CropSystem(this, this.ground);
    this.inventory = new Inventory(this.registry);
    this.loadGame();
    this.events.on('new-day', () => this.saveGame());
    this.setupKeys();
    this.setupCamera();
    this.scene.launch('UI');
  }

  update(_time: number, delta: number) {
    this.player.update(delta);
    this.keepPlayerInsideMap();
    this.handleFarmingInput();
    this.handleSeedSelection();
    this.handleSellInput();
  }

  private handleSeedSelection() {
    this.seedKeys.forEach((key, i) => {
      if (!Input.Keyboard.JustDown(key)) return;
      this.selectedCrop = CROP_IDS[i];
      this.registry.set('selectedCrop', this.selectedCrop);
    });
  }

  private saveGame() {
    SaveSystem.save({
      day: this.clock.getDay(),
      crops: this.inventory.getHarvest(),
      gold: this.inventory.gold,
      soil: this.ground
        .filterTiles((tile: Tilemaps.Tile) => tile.index === DIRT_TILE)
        .map((tile: Tilemaps.Tile) => ({ x: tile.x, y: tile.y })),
      plants: this.crops.getPlants(),
    });
  }

  private loadGame() {
    const data = SaveSystem.load();
    if (!data) return;

    for (const spot of data.soil) {
      this.ground.putTileAt(DIRT_TILE, spot.x, spot.y);
    }

    this.crops.loadPlants(data.plants);
    this.inventory.load(data.crops, data.gold);
    this.clock.setDay(data.day);
  }

  private createMap() {
    const map = this.add.tilemap('farm');
    this.mapWidth = map.widthInPixels;
    this.mapHeight = map.heightInPixels;
    const tileset = map.addTilesetImage('tilesheet', 'tiles');
    this.ground = map.createLayer('Ground', tileset!) as Tilemaps.TilemapLayer;
  }

  private setupKeys() {
    const keyboard = this.input.keyboard!;
    this.tillKey = keyboard.addKey('SPACE');
    this.actKey = keyboard.addKey('E');
    this.sellKey = keyboard.addKey('S');

    this.seedKeys = CROP_IDS.map((_, i) => keyboard.addKey(SEED_KEYS_NAMES[i]));
    this.registry.set('selectedCrops', this.selectedCrop);
  }

  private setupCamera() {
    const camera = this.cameras.main;
    camera.setZoom(2);
    camera.setBounds(
      -CAMERA_PADDING,
      -CAMERA_PADDING,
      this.mapWidth + CAMERA_PADDING * 2,
      this.mapHeight + CAMERA_PADDING * 2,
    );
    camera.startFollow(this.player.sprite);
  }

  private handleFarmingInput() {
    const tile = this.ground.worldToTileXY(
      this.player.sprite.x,
      this.player.sprite.y,
    );
    if (!tile) return;

    if (Input.Keyboard.JustDown(this.tillKey)) {
      this.ground.putTileAt(DIRT_TILE, tile.x, tile.y);
      this.saveGame();
    }
    if (Input.Keyboard.JustDown(this.actKey)) {
      const harvested = this.crops.tryHarvest(tile.x, tile.y);
      if (harvested) {
        this.inventory.addCrop(harvested);
      } else {
        this.crops.tryPlant(tile.x, tile.y, this.selectedCrop);
      }

      this.saveGame();
    }
  }

  private handleSellInput() {
    if (!Input.Keyboard.JustDown(this.sellKey)) return;
    this.inventory.sellAll();
    this.saveGame();
  }

  private keepPlayerInsideMap() {
    const sprite = this.player.sprite;

    sprite.x = Math.min(Math.max(sprite.x, 0), this.mapWidth);
    sprite.y = Math.min(Math.max(sprite.y, 0), this.mapHeight);
  }
}
