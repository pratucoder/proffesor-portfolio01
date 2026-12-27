import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeArcDashoffset,
  computeCardTilt,
  getOrbitLayerFlags,
} from './portfolioMath';

test('computeArcDashoffset computes circumference accurately and clamps percentage', () => {
  const r = 74;
  const circ = 2 * Math.PI * r;
  assert.equal(computeArcDashoffset(100, r), 0);
  assert.equal(computeArcDashoffset(0, r), circ);
  assert.ok(Math.abs(computeArcDashoffset(50, r) - circ / 2) < 1e-9);
  assert.equal(computeArcDashoffset(140, r), 0);
  assert.equal(computeArcDashoffset(-20, r), circ);
});

test('computeCardTilt centers cleanly and stays bounded at corners', () => {
  assert.deepEqual(computeCardTilt(0.5, 0.5, 4.5), { rotateX: 0, rotateY: 0 });
  const topLeft = computeCardTilt(0, 0, 4.5);
  assert.equal(topLeft.rotateX, 4.5);
  assert.equal(topLeft.rotateY, -4.5);
  const clamped = computeCardTilt(2, -1, 4.5);
  assert.equal(clamped.rotateX, 4.5);
  assert.equal(clamped.rotateY, 4.5);
});

test('getOrbitLayerFlags toggles expected layers for each orbit mode', () => {
  assert.deepEqual(getOrbitLayerFlags('all'), {
    showDial: true,
    showPulse: true,
    showOrbits: true,
    showSweep: true,
  });
  assert.deepEqual(getOrbitLayerFlags('pulse'), {
    showDial: false,
    showPulse: true,
    showOrbits: false,
    showSweep: false,
  });
  assert.deepEqual(getOrbitLayerFlags('dial'), {
    showDial: true,
    showPulse: false,
    showOrbits: false,
    showSweep: false,
  });
});
