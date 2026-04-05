/* ═══════════════════════════════════════════════
   THE WEAVER — Renderer
   All DOM access lives here.
   Subscribes to state events, updates visuals.
   Zero game logic — pure presentation.
═══════════════════════════════════════════════ */

import {
  on,
  getAvailableDecisions,
  makeDecision,
  getPhaseChoicesRemaining
} from './state.js';

import {
  NPC_DIALOGUE,
  NARRATIVES,
  PHASES
} from './data.js';

/* ─────────────────────────────────────────────
   ELEMENT CACHE — query once, reuse everywhere
───────────────────────────────────────────── */
const $ = id => document.getElementById(id);
const EL = {};

export function cacheElements() {
  EL.titleScreen    = $('title-screen');
  EL.gameScreen     = $('game-screen');
  EL.endingScreen   = $('ending-screen');

  EL.topbarPhase    = $('topbar-phase');
  EL.powerBar       = $('power-bar');
  EL.powerVal       = $('power-val');
  EL.hopeBar        = $('hope-bar');
  EL.hopeVal        = $('hope-val');

  EL.worldPanel     = $('world-panel');
  EL.sceneSky       = $('scene-sky');
  EL.sceneGround    = $('scene-ground');
  EL.sceneHero      = $('scene-hero');
  EL.sceneCaption   = $('scene-caption');

  EL.phaseBadge     = $('phase-badge');
  EL.choiceBudget   = $('choice-budget');
  EL.narrativeBox   = $('narrative-box');
  EL.decisionsArea  = $('decisions-area');

  EL.heroIcon       = $('hero-icon');
  EL.heroCondition  = $('hero-condition');
  EL.statWillFill   = $('stat-will-fill');
  EL.statWillVal    = $('stat-will-val');
  EL.statVoiceFill  = $('stat-voice-fill');
  EL.statVoiceVal   = $('stat-voice-val');
  EL.statTrustFill  = $('stat-trust-fill');
  EL.statTrustVal   = $('stat-trust-val');
  EL.statHopeFill   = $('stat-hope-fill');
  EL.statHopeVal    = $('stat-hope-val');

  EL.logArea        = $('log-area');
  EL.silenceVeil    = $('silence-veil');
  EL.toast          = $('toast');

  // NPC elements
  EL.npc = {
    sera:  { card: $('npc-sera'),  text: $('npc-sera-text'),  status: $('npc-sera-status')  },
    elder: { card: $('npc-elder'), text: $('npc-elder-text'), status: $('npc-elder-status') },
    kai:   { card: $('npc-kai'),   text: $('npc-kai-text'),   status: $('npc-kai-status')   }
  };

  // Ending elements
  EL.endingTitle    = $('ending-title');
  EL.endingQuote    = $('ending-quote');
  EL.endingOutcome  = $('ending-outcome');
  EL.endHeroFigure  = $('end-hero-figure');
  EL.mirrorList     = $('mirror-list');
}

/* ─────────────────────────────────────────────
   SUBSCRIBE TO ALL STATE EVENTS
───────────────────────────────────────────── */
export function bindStateEvents() {
  on('decision-made',    onDecisionMade);
  on('stats-updated',    onStatsUpdated);
  on('world-changed',    onWorldChanged);
  on('npc-tiers-changed', onNpcTiersChanged);
  on('toast-show',       onToastShow);
  on('log-add',          onLogAdd);
  on('phase-changed',    onPhaseChanged);
  on('phase-choices-updated', onPhaseChoicesUpdated);
  on('game-ending',      onGameEnding);
  on('game-reset',       onGameReset);
}

/* ─────────────────────────────────────────────
   DECISION RENDERING
───────────────────────────────────────────── */
export function renderDecisions() {
  const available = getAvailableDecisions();

  EL.decisionsArea.innerHTML = '';

  if (EL.choiceBudget) {
    const remaining = getPhaseChoicesRemaining();
    EL.choiceBudget.textContent = `Choices left this phase: ${remaining}`;
  }

  if (available.length === 0) {
    // Phase transition message
    const msg = document.createElement('div');
    msg.className = 'phase-transition-msg';
    msg.textContent = 'The current phase is complete. The loom draws in a deeper thread...';
    EL.decisionsArea.appendChild(msg);
    return;
  }

  available.forEach((d, i) => {
    const card = buildDecisionCard(d);
    card.style.animationDelay = (i * 0.08) + 's';
    card.style.animation = 'fadeSlideUp 0.5s ease both';
    EL.decisionsArea.appendChild(card);
  });
}

