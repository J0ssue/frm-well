export const TILE_SIZE = 16;
export const DIRT_TILE = 26;

export const CROP_GROW_MS = 3000;
export const CROP_SIZES = [4, 7, 10];
export const CROP_COLORS = [0x9be564, 0x4caf50, 0xe67e22];
export const CROP_RIPE_STAGE = 2;
export const CROP_SELL_PRICE = 10;

export const PLAYER_SPEED = 0.1;
export const PLAYER_FRAME = 98;

export const DAY_LENGTH_MS = 10000;
export const CROP_DAYS_PER_STAGE = 1;

export const CAMERA_PADDING = 128;

export type CropId = 'carrot' | 'blueberry';

export type CropType = {
  name: string;
  daysPerStage: number;
  sellPrice: number;
  sizes: number[];
  colors: number[];
};

export const CROP_TYPES: Record<CropId, CropType> = {
  carrot: {
    name: 'Carrot',
    daysPerStage: 1,
    sellPrice: 10,
    sizes: [4, 7, 10],
    colors: [0x9be564, 0x4caf50, 0xe67e22],
  },
  blueberry: {
    name: 'Blueberry',
    daysPerStage: 2,
    sellPrice: 35,
    sizes: [4, 8, 12],
    colors: [0xb2dfdb, 0x5c6bc0, 0x283593],
  },
};

export const CROP_IDS = Object.keys(CROP_TYPES) as CropId[];
