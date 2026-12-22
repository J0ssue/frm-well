import { CropId } from '../config';

export type SaveData = {
  day: number;
  crops: Partial<Record<CropId, number>>;
  gold: number;
  soil: { x: number; y: number }[];
  plants: {
    type: CropId;
    x: number;
    y: number;
    stage: number;
    daysInStage: number;
  }[];
};

const SAVE_KEY = 'farm-save-v2';

export const SaveSystem = {
  save(data: SaveData) {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    } catch (error) {
      // Saving is best-effort: ignore storage errors
    }
  },
  load(): SaveData | null {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      return raw ? (JSON.parse(raw) as SaveData) : null;
    } catch (error) {
      return null;
    }
  },
};
