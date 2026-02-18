import { useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import GameBoard from './components/GameBoard';
import Controls from './components/Controls';
import LevelComplete from './components/LevelComplete';
import { useGameState } from './hooks/useGameState';
import { useSound } from './hooks/useSound';

function App() {
  const { state, selectTube, undo, restart, nextLevel } = useGameState();
  const { playSelect, playPour, playComplete, playUndo, toggleSound } = useSound();
  const [soundEnabled, setSoundEnabled] = useState(true);
  const prevMovesRef = useRef(state.moves);

  // Sound effects for pour / undo based on move count changes
  useEffect(() => {
    const prev = prevMovesRef.current;
    prevMovesRef.current = state.moves;

    if (state.moves > prev) {
      playPour();
    } else if (state.moves < prev && prev > 0) {
      playUndo();
    }
  }, [state.moves, playPour, playUndo]);

  // Level complete celebration
  useEffect(() => {
    if (state.isComplete) {
      playComplete();
    }
  }, [state.isComplete, playComplete]);

  const handleSelectTube = (index: number) => {
    if (state.selectedTube === null && state.tubes[index].length > 0) {
      playSelect();
    }
    selectTube(index);
  };

  const handleToggleSound = () => {
    const enabled = toggleSound();
    setSoundEnabled(enabled);
  };

  return (
    <div className="h-full flex flex-col items-center justify-between py-6 px-4 overflow-hidden">
      {/* Header */}
      <div className="text-center mb-2">
        <h1 className="text-2xl font-bold tracking-tight">
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Water Sort
          </span>
        </h1>
      </div>

      {/* Controls */}
      <Controls
        moves={state.moves}
        level={state.level}
        canUndo={state.history.length > 0}
        soundEnabled={soundEnabled}
        onUndo={undo}
        onRestart={restart}
        onToggleSound={handleToggleSound}
      />

      {/* Game board */}
      <div className="flex-1 flex items-center justify-center w-full max-w-lg">
        <GameBoard state={state} onSelectTube={handleSelectTube} />
      </div>

      {/* Hint text */}
      <div className="text-white/20 text-xs text-center pb-2">
        Tap a tube to select, then tap another to pour
      </div>

      {/* Level complete overlay */}
      <AnimatePresence>
        {state.isComplete && (
          <LevelComplete
            level={state.level}
            moves={state.moves}
            onNextLevel={nextLevel}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
