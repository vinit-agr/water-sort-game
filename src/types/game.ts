export type ColorId =
  | 'red' | 'blue' | 'green' | 'yellow' | 'purple'
  | 'orange' | 'pink' | 'cyan' | 'lime' | 'rose'
  | 'teal' | 'indigo';

export const ALL_COLORS: ColorId[] = [
  'red', 'blue', 'green', 'yellow', 'purple',
  'orange', 'pink', 'cyan', 'lime', 'rose',
  'teal', 'indigo',
];

export const COLOR_VALUES: Record<ColorId, string> = {
  red: '#ef4444',
  blue: '#3b82f6',
  green: '#22c55e',
  yellow: '#eab308',
  purple: '#a855f7',
  orange: '#f97316',
  pink: '#ec4899',
  cyan: '#06b6d4',
  lime: '#84cc16',
  rose: '#f43f5e',
  teal: '#14b8a6',
  indigo: '#6366f1',
};

export const COLOR_GRADIENTS: Record<ColorId, [string, string]> = {
  red: ['#ef4444', '#dc2626'],
  blue: ['#3b82f6', '#2563eb'],
  green: ['#22c55e', '#16a34a'],
  yellow: ['#eab308', '#ca8a04'],
  purple: ['#a855f7', '#9333ea'],
  orange: ['#f97316', '#ea580c'],
  pink: ['#ec4899', '#db2777'],
  cyan: ['#06b6d4', '#0891b2'],
  lime: ['#84cc16', '#65a30d'],
  rose: ['#f43f5e', '#e11d48'],
  teal: ['#14b8a6', '#0d9488'],
  indigo: ['#6366f1', '#4f46e5'],
};

/** Each tube holds up to TUBE_CAPACITY segments (bottom = index 0) */
export const TUBE_CAPACITY = 4;

/** A tube is an array of color segments, bottom-first */
export type Tube = ColorId[];

export interface GameState {
  tubes: Tube[];
  moves: number;
  level: number;
  selectedTube: number | null;
  isComplete: boolean;
  history: Tube[][];
}

export interface LevelConfig {
  level: number;
  numColors: number;
  emptyTubes: number;
}

export interface PourResult {
  tubes: Tube[];
  poured: boolean;
  fromIndex: number;
  toIndex: number;
  count: number;
}