function buildDecisionCard(d) {
  const card = document.createElement('div');
  card.className = 'dc';
  card.id = 'dc-' + d.id;

  card.innerHTML = `
    <div class="dc-header">
      <div class="dc-title">${d.title}</div>
      <div class="dc-cost">+${d.pp} power</div>
    </div>
    <div class="dc-desc">${d.desc}</div>
    <div class="dc-logic">${d.logic}</div>
    <div class="dc-effects">
      <span>⬡ power +${d.pp}</span>
      <span>◈ hope −${d.hc}</span>
    </div>
  `;

  card.addEventListener('click', () => {
    if (card.classList.contains('used')) return;
    makeDecision(d.id);
  });

  return card;
}

function onDecisionMade({ decision }) {
  const card = $('dc-' + decision.id);
  if (card) card.classList.add('used');
}

/* ─────────────────────────────────────────────
   STATS — bars and values
───────────────────────────────────────────── */
function onStatsUpdated({ power, hope, heroWill, worldVoice, heroTrust, colour }) {
  // Topbar bars
  EL.powerBar.style.width   = power + '%';
  EL.powerVal.textContent   = power;
  EL.hopeBar.style.width    = hope + '%';
  EL.hopeVal.textContent    = hope;
  EL.hopeBar.style.background = colour;

  // Stat bars in pulse panel
  setStatBar(EL.statWillFill,  EL.statWillVal,  heroWill,   colour);
  setStatBar(EL.statVoiceFill, EL.statVoiceVal, worldVoice, colour);
  setStatBar(EL.statTrustFill, EL.statTrustVal, heroTrust,  colour);
  setStatBar(EL.statHopeFill,  EL.statHopeVal,  hope,       colour);
}

function setStatBar(fillEl, valEl, value, colour) {
  const v = Math.max(0, Math.round(value));
  fillEl.style.width      = v + '%';
  fillEl.style.background = colour;
  valEl.textContent       = v;
}

/* ─────────────────────────────────────────────
   WORLD ATMOSPHERE
───────────────────────────────────────────── */
function onWorldChanged({ worldState, silenceOpacity, heroCondition }) {
  EL.sceneSky.style.background    = worldState.sky;
  EL.sceneGround.style.background = worldState.ground;
  EL.worldPanel.style.filter      = worldState.panelFilter;
  EL.sceneHero.style.filter       = worldState.heroFilter;
  EL.sceneHero.style.opacity      = worldState.heroOpacity;
  EL.sceneCaption.textContent     = worldState.caption;

  // Silence veil
  EL.silenceVeil.style.background = `rgba(0,0,0,${silenceOpacity.toFixed(3)})`;

  // Hero condition text
  EL.heroCondition.textContent = heroCondition;
}

/* ─────────────────────────────────────────────
   NPC TIERS
───────────────────────────────────────────── */
function onNpcTiersChanged({ tiers }) {
  Object.entries(tiers).forEach(([npcKey, tier]) => {
    updateNpc(npcKey, tier);
  });
}

function updateNpc(key, tier) {
  const data  = NPC_DIALOGUE[key];
  const els   = EL.npc[key];
  const state = data.tiers[tier];

  els.text.textContent   = state.text;
  els.status.textContent = state.status;

  if (tier === 2) {
    els.card.style.opacity = '0.13';
    els.text.style.color   = 'var(--c-bone-ghost)';
  } else if (tier === 1) {
    els.card.style.opacity = '0.7';
    els.text.style.color   = 'var(--c-bone-dim)';
  } else {
    els.card.style.opacity = '1';
    els.text.style.color   = '';
  }
}

/* ─────────────────────────────────────────────
   TOAST
───────────────────────────────────────────── */
let toastTimer = null;

function onToastShow({ text }) {
  EL.toast.textContent = text;
  EL.toast.classList.add('visible');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    EL.toast.classList.remove('visible');
  }, 5000);
}

/* ─────────────────────────────────────────────
   DECISION LOG
───────────────────────────────────────────── */
const LOG_MAX = 8;

function onLogAdd({ title }) {
  // Remove the placeholder if present
  const placeholder = EL.logArea.querySelector('.log-placeholder');
  if (placeholder) placeholder.remove();

  const entry = document.createElement('div');
  entry.className = 'log-entry fresh';
  entry.textContent = title;
  EL.logArea.insertBefore(entry, EL.logArea.firstChild);

  // Fade "fresh" class after a moment
  setTimeout(() => entry.classList.remove('fresh'), 3500);

  // Trim old entries
  while (EL.logArea.children.length > LOG_MAX) {
    EL.logArea.removeChild(EL.logArea.lastChild);
  }
}

