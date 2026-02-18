import { motion } from 'framer-motion';
import { type Tube, TUBE_CAPACITY, COLOR_GRADIENTS, type ColorId } from '../types/game';
import { isTubeComplete } from '../utils/gameLogic';

interface TestTubeProps {
  tube: Tube;
  index: number;
  isSelected: boolean;
  onClick: () => void;
}

const SEGMENT_HEIGHT = 28;
const TUBE_WIDTH = 48;
const TUBE_INNER_HEIGHT = SEGMENT_HEIGHT * TUBE_CAPACITY;

export default function TestTube({ tube, isSelected, onClick }: TestTubeProps) {
  const complete = isTubeComplete(tube);

  return (
    <motion.button
      className="flex flex-col items-center cursor-pointer focus:outline-none"
      onClick={onClick}
      whileTap={{ scale: 0.95 }}
      animate={{
        y: isSelected ? -14 : 0,
      }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
    >
      {/* Tube rim */}
      <div
        className="tube-rim"
        style={{
          width: TUBE_WIDTH + 8,
          height: 6,
        }}
      />

      {/* Tube body */}
      <div
        className="tube-glass relative"
        style={{
          width: TUBE_WIDTH,
          height: TUBE_INNER_HEIGHT,
          boxShadow: isSelected
            ? '0 0 20px rgba(99, 102, 241, 0.4), inset 0 0 15px rgba(99, 102, 241, 0.1)'
            : complete
            ? '0 0 15px rgba(34, 197, 94, 0.3), inset 0 0 10px rgba(34, 197, 94, 0.05)'
            : '0 4px 20px rgba(0, 0, 0, 0.3)',
          borderColor: isSelected
            ? 'rgba(99, 102, 241, 0.5)'
            : complete
            ? 'rgba(34, 197, 94, 0.4)'
            : undefined,
          animation: isSelected ? 'tube-pulse 1.5s ease-in-out infinite' : undefined,
        }}
      >
        {/* Liquid segments - bottom aligned */}
        <div className="absolute bottom-0 left-0 right-0 flex flex-col-reverse">
          {tube.map((color, segIndex) => {
            const [from, to] = COLOR_GRADIENTS[color as ColorId];
            return (
              <motion.div
                key={`${segIndex}-${color}`}
                className="liquid-segment w-full"
                style={{
                  height: SEGMENT_HEIGHT,
                  background: `linear-gradient(180deg, ${from} 0%, ${to} 100%)`,
                }}
                initial={{ scaleY: 0, opacity: 0 }}
                animate={{ scaleY: 1, opacity: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 20,
                  delay: segIndex * 0.03,
                }}
              />
            );
          })}
        </div>

        {/* Complete checkmark overlay */}
        {complete && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center z-20"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 300, delay: 0.2 }}
          >
            <div className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 7L6 10L11 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </motion.div>
        )}
      </div>
    </motion.button>
  );
}
