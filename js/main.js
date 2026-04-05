/* ═══════════════════════════════════════════════
   THE WEAVER — Entry Point (main.js)
   Bootstraps the app. Wires everything together.
═══════════════════════════════════════════════ */

import { resetGame, on } from './state.js';
import {
  cacheElements,
  bindStateEvents,
  renderDecisions,
  showGame,
  restartToGame
} from './renderer.js';

import {
  startDrone,
  fadeDroneOut,
  stopDrone,
  modulateDrone
} from './audio.js';

import {
  initParticles,
  setParticlePower,
  stopParticles
} from './particles.js';

/* ─────────────────────────────────────────────
   INIT
───────────────────────────────────────────── */
function init() {
  cacheElements();
  bindStateEvents();

  const startBtn   = document.getElementById('title-cta');
  const restartBtn = document.getElementById('restart-btn');

  if (startBtn)   startBtn.addEventListener('click',   handleGameStart);
  if (restartBtn) restartBtn.addEventListener('click',  handleRestart);

  on('game-ending',   handleEnding);
  on('stats-updated', handleStatsUpdate);
  on('phase-changed', handlePhaseChange);
  on('world-changed', handleWorldChange);
}

/* ─────────────────────────────────────────────
   GAME START
───────────────────────────────────────────── */
function handleGameStart() {
  resetGame();
  renderDecisions();
  startDrone();
  initParticles();
  showGame();
}

/* ─────────────────────────────────────────────
   STATS UPDATE SIDE EFFECTS
───────────────────────────────────────────── */
function handleStatsUpdate({ power }) {
  modulateDrone(power);
  setParticlePower(power);

  const bar = document.getElementById('power-bar');
  if (bar) bar.classList.toggle('high', power > 65);
  document.body.classList.toggle('deep-silence', power > 75);
}

/* ─────────────────────────────────────────────
   PHASE CHANGE — flash + CSS class updates
───────────────────────────────────────────── */
function handlePhaseChange({ phase }) {
  const flash = document.createElement('div');
  flash.className = 'phase-flash';
  document.body.appendChild(flash);
  setTimeout(() => { if (flash.parentNode) flash.remove(); }, 1900);

  const phaseClass = 'phase-' + phase;
  ['narrative-box', 'topbar-phase', 'phase-badge'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('phase-2', 'phase-3');
    if (phase > 1) el.classList.add(phaseClass);
  });
}

/* ─────────────────────────────────────────────
   WORLD CHANGE — silhouette colour/opacity
───────────────────────────────────────────── */
function handleWorldChange({ worldState }) {
  const sil = document.querySelector('.scene-silhouette');
  if (sil) sil.style.opacity = worldState.silhouetteOpacity;

  document.querySelectorAll('.sil-tower').forEach(t => {
    t.style.background = worldState.silhouetteColor;
  });
}

/* ─────────────────────────────────────────────
   ENDING
───────────────────────────────────────────── */
function handleEnding() {
  fadeDroneOut(7);
  stopParticles();
}

/* ─────────────────────────────────────────────
   RESTART
───────────────────────────────────────────── */
function handleRestart() {
  stopDrone();
  stopParticles();

  ['narrative-box', 'topbar-phase', 'phase-badge'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('phase-2', 'phase-3');
  });
  document.body.classList.remove('deep-silence');

  const bar = document.getElementById('power-bar');
  if (bar) bar.classList.remove('high');

  resetGame();
  startDrone();
  initParticles();
  restartToGame();
}

/* ─────────────────────────────────────────────
   BOOT
───────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', init);
