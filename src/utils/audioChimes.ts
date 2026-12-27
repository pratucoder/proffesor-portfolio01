import { ThemeMode } from '../types/faculty';

export type ChimeEffect =
  | 'click'
  | 'tab'
  | 'theme-paper'
  | 'theme-dark'
  | 'modal-open'
  | 'modal-close'
  | 'success';

export const SOUND_STORAGE_KEY = 'mk-portfolio-sound';

export function resolveInitialSound(rawStored: string | null | undefined): boolean {
  if (rawStored === 'off') return false;
  return true;
}

export function getThemeChimeFrequencies(theme: ThemeMode): number[] {
  // Bright gentle triad for Paper vs deeper grounded triad for Dark
  return theme === 'paper' ? [587.33, 739.99, 880.0] : [220.0, 261.63, 329.63];
}

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedCtx) {
      sharedCtx = new AudioCtx();
    }
    if (sharedCtx.state === 'suspended') {
      void sharedCtx.resume();
    }
    return sharedCtx;
  } catch {
    return null;
  }
}

function triggerTone(
  ctx: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  volume: number,
  type: OscillatorType = 'sine'
) {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, volume), now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playChime(effect: ChimeEffect, enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    switch (effect) {
      case 'click':
        triggerTone(ctx, 440, 0, 0.055, 0.03, 'triangle');
        break;
      case 'tab':
        triggerTone(ctx, 540, 0, 0.07, 0.034, 'sine');
        triggerTone(ctx, 810, 0.02, 0.07, 0.016, 'sine');
        break;
      case 'theme-paper':
        getThemeChimeFrequencies('paper').forEach((n, i) =>
          triggerTone(ctx, n, i * 0.055, 0.34, 0.034, 'sine')
        );
        break;
      case 'theme-dark':
        getThemeChimeFrequencies('dark').forEach((n, i) =>
          triggerTone(ctx, n, i * 0.06, 0.4, 0.036, 'sine')
        );
        break;
      case 'modal-open':
        triggerTone(ctx, 330, 0, 0.16, 0.028, 'sine');
        triggerTone(ctx, 495, 0.04, 0.22, 0.024, 'sine');
        break;
      case 'modal-close':
        triggerTone(ctx, 392, 0, 0.11, 0.022, 'sine');
        triggerTone(ctx, 293.66, 0.035, 0.15, 0.018, 'sine');
        break;
      case 'success':
        triggerTone(ctx, 523.25, 0, 0.16, 0.036, 'sine');
        triggerTone(ctx, 659.25, 0.07, 0.2, 0.036, 'sine');
        triggerTone(ctx, 783.99, 0.14, 0.32, 0.042, 'sine');
        break;
    }
  } catch {
    // Gracefully ignore audio errors in restricted environments
  }
}

export function playCourseTone(frequencyHz: number, enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const safeHz = Math.max(140, Math.min(880, frequencyHz));
    triggerTone(ctx, safeHz, 0, 0.9, 0.06, 'sine');
    triggerTone(ctx, safeHz * 2, 0, 0.45, 0.018, 'sine');
  } catch {
    // Ignore audio errors
  }
}
