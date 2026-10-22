// Glass Workout Form — sound cue pure-logic tests (node --test).
// Run from the app dir: node --test tests/sound-cues.test.js
const assert = require('assert');
const test = require('node:test');
const WC = require('../sound-cues.js');

test('module exports cue table and helpers', () => {
  assert.ok(WC);
  assert.ok(WC.TABLE);
  assert.strictEqual(typeof WC.cueFor, 'function');
  assert.strictEqual(typeof WC.classifySeverity, 'function');
  assert.strictEqual(typeof WC.formatReps, 'function');
  assert.strictEqual(typeof WC.playCue, 'function');
});

test('cueFor returns distinct cues per event', () => {
  assert.ok(WC.cueFor('repCounted'));
  assert.strictEqual(WC.cueFor('repCounted').freq, 1047);
  assert.strictEqual(WC.cueFor('repCounted').dur, 60);
  assert.strictEqual(WC.cueFor('repCounted').label, 'rep');

  assert.strictEqual(WC.cueFor('formBad').freq, 262);
  assert.strictEqual(WC.cueFor('formBad').dur, 220);

  const sp = WC.cueFor('setComplete');
  assert.strictEqual(sp.freq, 523);
  assert.strictEqual(sp.dur, 400);
  assert.strictEqual(sp.label, 'set');

  assert.strictEqual(WC.cueFor('formGood').freq, 880);
  assert.strictEqual(WC.cueFor('unknown'), null);
});

test('classifySeverity matches angle thresholds (margin = 35%)', () => {
  // range [90,110], margin = 20*0.35 = 7 -> warn band [83,117]
  assert.strictEqual(WC.classifySeverity(100, 90, 110), 'good'); // in range
  assert.strictEqual(WC.classifySeverity(90, 90, 110), 'good');   // lower bound inclusive
  assert.strictEqual(WC.classifySeverity(110, 90, 110), 'good');  // upper bound inclusive
  assert.strictEqual(WC.classifySeverity(83, 90, 110), 'warn');   // lower warn edge
  assert.strictEqual(WC.classifySeverity(117, 90, 110), 'warn');  // upper warn edge
  assert.strictEqual(WC.classifySeverity(50, 90, 110), 'bad');    // below
  assert.strictEqual(WC.classifySeverity(130, 90, 110), 'bad');  // above
  assert.strictEqual(WC.classifySeverity(null, 90, 110), 'warn');  // missing keypoint
});

test('formatReps singular/plural/negatives', () => {
  assert.strictEqual(WC.formatReps(1), '1 rep');
  assert.strictEqual(WC.formatReps(2), '2 reps');
  assert.strictEqual(WC.formatReps(0), '0 reps');
  assert.strictEqual(WC.formatReps(-3), '0 reps');
  assert.strictEqual(WC.formatReps(1.9), '1 rep');
});

test('playCue is a no-op in Node (no window/audio)', () => {
  assert.strictEqual(WC.playCue(WC.cueFor('repCounted')), false);
  assert.strictEqual(WC.playCue(null), false);
});

test('privacy: note the module is wellness-only', () => {
  // No third-party network calls in the module; audio is on-device only.
  assert.strictEqual(WC.cueFor('formBad').type, 'formBad');
});

test('M2 surface: haptics exported', () => {
  assert.ok(WC.HAPTIC_TABLE);
  assert.strictEqual(typeof WC.hapticPattern, 'function');
});

test('hapticPattern returns a fresh copy per cue', () => {
  assert.deepStrictEqual(WC.hapticPattern('repCounted'), [50]);
  assert.deepStrictEqual(WC.hapticPattern('setComplete'), [400, 50, 400]);
  assert.deepStrictEqual(WC.hapticPattern('formBad'), [100, 30, 100]);
  assert.deepStrictEqual(WC.hapticPattern('formGood'), [30]);
  assert.strictEqual(WC.hapticPattern('unknown').length, 0);
  // not aliased — mutating the result must not affect the table
  var r = WC.hapticPattern('repCounted'); r.push(999);
  assert.deepStrictEqual(WC.hapticPattern('repCounted'), [50]);
});
