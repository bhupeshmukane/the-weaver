/* ═══════════════════════════════════════════════
   THE WEAVER — Game State & Engine
   Pure logic. No DOM access here.
   All output goes through an event system
   that renderer.js listens to.
═══════════════════════════════════════════════ */

import { DECISIONS, WORLD_STATES, HERO_CONDITIONS, PHASES, ENDINGS } from './data.js';

/* ─────────────────────────────────────────────
   INITIAL STATE FACTORY
   Returns a fresh game state object.
───────────────────────────────────────────── */
function makeInitialState() {
  return {
    power:      0,     // 0–100
    hope:       100,   // 100–0
    phase:      1,     // 1, 2, 3

    // Hero inner stats (0–100 each)
    heroWill:   95,
    worldVoice: 100,
    heroTrust:  88,

    decisionLog:   [],   // array of decision objects (in order taken)
    usedDecisions: new Set(),
    lockedDecisions: new Set(),
    phasePickCounts: { 1: 0, 2: 0, 3: 0 },

    // Track which NPC tiers are active (0, 1, 2)
    npcTiers: { sera: 0, elder: 0, kai: 0 },

    // Has the game ended?
    ended: false
  };
}

/* ─────────────────────────────────────────────
   STATE — mutable singleton
───────────────────────────────────────────── */
let S = makeInitialState();

/* ─────────────────────────────────────────────
   EVENT BUS
   Simple pub/sub. renderer.js subscribes.
   state.js publishes. Zero DOM coupling.
───────────────────────────────────────────── */
const listeners = {};

export function on(event, fn) {
  if (!listeners[event]) listeners[event] = [];
  listeners[event].push(fn);
}

function emit(event, payload) {
  (listeners[event] || []).forEach(fn => fn(payload));
}

/* ─────────────────────────────────────────────
   READ ACCESSORS — renderer gets state via these
───────────────────────────────────────────── */
export function getState()  { return { ...S }; }
export function getPhase()  { return S.phase; }
export function getPower()  { return S.power; }
export function getHope()   { return S.hope; }
export function isEnded()   { return S.ended; }

export function getAvailableDecisions() {
  return DECISIONS.filter(
    d => d.phase === S.phase && !S.usedDecisions.has(d.id) && !S.lockedDecisions.has(d.id)
  );
}

export function getUsedDecisions() {
  return S.decisionLog;
}

export function getPhaseChoicesRemaining() {
  return Math.max(0, getPhasePickLimit(S.phase) - S.phasePickCounts[S.phase]);
}

function getPhasePickLimit(phase) {
  return phase === 3 ? 3 : 3;
}

function lockRemainingPhaseDecisions({ keepFinal = false } = {}) {
  DECISIONS.forEach(d => {
    const keep = keepFinal && d.isFinal;
    if (d.phase !== S.phase || keep) return;
    if (S.usedDecisions.has(d.id)) return;
    S.lockedDecisions.add(d.id);
  });
}

function selectEnding() {
  const nearMuteWorld = S.worldVoice <= 10;
  const nearZeroTrust = S.heroTrust <= 10;
  const lowHope = S.hope <= 20;

  if (nearMuteWorld && nearZeroTrust) {
    return { key: 'total_erasure', meta: ENDINGS.total_erasure };
  }
  if (lowHope) {
    return { key: 'efficient_tyranny', meta: ENDINGS.efficient_tyranny };
  }
  return { key: 'fractured_salvation', meta: ENDINGS.fractured_salvation };
}

/* ─────────────────────────────────────────────
   WORLD ATMOSPHERE INDEX
   Derived from power level. 0=alive, 3=void.
───────────────────────────────────────────── */
export function getWorldStateIndex() {
  if (S.power < 30) return 0;
  if (S.power < 60) return 1;
  if (S.power < 85) return 2;
  return 3;
}

export function getWorldState() {
  return WORLD_STATES[getWorldStateIndex()];
}

/* ─────────────────────────────────────────────
   HERO CONDITION INDEX
   Derived from power level.
───────────────────────────────────────────── */
export function getHeroConditionIndex() {
  if (S.power < 30) return 0;
  if (S.power < 60) return 1;
  if (S.power < 90) return 2;
  return 3;
}

export function getHeroCondition() {
  return HERO_CONDITIONS[getHeroConditionIndex()];
}

/* ─────────────────────────────────────────────
   NPC TIER LOGIC
   Tiers advance based on power and specific
   decisions having been made.
───────────────────────────────────────────── */
function recalcNpcTiers() {
  const prev = { ...S.npcTiers };

  // Sera: tier 1 when power > 35, tier 2 when p2_sera used
  S.npcTiers.sera  = S.usedDecisions.has('p2_sera')  ? 2 : S.power > 35 ? 1 : 0;
  // Elder: tier 1 when power > 45, tier 2 when p2_elder used
  S.npcTiers.elder = S.usedDecisions.has('p2_elder') ? 2 : S.power > 45 ? 1 : 0;
  // Kai: tier 1 when power > 55, tier 2 when p3_kai_run used
  S.npcTiers.kai   = S.usedDecisions.has('p3_kai_run') ? 2 : S.power > 55 ? 1 : 0;

  // Emit only if changed
  if (JSON.stringify(prev) !== JSON.stringify(S.npcTiers)) {
    emit('npc-tiers-changed', { tiers: { ...S.npcTiers } });
  }
}

