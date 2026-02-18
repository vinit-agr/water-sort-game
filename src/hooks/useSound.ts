import { useCallback, useRef } from 'react';

let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new AudioContext();
  }
  return audioContext;
}

function playTone(frequency: number, duration: number, type: OscillatorType = 'sine', volume = 0.15) {
  try {
    const ctx = getAudioContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);

    gainNode.gain.setValueAtTime(volume, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration);
  } catch {
    // Audio not available
  }
}

export function useSound() {
  const enabledRef = useRef(true);

  const playSelect = useCallback(() => {
    if (!enabledRef.current) return;
    playTone(600, 0.1, 'sine', 0.12);
  }, []);

  const playPour = useCallback(() => {
    if (!enabledRef.current) return;
    const ctx = getAudioContext();
    try {
      // Water-like bubbling sound
      for (let i = 0; i < 4; i++) {
        setTimeout(() => {
          playTone(200 + Math.random() * 300, 0.08, 'sine', 0.06);
        }, i * 50);
      }
      // Satisfying "plop"
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(400, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.2);
    } catch {
      // Audio not available
    }
  }, []);

  const playError = useCallback(() => {
    if (!enabledRef.current) return;
    playTone(200, 0.15, 'square', 0.08);
  }, []);

  const playComplete = useCallback(() => {
    if (!enabledRef.current) return;
    // Ascending celebratory notes
    const notes = [523, 659, 784, 1047];
    notes.forEach((freq, i) => {
      setTimeout(() => playTone(freq, 0.3, 'sine', 0.12), i * 120);
    });
  }, []);

  const playUndo = useCallback(() => {
    if (!enabledRef.current) return;
    playTone(350, 0.1, 'triangle', 0.1);
  }, []);

  const toggleSound = useCallback(() => {
    enabledRef.current = !enabledRef.current;
    return enabledRef.current;
  }, []);

  return { playSelect, playPour, playError, playComplete, playUndo, toggleSound, enabledRef };
}
