import { useState, useCallback } from 'react';
import type { GameState } from '../types/game';
import { pourTube, isGameWon, cloneTubes } from '../utils/gameLogic';
import { generateLevel } from '../utils/levelGenerator';

function loadProgress(): number {
  try {
    const saved = localStorage.getItem('water-sort-level');
    return saved ? Math.max(1, parseInt(saved, 10)) : 1;
  } catch {
    return 1;
  }
}

function saveProgress(level: number) {
  try {
    localStorage.setItem('water-sort-level', String(level));
  } catch {
    // Storage not available
  }
}

function createInitialState(level: number): GameState {
  return {
    tubes: generateLevel(level),
    moves: 0,
    level,
    selectedTube: null,
    isComplete: false,
    history: [],
  };
}

export function useGameState() {
  const [state, setState] = useState<GameState>(() => createInitialState(loadProgress()));

  const selectTube = useCallback((index: number) => {
    setState(prev => {
      if (prev.isComplete) return prev;

      // No tube selected yet - select this one (if non-empty)
      if (prev.selectedTube === null) {
        if (prev.tubes[index].length === 0) return prev;
        return { ...prev, selectedTube: index };
      }

      // Same tube - deselect
      if (prev.selectedTube === index) {
        return { ...prev, selectedTube: null };
      }

      // Try to pour
      const result = pourTube(prev.tubes, prev.selectedTube, index);

      if (result.poured) {
        const won = isGameWon(result.tubes);
        if (won) {
          saveProgress(Math.max(prev.level + 1, loadProgress()));
        }
        return {
          ...prev,
          tubes: result.tubes,
          moves: prev.moves + 1,
          selectedTube: null,
          isComplete: won,
          history: [...prev.history, cloneTubes(prev.tubes)],
        };
      }

      // Pour failed - select the new tube instead (if non-empty)
      if (prev.tubes[index].length === 0) {
        return { ...prev, selectedTube: null };
      }
      return { ...prev, selectedTube: index };
    });
  }, []);

  const undo = useCallback(() => {
    setState(prev => {
      if (prev.history.length === 0) return prev;
      const history = [...prev.history];
      const tubes = history.pop()!;
      return {
        ...prev,
        tubes,
        moves: prev.moves - 1,
        selectedTube: null,
        isComplete: false,
        history,
      };
    });
  }, []);

  const restart = useCallback(() => {
    setState(prev => createInitialState(prev.level));
  }, []);

  const nextLevel = useCallback(() => {
    setState(prev => {
      const next = prev.level + 1;
      saveProgress(Math.max(next, loadProgress()));
      return createInitialState(next);
    });
  }, []);

  const goToLevel = useCallback((level: number) => {
    setState(createInitialState(level));
  }, []);

  return { state, selectTube, undo, restart, nextLevel, goToLevel };
}
