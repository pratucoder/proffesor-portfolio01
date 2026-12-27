import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createMentoringRecord,
  resolveInitialTheme,
  validateAdvisingForm,
} from './advisingLogic';
import { getThemeChimeFrequencies, resolveInitialSound } from './audioChimes';

test('validateAdvisingForm flags missing/invalid fields and accepts valid input', () => {
  const emptyErrors = validateAdvisingForm({
    name: '',
    email: 'invalid',
    affiliation: '',
    topic: 'Course Doubt',
    slotId: '',
    notes: 'short',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.affiliation);
  assert.ok(emptyErrors.slotId);
  assert.ok(emptyErrors.notes);

  const validErrors = validateAdvisingForm({
    name: 'Rohan Deshmukh',
    email: 'rohan@dypcoei.edu.in',
    affiliation: 'B.Tech Computer · 2nd Year',
    topic: 'Data Structures Doubt',
    slotId: 'mon-1430',
    notes: 'Would like help analyzing Dijkstra time complexity.',
  });
  assert.deepEqual(validErrors, {});
});

test('createMentoringRecord trims strings and stamps ISO date', () => {
  const fixedNow = new Date('2026-12-26T10:00:00.000Z');
  const rec = createMentoringRecord(
    {
      name: '  Ananya Joshi  ',
      email: ' ananya@dypcoei.edu.in ',
      affiliation: ' TE IT ',
      topic: ' Database Lab ',
      slotId: 'tue-1600',
      notes: '  Need review of B+ tree split cases.  ',
    },
    'Tuesday, Jan 05 · 4:00 PM – 4:30 PM',
    fixedNow
  );
  assert.equal(rec.name, 'Ananya Joshi');
  assert.equal(rec.email, 'ananya@dypcoei.edu.in');
  assert.equal(rec.affiliation, 'TE IT');
  assert.equal(rec.submittedAt, '2026-12-26T10:00:00.000Z');
});

test('resolveInitialTheme and sound helpers default safely', () => {
  assert.equal(resolveInitialTheme('dark'), 'dark');
  assert.equal(resolveInitialTheme('paper'), 'paper');
  assert.equal(resolveInitialTheme(null), 'paper');
  assert.equal(resolveInitialSound('off'), false);
  assert.equal(resolveInitialSound(null), true);
  assert.ok(getThemeChimeFrequencies('paper')[0] > getThemeChimeFrequencies('dark')[0]);
});