/* ─────────────────────────────────────────────
   PHASE CHANGE
───────────────────────────────────────────── */
function onPhaseChanged({ phase, phaseMeta }) {
  EL.phaseBadge.textContent  = phaseMeta.badge;
  EL.topbarPhase.textContent = phaseMeta.label;
  EL.narrativeBox.textContent = NARRATIVES[phase - 1];

  // Re-render decisions for new phase
  renderDecisions();
}

function onPhaseChoicesUpdated({ remaining }) {
  if (EL.choiceBudget) {
    EL.choiceBudget.textContent = `Choices left this phase: ${remaining}`;
  }
}

/* ─────────────────────────────────────────────
   ENDING SCREEN
───────────────────────────────────────────── */
function onGameEnding({ log, ending, finalStats }) {
  // Show ending after a short pause for atmosphere
  setTimeout(() => {
    if (ending && EL.endingTitle && EL.endingQuote && EL.endingOutcome) {
      EL.endingTitle.textContent = ending.title;
      EL.endingQuote.innerHTML = `${ending.quote[0]}<br>${ending.quote[1]}<br>${ending.quote[2]}`;
      EL.endingOutcome.textContent = `${ending.subtitle} · Hope ${finalStats.hope} · Voice ${finalStats.worldVoice} · Trust ${finalStats.heroTrust}`;
    }
    EL.endingScreen.classList.add('active');
    buildMirrorList(log);
  }, 2000);
}

function buildMirrorList(log) {
  EL.mirrorList.innerHTML = '';
  log.forEach((decision, i) => {
    const entry = document.createElement('div');
    entry.className = 'mirror-entry';
    entry.style.animationDelay = (i * 0.38) + 's';
    entry.innerHTML = `
      <div class="mirror-entry-title">${decision.title}</div>
      <div class="mirror-entry-truth">${decision.mirror}</div>
    `;
    EL.mirrorList.appendChild(entry);
  });
}

/* ─────────────────────────────────────────────
   GAME RESET
───────────────────────────────────────────── */
function onGameReset() {
  // Hide ending
  EL.endingScreen.classList.remove('active');

  // Reset NPC opacities and texts
  Object.keys(EL.npc).forEach(key => {
    const data = NPC_DIALOGUE[key];
    const els  = EL.npc[key];
    els.card.style.opacity = '1';
    els.text.style.color   = '';
    els.text.textContent   = data.tiers[0].text;
    els.status.textContent = data.tiers[0].status;
  });

  // Reset bars
  EL.powerBar.style.width = '0%';
  EL.powerVal.textContent = '0';
  EL.hopeBar.style.width  = '100%';
  EL.hopeVal.textContent  = '100';
  EL.hopeBar.style.background = 'var(--c-green-dark)';

  // Reset stats
  const initColour = 'var(--c-green-dark)';
  setStatBar(EL.statWillFill,  EL.statWillVal,  95,  initColour);
  setStatBar(EL.statVoiceFill, EL.statVoiceVal, 100, initColour);
  setStatBar(EL.statTrustFill, EL.statTrustVal, 88,  initColour);
  setStatBar(EL.statHopeFill,  EL.statHopeVal,  100, initColour);

  // Reset world
  EL.silenceVeil.style.background = 'rgba(0,0,0,0)';
  EL.worldPanel.style.filter      = 'none';
  EL.sceneHero.style.filter       = 'none';
  EL.sceneHero.style.opacity      = '1';
  EL.sceneCaption.textContent     = 'Aldric the Undaunted';
  EL.heroCondition.textContent    = 'Walks with his head high. Greets townsfolk by name. Sleeps soundly.';

  // Reset phase labels
  EL.phaseBadge.textContent  = PHASES[1].badge;
  EL.topbarPhase.textContent = PHASES[1].label;
  if (EL.choiceBudget) EL.choiceBudget.textContent = 'Choices left this phase: 3';
  EL.narrativeBox.textContent = NARRATIVES[0];

  // Reset log
  EL.logArea.innerHTML = '<div class="log-entry log-placeholder" style="color:var(--c-bone-ghost);font-style:italic">— The loom awaits your hand —</div>';

  // Re-render decisions
  renderDecisions();
}

/* ─────────────────────────────────────────────
   SCREEN TRANSITIONS
───────────────────────────────────────────── */
export function showTitle() {
  EL.titleScreen.style.display = 'flex';
  EL.gameScreen.classList.remove('active');
  EL.endingScreen.classList.remove('active');
}

export function showGame() {
  EL.titleScreen.classList.add('fading');
  setTimeout(() => {
    EL.titleScreen.style.display = 'none';
    EL.gameScreen.classList.add('active');
  }, 1900);
}

export function restartToGame() {
  EL.endingScreen.classList.remove('active');
}
