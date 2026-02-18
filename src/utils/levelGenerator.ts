import { type Tube, TUBE_CAPACITY, ALL_COLORS, type LevelConfig, type ColorId } from '../types/game';
import { isGameWon } from './gameLogic';

/** Get level configuration based on level number */
export function getLevelConfig(level: number): LevelConfig {
  // Gradually increase difficulty
  if (level <= 3) return { level, numColors: 3, emptyTubes: 2 };
  if (level <= 6) return { level, numColors: 4, emptyTubes: 2 };
  if (level <= 9) return { level, numColors: 5, emptyTubes: 2 };
  if (level <= 12) return { level, numColors: 6, emptyTubes: 2 };
  if (level <= 15) return { level, numColors: 7, emptyTubes: 2 };
  if (level <= 18) return { level, numColors: 8, emptyTubes: 2 };
  if (level <= 21) return { level, numColors: 9, emptyTubes: 2 };
  if (level <= 24) return { level, numColors: 10, emptyTubes: 2 };
  return { level, numColors: Math.min(11, 10 + Math.floor((level - 24) / 3)), emptyTubes: 2 };
}

/** Seeded random number generator for reproducible levels */
function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

/** Fisher-Yates shuffle with seeded RNG */
function shuffle<T>(arr: T[], rng: () => number): T[] {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** Generate a level's starting tube configuration */
export function generateLevel(level: number): Tube[] {
  const config = getLevelConfig(level);
  const { numColors, emptyTubes } = config;

  // Pick colors for this level
  const colors = ALL_COLORS.slice(0, numColors);

  // Create the full set of color segments (4 of each color)
  const allSegments: ColorId[] = [];
  for (const color of colors) {
    for (let i = 0; i < TUBE_CAPACITY; i++) {
      allSegments.push(color);
    }
  }

  // Try multiple seeds to find a solvable, non-trivial puzzle
  for (let attempt = 0; attempt < 50; attempt++) {
    const seed = level * 10000 + attempt * 137;
    const rng = seededRandom(seed);
    const shuffled = shuffle(allSegments, rng);

    // Fill tubes
    const tubes: Tube[] = [];
    for (let i = 0; i < numColors; i++) {
      const tube: Tube = [];
      for (let j = 0; j < TUBE_CAPACITY; j++) {
        tube.push(shuffled[i * TUBE_CAPACITY + j]);
      }
      tubes.push(tube);
    }

    // Add empty tubes
    for (let i = 0; i < emptyTubes; i++) {
      tubes.push([]);
    }

    // Skip if already solved or trivially easy
    if (isGameWon(tubes)) continue;

    // Check that at least some tubes have mixed colors (non-trivial)
    const mixedCount = tubes.filter(
      t => t.length > 0 && new Set(t).size > 1
    ).length;
    if (mixedCount < Math.min(3, numColors)) continue;

    return tubes;
  }

  // Fallback: just use last shuffle
  const rng = seededRandom(level * 10000);
  const shuffled = shuffle(allSegments, rng);
  const tubes: Tube[] = [];
  for (let i = 0; i < numColors; i++) {
    const tube: Tube = [];
    for (let j = 0; j < TUBE_CAPACITY; j++) {
      tube.push(shuffled[i * TUBE_CAPACITY + j]);
    }
    tubes.push(tube);
  }
  for (let i = 0; i < emptyTubes; i++) {
    tubes.push([]);
  }
  return tubes;
}