/* ─────────────────────────────────────────────
   SILENCE VEIL OPACITY
   Creeps in from power 40 onward.
───────────────────────────────────────────── */
export function getSilenceOpacity() {
  return Math.max(0, (S.power - 40) / 60) * 0.68;
}

/* ─────────────────────────────────────────────
   STAT BAR COLOUR
   Green → amber → red as hope falls
───────────────────────────────────────────── */
export function getStatColour() {
  if (S.hope > 60) return '#3a6644';
  if (S.hope > 30) return '#7a5c18';
  return '#6b1a1a';
}

/* ─────────────────────────────────────────────
   MAKE A DECISION
   Core action. Validates, applies, emits.
───────────────────────────────────────────── */
export function makeDecision(decisionId) {
  if (S.ended) return;
  if (S.usedDecisions.has(decisionId)) return;

  const decision = DECISIONS.find(d => d.id === decisionId);
  if (!decision) return;
  if (decision.phase !== S.phase) return;
  if (decision.isFinal && S.phase === 3 && S.phasePickCounts[3] < 2) {
    emit('toast-show', { text: 'The final thread is unstable. Shape at least two major threads first.' });
    return;
  }

  // Apply
  S.usedDecisions.add(decisionId);
  S.decisionLog.push(decision);
  if (!decision.isFinal) {
    S.phasePickCounts[S.phase] += 1;
  }

  S.power      = Math.min(100, S.power + decision.pp);
  S.hope       = Math.max(0,   S.hope  - decision.hc);
  S.heroWill   = Math.max(0, Math.min(100, S.heroWill   + (decision.delta.will  || 0)));
  S.worldVoice = Math.max(0, Math.min(100, S.worldVoice + (decision.delta.voice || 0)));
  S.heroTrust  = Math.max(0, Math.min(100, S.heroTrust  + (decision.delta.trust || 0)));

  recalcNpcTiers();

  // Emit UI updates
  emit('decision-made', { decision, state: getState() });
  emit('stats-updated', {
    power:      S.power,
    hope:       S.hope,
    heroWill:   S.heroWill,
    worldVoice: S.worldVoice,
    heroTrust:  S.heroTrust,
    colour:     getStatColour()
  });
  emit('world-changed', {
    worldState:    getWorldState(),
    worldIdx:      getWorldStateIndex(),
    silenceOpacity: getSilenceOpacity(),
    heroCondition: getHeroCondition(),
    heroCondIdx:   getHeroConditionIndex()
  });
  emit('toast-show', { text: decision.logic });
  emit('log-add', { title: decision.title });

  // Check ending
  if (decision.isFinal) {
    const ending = selectEnding();
    S.ended = true;
    emit('game-ending', {
      log: [...S.decisionLog],
      endingKey: ending.key,
      ending: ending.meta,
      finalStats: {
        power: S.power,
        hope: S.hope,
        heroWill: S.heroWill,
        worldVoice: S.worldVoice,
        heroTrust: S.heroTrust
      }
    });
    return;
  }

  // Check phase advancement
  const remaining = getAvailableDecisions();
  const phaseLimitReached = S.phasePickCounts[S.phase] >= getPhasePickLimit(S.phase);

  if (phaseLimitReached && S.phase < 3) {
    lockRemainingPhaseDecisions();
    emit('toast-show', { text: 'Thread limit reached. Unchosen paths collapse into silence.' });
    setTimeout(() => advancePhase(), 1400);
    return;
  }

  if (phaseLimitReached && S.phase === 3) {
    lockRemainingPhaseDecisions({ keepFinal: true });
    emit('toast-show', { text: 'Only one thread remains: complete the work.' });
    emit('phase-choices-updated', {
      remaining: getPhaseChoicesRemaining(),
      limit: getPhasePickLimit(S.phase)
    });
    return;
  }

  if (remaining.length === 0 && S.phase < 3) {
    setTimeout(() => advancePhase(), 1400);
    return;
  }

  emit('phase-choices-updated', {
    remaining: getPhaseChoicesRemaining(),
    limit: getPhasePickLimit(S.phase)
  });
}

/* ─────────────────────────────────────────────
   ADVANCE PHASE
───────────────────────────────────────────── */
function advancePhase() {
  if (S.phase >= 3) return;
  S.phase += 1;

  emit('phase-changed', {
    phase:    S.phase,
    phaseMeta: PHASES[S.phase]
  });
  emit('phase-choices-updated', {
    remaining: getPhaseChoicesRemaining(),
    limit: getPhasePickLimit(S.phase)
  });
  emit('toast-show', { text: 'The threads shift. A deeper power stirs within the loom.' });
}

/* ─────────────────────────────────────────────
   RESET
───────────────────────────────────────────── */
export function resetGame() {
  S = makeInitialState();
  emit('game-reset', {});
  emit('phase-choices-updated', {
    remaining: getPhaseChoicesRemaining(),
    limit: getPhasePickLimit(S.phase)
  });
}
