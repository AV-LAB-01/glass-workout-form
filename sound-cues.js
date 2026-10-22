/**
 * Glass Workout Form — sound cue logic (rep counted / form bad / good / set done).
 *
 * Pure logic = cueFor, classifySeverity, formatReps (safe in Node tests).
 * playCue() is browser-only (Web Audio) and is a guarded no-op without a window.
 * Exposed as window.WorkoutCues (UMD). Not medical advice.
 */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.WorkoutCues = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var CUE_TYPES = {
    repCounted: 'repCounted',
    formBad: 'formBad',
    formGood: 'formGood',
    setComplete: 'setComplete'
  };

  // frequency (Hz), duration (ms), label. Chosen for distinctiveness on small speakers.
  var TABLE = {
    repCounted:  { type: 'repCounted',  freq: 1047, dur: 60,  label: 'rep'   }, // B6 short beep
    formBad:     { type: 'formBad',     freq: 262,  dur: 220, label: 'bad'   }, // C4 low buzz
    formGood:    { type: 'formGood',    freq: 880,  dur: 50,  label: 'good'  }, // A5 tick
    setComplete: { type: 'setComplete', freq: 523,  dur: 400, label: 'set'   }  // C6 hold
  };

  function cueFor(name) {
    return TABLE[name] || null;
  }

  // Mirrors analyze() in index.html: within [min,max]=good, w/in (max-min)*.35 margin=warn, else bad.
  function classifySeverity(value, min, max) {
    if (value == null) return 'warn';
    var margin = (max - min) * 0.35;
    if (value >= min && value <= max) return 'good';
    if (value >= min - margin && value <= max + margin) return 'warn';
    return 'bad';
  }

  function formatReps(n) {
    var count = Math.max(0, Math.floor(Number(n) || 0));
    return count + ' ' + (count === 1 ? 'rep' : 'reps');
  }

  // --- M2: haptic feedback patterns (Vibration API; pure, testable) ---
  var HAPTIC_TABLE = {
    repCounted:  [50],
    formGood:    [30],
    formBad:     [100, 30, 100],
    setComplete: [400, 50, 400]
  };
  function hapticPattern(name) {
    return Array.isArray(HAPTIC_TABLE[name]) ? HAPTIC_TABLE[name].slice() : [];
  }

  var ctx = null;
  function playCue(cue) {
    if (!cue) return false;
    if (typeof window === 'undefined') return false; // no audio in Node/tests
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    try {
      ctx = ctx || new AC();
      var freq = cue.freq || 440;
      var dur = cue.dur || 80;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'sine'; osc.frequency.value = freq;
      osc.connect(gain); gain.connect(ctx.destination);
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur / 1000);
      osc.start();
      osc.stop(ctx.currentTime + dur / 1000 + 0.01);
      return true;
    } catch (e) {
      return false;
    }
  }

  function play(name) {
    var cue = cueFor(name);
    if (cue) playCue(cue);
    return cue || null;
  }

  return {
    CUE_TYPES: CUE_TYPES,
    TABLE: TABLE,
    cueFor: cueFor,
    classifySeverity: classifySeverity,
    formatReps: formatReps,
    playCue: playCue,
    play: play,
    HAPTIC_TABLE: HAPTIC_TABLE,
    hapticPattern: hapticPattern
  };
});
