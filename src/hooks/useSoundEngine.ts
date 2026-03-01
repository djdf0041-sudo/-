import { useEffect, useRef, useCallback } from 'react';

const NOTE_MAP: Record<string, number> = {
  a: 261.63, // C4
  s: 293.66, // D4
  d: 329.63, // E4
  f: 349.23, // F4
  g: 392.00, // G4
  h: 440.00, // A4
  j: 493.88, // B4
  k: 523.25, // C5
  l: 587.33, // D5
};

export function useSoundEngine() {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const enabledRef = useRef<boolean>(false);
  const initializedRef = useRef(false);

  const getCtx = useCallback(() => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  }, []);

  const playNote = useCallback((freq: number) => {
    if (!enabledRef.current) return;
    const ctx = getCtx();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2000, now);

    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.12, now + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.8);

    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.85);
  }, [getCtx]);

  const setEnabled = useCallback((val: boolean) => {
    enabledRef.current = val;
  }, []);

  const getEnabled = useCallback(() => enabledRef.current, []);

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    const stored = localStorage.getItem('katgroup-sound');
    const defaultOn = stored !== null ? stored === 'true' : false;
    enabledRef.current = isMobile ? false : defaultOn;

    const handleKey = (e: KeyboardEvent) => {
      if (e.repeat) return;
      const key = e.key.toLowerCase();
      if (NOTE_MAP[key]) {
        playNote(NOTE_MAP[key]);
      }
    };

    // Unlock on first interaction
    const unlock = () => {
      if (audioCtxRef.current?.state === 'suspended') {
        audioCtxRef.current.resume();
      }
    };

    window.addEventListener('keydown', handleKey);
    document.addEventListener('click', unlock, { once: true });

    return () => {
      window.removeEventListener('keydown', handleKey);
    };
  }, [playNote]);

  return { playNote, setEnabled, getEnabled, NOTE_MAP };
}
