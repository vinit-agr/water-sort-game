import { motion } from 'framer-motion';
import type { GameState } from '../types/game';
import TestTube from './TestTube';

interface GameBoardProps {
  state: GameState;
  onSelectTube: (index: number) => void;
}

export default function GameBoard({ state, onSelectTube }: GameBoardProps) {
  const { tubes, selectedTube } = state;
  const totalTubes = tubes.length;

  // Split tubes into rows for better layout
  const topRowCount = Math.ceil(totalTubes / 2);
  const topRow = tubes.slice(0, topRowCount);
  const bottomRow = tubes.slice(topRowCount);

  return (
    <motion.div
      className="flex flex-col items-center gap-6 py-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Top row */}
      <div className="flex items-end justify-center gap-3 flex-wrap">
        {topRow.map((tube, i) => (
          <TestTube
            key={`tube-${i}`}
            tube={tube}
            index={i}
            isSelected={selectedTube === i}
            onClick={() => onSelectTube(i)}
          />
        ))}
      </div>

      {/* Bottom row */}
      {bottomRow.length > 0 && (
        <div className="flex items-end justify-center gap-3 flex-wrap">
          {bottomRow.map((tube, i) => {
            const actualIndex = topRowCount + i;
            return (
              <TestTube
                key={`tube-${actualIndex}`}
                tube={tube}
                index={actualIndex}
                isSelected={selectedTube === actualIndex}
                onClick={() => onSelectTube(actualIndex)}
              />
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
