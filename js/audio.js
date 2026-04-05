/* ═══════════════════════════════════════════════
   THE WEAVER — Audio Engine
   Web Audio API ambient drone.
  Four triangle oscillators forming a dark chord.
   Fades in on game start, fades to silence
   at the quiet ending.
═══════════════════════════════════════════════ */

let ctx       = null;   // AudioContext
let masterGain = null;  // master volume node
const nodes   = [];     // { osc, gain } pairs
let stopTimer = null;
let audioGeneration = 0;

/* Chord frequencies — shifted to a more audible register
   for laptop/mobile speakers while keeping dark ambience.
   A2=110, E3=164.8, G3=196, A3=220 */
const FREQUENCIES = [
  110,   // A2 — root
  164.8, // E3 — perfect fifth
  196,   // G3 — minor seventh
  220,   // A3 — octave
];

const VOLUMES = [
  0.06,  // root is loudest
  0.04,
  0.032,
  0.045,
];

/* ─────────────────────────────────────────────
   START — call after first user gesture
───────────────────────────────────────────── */
export function startDrone() {
  if (ctx) return; // already running

  if (stopTimer) {
    clearTimeout(stopTimer);
    stopTimer = null;
  }

  try {
    audioGeneration += 1;
    ctx = new (window.AudioContext || window.webkitAudioContext)();

    // Some browsers start the audio context suspended until resumed.
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0, ctx.currentTime);
    masterGain.connect(ctx.destination);

    FREQUENCIES.forEach((freq, i) => {
      const osc  = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type              = 'triangle';
      osc.frequency.value   = freq;

      // Very slight detune per oscillator for warmth
      osc.detune.value = (i % 2 === 0 ? 1 : -1) * (i + 1) * 0.8;

      gain.gain.setValueAtTime(VOLUMES[i], ctx.currentTime);

      osc.connect(gain);
      gain.connect(masterGain);
      osc.start();

      nodes.push({ osc, gain });
    });

    // Fade master in over 5 seconds
    masterGain.gain.linearRampToValueAtTime(1, ctx.currentTime + 5);

  } catch (e) {
    // Audio not available — fail silently
    ctx = null;
  }
}

/* ─────────────────────────────────────────────
   FADE OUT — used for the quiet ending
───────────────────────────────────────────── */
export function fadeDroneOut(durationSeconds = 6) {
  if (!ctx || !masterGain) return;

  try {
    if (stopTimer) {
      clearTimeout(stopTimer);
      stopTimer = null;
    }

    const generationAtSchedule = audioGeneration;
    masterGain.gain.cancelScheduledValues(ctx.currentTime);
    masterGain.gain.setValueAtTime(masterGain.gain.value, ctx.currentTime);
    masterGain.gain.linearRampToValueAtTime(0, ctx.currentTime + durationSeconds);

    // Clean up after fade
    stopTimer = setTimeout(() => {
      if (generationAtSchedule === audioGeneration) {
        stopDrone();
      }
    }, (durationSeconds + 1) * 1000);
  } catch (e) {}
}

/* ─────────────────────────────────────────────
   STOP — full cleanup
───────────────────────────────────────────── */
export function stopDrone() {
  if (stopTimer) {
    clearTimeout(stopTimer);
    stopTimer = null;
  }

  audioGeneration += 1;

  nodes.forEach(({ osc }) => {
    try { osc.stop(); } catch (e) {}
  });
  nodes.length = 0;

  try { if (ctx) ctx.close(); } catch (e) {}
  ctx        = null;
  masterGain = null;
}

/* ─────────────────────────────────────────────
   MODULATE — shift drone character with power
   Called periodically as power grows.
   Higher power → slightly lower pitch (descending)
───────────────────────────────────────────── */
export function modulateDrone(power) {
  if (!ctx || nodes.length === 0) return;

  const detuneAmount = -(power / 100) * 12; // max -12 cents at full power

  nodes.forEach(({ osc }, i) => {
    try {
      osc.detune.cancelScheduledValues(ctx.currentTime);
      osc.detune.linearRampToValueAtTime(
        (i % 2 === 0 ? 1 : -1) * (i + 1) * 0.8 + detuneAmount,
        ctx.currentTime + 3
      );
    } catch (e) {}
  });
}
