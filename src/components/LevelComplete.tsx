import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LevelCompleteProps {
  level: number;
  moves: number;
  onNextLevel: () => void;
}

interface Particle {
  id: number;
  x: number;
  color: string;
  size: number;
  duration: number;
  delay: number;
}

const CONFETTI_COLORS = [
  '#ef4444', '#3b82f6', '#22c55e', '#eab308',
  '#a855f7', '#f97316', '#ec4899', '#06b6d4',
];

function generateParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
    size: 4 + Math.random() * 8,
    duration: 1.5 + Math.random() * 2,
    delay: Math.random() * 0.8,
  }));
}

export default function LevelComplete({ level, moves, onNextLevel }: LevelCompleteProps) {
  const [particles] = useState(() => generateParticles(40));

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        onNextLevel();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onNextLevel]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        />

        {/* Confetti */}
        {particles.map(p => (
          <div
            key={p.id}
            className="confetti-particle absolute rounded-sm"
            style={{
              left: `${p.x}%`,
              top: '-5%',
              width: p.size,
              height: p.size * 0.6,
              backgroundColor: p.color,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}

        {/* Card */}
        <motion.div
          className="relative z-10 flex flex-col items-center gap-6 p-8 rounded-3xl mx-4"
          style={{
            background: 'linear-gradient(145deg, rgba(30,30,60,0.95), rgba(20,20,50,0.98))',
            border: '1px solid rgba(255,255,255,0.1)',
            boxShadow: '0 25px 60px rgba(0,0,0,0.5), 0 0 40px rgba(99,102,241,0.15)',
          }}
          initial={{ scale: 0.7, y: 30, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
        >
          {/* Trophy */}
          <motion.div
            className="text-6xl"
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.3 }}
          >
            🏆
          </motion.div>

          <div className="text-center">
            <motion.h2
              className="text-2xl font-bold text-white mb-1"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Level {level} Complete!
            </motion.h2>
            <motion.p
              className="text-white/50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Solved in {moves} {moves === 1 ? 'move' : 'moves'}
            </motion.p>
          </div>

          <motion.button
            className="px-8 py-3 rounded-2xl font-semibold text-white text-lg"
            style={{
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              boxShadow: '0 4px 20px rgba(99,102,241,0.4)',
            }}
            onClick={onNextLevel}
            whileHover={{ scale: 1.05, boxShadow: '0 6px 25px rgba(99,102,241,0.5)' }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            Next Level →
          </motion.button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
