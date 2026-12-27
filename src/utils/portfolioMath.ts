import { OrbitMode } from '../types/faculty';

/**
 * Computes stroke-dashoffset for a radial SVG gauge arc.
 * Clamps percentage strictly into [0, 100].
 */
export function computeArcDashoffset(percent: number, radius: number): number {
  const safePercent = Math.max(0, Math.min(100, Number.isFinite(percent) ? percent : 0));
  const circumference = 2 * Math.PI * radius;
  return circumference * (1 - safePercent / 100);
}

/**
 * Computes bounded 3D card tilt angles from normalized cursor coordinates [0, 1].
 */
export function computeCardTilt(
  normX: number,
  normY: number,
  maxDeg = 4.5
): { rotateX: number; rotateY: number } {
  const clampedX = Math.max(0, Math.min(1, Number.isFinite(normX) ? normX : 0.5));
  const clampedY = Math.max(0, Math.min(1, Number.isFinite(normY) ? normY : 0.5));
  const dx = clampedX - 0.5;
  const dy = clampedY - 0.5;
  return {
    rotateX: Number((-dy * 2 * maxDeg).toFixed(2)),
    rotateY: Number((dx * 2 * maxDeg).toFixed(2)),
  };
}

/**
 * Resolves which orbital SVG layers are visible for a chosen portrait orbit mode.
 */
export function getOrbitLayerFlags(mode: OrbitMode) {
  return {
    showDial: mode === 'all' || mode === 'dial',
    showPulse: mode === 'all' || mode === 'pulse',
    showOrbits: mode === 'all' || mode === 'orbits',
    showSweep: mode === 'all' || mode === 'sweep',
  };
}
