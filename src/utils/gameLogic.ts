import { type Tube, TUBE_CAPACITY, type PourResult, type ColorId } from '../types/game';

/** Get the top color of a tube (last element) */
export function topColor(tube: Tube): string | null {
  return tube.length > 0 ? tube[tube.length - 1] : null;
}

/** Count consecutive same-color segments from top */
export function topCount(tube: Tube): number {
  if (tube.length === 0) return 0;
  const color = tube[tube.length - 1];
  let count = 0;
  for (let i = tube.length - 1; i >= 0; i--) {
    if (tube[i] === color) count++;
    else break;
  }
  return count;
}

/** Check if a tube is complete (full with one color) */
export function isTubeComplete(tube: Tube): boolean {
  return tube.length === TUBE_CAPACITY && new Set(tube).size === 1;
}

/** Check if a pour from one tube to another is valid */
export function canPour(from: Tube, to: Tube): boolean {
  if (from.length === 0) return false;
  if (to.length >= TUBE_CAPACITY) return false;
  if (to.length === 0) return true;
  return topColor(from) === topColor(to);
}

/** Perform a pour and return the new state */
export function pourTube(tubes: Tube[], fromIdx: number, toIdx: number): PourResult {
  if (fromIdx === toIdx) {
    return { tubes, poured: false, fromIndex: fromIdx, toIndex: toIdx, count: 0 };
  }

  const from = [...tubes[fromIdx]];
  const to = [...tubes[toIdx]];

  if (!canPour(from, to)) {
    return { tubes, poured: false, fromIndex: fromIdx, toIndex: toIdx, count: 0 };
  }

  const color = topColor(from)!;
  let count = 0;
  const space = TUBE_CAPACITY - to.length;

  while (from.length > 0 && topColor(from) === color && count < space) {
    from.pop();
    to.push(color as ColorId);
    count++;
  }

  const newTubes = tubes.map((t, i) => {
    if (i === fromIdx) return from;
    if (i === toIdx) return to;
    return [...t];
  });

  return { tubes: newTubes, poured: true, fromIndex: fromIdx, toIndex: toIdx, count };
}

/** Check if the game is won */
export function isGameWon(tubes: Tube[]): boolean {
  return tubes.every(tube => tube.length === 0 || isTubeComplete(tube));
}

/** Deep clone tubes array */
export function cloneTubes(tubes: Tube[]): Tube[] {
  return tubes.map(tube => [...tube]);
}
