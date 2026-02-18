import { motion } from 'framer-motion';

interface ControlsProps {
  moves: number;
  level: number;
  canUndo: boolean;
  soundEnabled: boolean;
  onUndo: () => void;
  onRestart: () => void;
  onToggleSound: () => void;
}

export default function Controls({
  moves,
  level,
  canUndo,
  soundEnabled,
  onUndo,
  onRestart,
  onToggleSound,
}: ControlsProps) {
  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-md mx-auto">
      {/* Stats bar */}
      <div className="flex items-center justify-between w-full px-4">
        <div className="flex items-center gap-2">
          <span className="text-white/40 text-sm uppercase tracking-wider">Level</span>
          <motion.span
            key={level}
            className="text-xl font-bold text-white"
            initial={{ scale: 1.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            {level}
          </motion.span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-white/40 text-sm uppercase tracking-wider">Moves</span>
          <motion.span
            key={moves}
            className="text-xl font-bold text-white"
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            {moves}
          </motion.span>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-3">
        <motion.button
          className="btn-glass rounded-xl px-5 py-2.5 text-sm font-medium text-white/70 flex items-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed"
          onClick={onUndo}
          disabled={!canUndo}
          whileTap={{ scale: 0.95 }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8h8a3 3 0 0 0 0-6H7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M5 5L2.5 7.5L5 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Undo
        </motion.button>

        <motion.button
          className="btn-glass rounded-xl px-5 py-2.5 text-sm font-medium text-white/70 flex items-center gap-2"
          onClick={onRestart}
          whileTap={{ scale: 0.95 }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M2.5 8a5.5 5.5 0 1 1 1.6 3.9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M2 4.5v3.5h3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Restart
        </motion.button>

        <motion.button
          className="btn-glass rounded-xl p-2.5 text-white/70"
          onClick={onToggleSound}
          whileTap={{ scale: 0.95 }}
          title={soundEnabled ? 'Mute' : 'Unmute'}
        >
          {soundEnabled ? (
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M2 7v4h3l4 4V3L5 7H2z" fill="currentColor" />
              <path d="M12.5 5.5a4.5 4.5 0 0 1 0 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M14.5 3.5a7.5 7.5 0 0 1 0 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M2 7v4h3l4 4V3L5 7H2z" fill="currentColor" />
              <path d="M13 6.5l4 5M17 6.5l-4 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          )}
        </motion.button>
      </div>
    </div>
  );
}
