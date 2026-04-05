/* ═══════════════════════════════════════════════
   THE WEAVER — Game Data
   All static content: decisions, NPC dialogue,
   world atmosphere states, narrative texts.
   No logic here — pure data.
═══════════════════════════════════════════════ */

/* ─────────────────────────────────────────────
   15 DECISIONS — 5 per phase
   Each has: id, phase, title, desc, logic,
   powerGain (pp), hopeCost (hc),
   delta: { will, voice, trust },
   mirror (shown at end WITHOUT justification),
   isFinal (triggers ending)
───────────────────────────────────────────── */
export const DECISIONS = [

  /* ══ PHASE 1: THE ARCHITECT ══
     World is alive. Justifications feel wise.
     Player feels like a benevolent force. */

  {
    id: 'p1_storm',
    phase: 1,
    title: 'Send the Mountain Storm',
    desc: 'A sudden blizzard seals the mountain pass. The hero must take the longer, harder road — through the cursed valley where three expeditions have already been lost.',
    logic: 'The easy path breeds complacency. He requires adversity to unlock the strength sleeping within him. The valley will test what the mountain pass could not.',
    pp: 8,
    hc: 7,
    delta: { will: -3, voice: -2, trust: -1 },
    mirror: 'You blocked the safe road and sent him into danger. You told yourself it was for his growth.'
  },

  {
    id: 'p1_doubt',
    phase: 1,
    title: 'Whisper the Doubt',
    desc: "Plant a quiet uncertainty in the hero's mind — a dream where the prophecy's words rearrange themselves. He wakes unsure if he was chosen, or merely convenient.",
    logic: 'A hero who questions his destiny fights with awareness, not blind faith. Doubt is a precision instrument. The unexamined hero is a blunt weapon.',
    pp: 7,
    hc: 5,
    delta: { will: -5, voice: -1, trust: -3 },
    mirror: "You poisoned his certainty. You went into his dreams and left something that doesn't belong there."
  },

  {
    id: 'p1_ally',
    phase: 1,
    title: 'Wound His First Ally',
    desc: 'Arrange for Sera the Healer to be injured in a minor skirmish — not enough to be permanent, but enough to slow her. The hero must continue alone for a time.',
    logic: 'Dependence is a liability. He must learn to act without a support structure before the true trials begin. This is mercy disguised as misfortune.',
    pp: 10,
    hc: 8,
    delta: { will: -2, voice: -5, trust: -7 },
    mirror: 'You hurt the person closest to him so that he would stop relying on her.'
  },

  {
    id: 'p1_village',
    phase: 1,
    title: 'Let the Village Burn',
    desc: 'A settlement at the southern edge falls to raiders. You could divert them. You have the power. You choose to watch. The hero will find the ashes in three days.',
    logic: 'He needed to see the cost of hesitation. The grief from this moment will become the fire that drives him when all other fuel is spent. The loss is an investment.',
    pp: 12,
    hc: 11,
    delta: { will: 3, voice: -9, trust: -5 },
    mirror: 'You allowed people to die. You stood at the edge of your power and chose not to use it.'
  },

  {
    id: 'p1_prophecy',
    phase: 1,
    title: 'Rewrite the Prophecy',
    desc: "The ancient text foretold a companion who would stand beside the hero at the final hour. You alter a single word in a manuscript no one living has fully read. Now it reads: alone.",
    logic: 'Prophecies are tools. A hero who believes he must stand alone will never hesitate to sacrifice others for the greater purpose. You are optimising his decision architecture.',
    pp: 9,
    hc: 7,
    delta: { will: -1, voice: -3, trust: -9 },
    mirror: 'You falsified what was written so the hero would believe his isolation was destiny, not design.'
  },

  /* ══ PHASE 2: THE PUPPETEER ══
     World grows quieter. Justifications colder.
     Player starts to notice what's disappearing. */

  {
    id: 'p2_sera',
    phase: 2,
    title: 'Remove Sera Entirely',
    desc: "The healer's wounds, which were healing, take an unexpected turn. Not permanently — but enough that she must return home. The hero watches her wagon leave. He says nothing. He keeps walking.",
    logic: 'Her presence had become an emotional anchor distracting from mission-critical focus. The attachment was creating decision latency. Efficiency required this separation.',
    pp: 14,
    hc: 13,
    delta: { will: -9, voice: -11, trust: -14 },
    mirror: 'You removed the one person who still looked at him like he was a human being, and called it efficiency.'
  },

  {
    id: 'p2_elder',
    phase: 2,
    title: 'Silence the Elder',
    desc: "Elder Voss has begun asking questions about the nature of the hero's trials — too many, too precisely worded. You arrange for his voice to falter. A minor ailment. He speaks less. Then in whispers. Then not at all.",
    logic: 'Dissent, however well-intentioned, introduces systemic uncertainty. A question publicly raised is a doubt publicly planted. A silenced voice is a stable system.',
    pp: 13,
    hc: 12,
    delta: { will: -4, voice: -20, trust: -8 },
    mirror: 'You silenced the wisest person in the world because he was asking the right questions.'
  },

  {
    id: 'p2_memories',
    phase: 2,
    title: 'Dim His Childhood Memories',
    desc: "The hero still carries warmth — images of his mother's face, the smell of bread from the bakery, the sound of the river in summer. Gently, you draw a grey veil. He reaches for them and finds only shapes.",
    logic: 'Sentimentality is a wound that reopens at the worst possible moments. He will perform more effectively without the interference of tenderness. This is precision, not cruelty.',
    pp: 16,
    hc: 15,
    delta: { will: -12, voice: -6, trust: -16 },
    mirror: "You reached into his past and dimmed the things that made him kind."
  },

  {
    id: 'p2_choice',
    phase: 2,
    title: 'Collapse a Timeline',
    desc: "He stood at a crossroads — a chance, however slim, to turn back. To find a different life. You close that path permanently. It ceases to exist as a possibility. He continues forward and never knows he had a choice.",
    logic: 'Choice paralysis is the most dangerous enemy of optimal outcomes. Constraining the variable space is not a violation of autonomy — it is the architecture of clarity.',
    pp: 15,
    hc: 14,
    delta: { will: -7, voice: -7, trust: -22 },
    mirror: 'You took away his ability to choose differently. You did not tell him you had done this.'
  },

  {
    id: 'p2_kai',
    phase: 2,
    title: "Let Kai Stop Waving",
    desc: "The child who once ran to the road when the hero passed has gone quiet. He watches from doorways now. You made no active choice here. You simply... stopped preventing the natural consequence of what you have already done.",
    logic: 'Adoration creates obligation. Obligation creates hesitation at critical moments. The removal of an audience removes the performance. The hero must not feel observed by love.',
    pp: 11,
    hc: 10,
    delta: { will: -13, voice: -15, trust: -11 },
    mirror: "A child stopped being joyful because of what you had made the hero into. You noticed. You moved on."
  },

  /* ══ PHASE 3: THE VOID ══
     World is nearly silent. Justifications come
     automatically. The player barely thinks. */

  {
    id: 'p3_will',
    phase: 3,
    title: 'Replace His Will With Purpose',
    desc: "His will is no longer his own. It is a precisely calibrated instrument pointing at the mission. He does not choose to fight — he simply moves in the direction of the outcome. He wins. He does not feel it.",
    logic: 'Individual will introduces variance. A will fully aligned with the optimal outcome is not diminished — it is elevated to its highest function. This is not loss. This is completion.',
    pp: 18,
    hc: 22,
    delta: { will: -35, voice: -9, trust: -22 },
    mirror: 'You replaced his personhood with a function. You told yourself this was not a loss.'
  },

  {
    id: 'p3_name',
    phase: 3,
    title: 'He Forgets His Own Name',
    desc: "Not dramatically. Not in a moment of crisis. Quietly, between one day and the next, the word stops connecting to anything. He still answers to 'hero.' He does not remember who first called him that, or why, or whether he chose it.",
    logic: 'Names are the architecture of identity. Identity generates attachment. Attachment generates deviation from optimal paths. The system required this variable to be zeroed.',
    pp: 16,
    hc: 19,
    delta: { will: -22, voice: -17, trust: -28 },
    mirror: 'You took his name. Not by force. Just by making it mean nothing until it was gone.'
  },

  {
    id: 'p3_throne',
    phase: 3,
    title: 'Empty the Throne Room',
    desc: "The victory celebration was planned — banners sewn, names being inscribed, the square filling with people who remembered what it felt like to hope. You arrange for each of them to be elsewhere. The room will be perfect. Pristine. Silent. Ready.",
    logic: 'Celebration is for those who required convincing. He requires no external validation. A quiet victory is a pure victory. The absence of witness does not diminish the outcome.',
    pp: 14,
    hc: 17,
    delta: { will: -16, voice: -28, trust: -32 },
    mirror: 'You made sure no one would be there when he won. No one will ever know what the victory cost him.'
  },

  {
    id: 'p3_kai_run',
    phase: 3,
    title: 'The Child Runs',
    desc: "Kai sees the hero coming down the road. There is one moment — you see it clearly — where something crosses the boy's face that might be recognition. Then he runs. Not toward him. Away. In fear. The hero does not slow down.",
    logic: 'The behavioural response of one minor subject is not a meaningful data point within the scope of this operation. The mission parameters remain unchanged. Continue.',
    pp: 12,
    hc: 15,
    delta: { will: -11, voice: -32, trust: -38 },
    mirror: 'A child who once loved the hero ran from him in fear. You witnessed this and kept moving.'
  },

  {
    id: 'p3_final',
    phase: 3,
    title: 'Complete the Work',
    desc: "The last thread. The final arrangement. He will stand in the throne room, victorious and alone, and the world he saved will be quiet around him — because you taught it to be. Everything went according to design. Everything you told yourself was necessary. This is the work, completed.",
    logic: 'The work is complete. The outcome was achieved. All metrics were met or exceeded. The system performed exactly as designed. There is nothing more to justify.',
    pp: 20,
    hc: 20,
    delta: { will: 0, voice: 0, trust: 0 },
    mirror: 'You finished. You stood back and looked at what you had built. You did not feel pride. You did not feel anything at all. That was the last thing you took — and you took it from yourself.',
    isFinal: true
  }
];

/* ─────────────────────────────────────────────
   NPC DIALOGUE — 3 tiers per character
   tier 0: phase 1 (full, hopeful)
   tier 1: phase 2 (cautious, uncertain)
   tier 2: phase 3 (silent, gone, afraid)
───────────────────────────────────────────── */
export const NPC_DIALOGUE = {

  sera: {
    avatar: '👩',
    name: 'SERA — The Healer',
    tiers: [
      { text: '"Aldric is the bravest soul I have known. With him beside me, I believe we cannot fail."',
        status: 'Confident · At the hero\'s side' },
      { text: '"He seems... different lately. I cannot name it. I stay because I promised. But something watches him."',
        status: 'Uncertain · Keeping her distance' },
      { text: '...',
        status: 'Gone · Sent home' }
    ]
  },

  elder: {
    avatar: '🧙',
    name: 'ELDER VOSS — The Sage',
    tiers: [
      { text: '"The signs are unmistakable. The hero has come at last. For the first time in years, I believe we have hope."',
        status: 'Hopeful · Speaking openly' },
      { text: '"Something accompanies the hero that does not appear in the prophecy. Something patient. I am... trying to find the words."',
        status: 'Afraid · Speaking in whispers' },
      { text: '...',
        status: '— No longer speaks —' }
    ]
  },

  kai: {
    avatar: '👦',
    name: 'KAI — The Child',
    tiers: [
      { text: '"I want to be just like Aldric when I grow up! He waves at me every morning when he passes."',
        status: 'Joyful · Waving from the roadside' },
      { text: '"The hero does not wave anymore. His eyes look at something that is not here. I still watch though."',
        status: 'Confused · Watching from a doorway' },
      { text: '— Hides when the hero passes —',
        status: 'Afraid · Watching from shadows' }
    ]
  }
};

/* ─────────────────────────────────────────────
   HERO CONDITIONS — shift with power level
───────────────────────────────────────────── */
export const HERO_CONDITIONS = [
  'Walks with his head high. Greets townsfolk by name. Sleeps soundly.',
  'Still fights with conviction — but pauses before speaking now. Studies faces, as if looking for something he has lost.',
  'Moves like a mechanism. Wins every engagement. Celebrates nothing. Speaks only when there is tactical need.',
  'Stands in empty rooms. Victorious. Unreachable. The word for what he has become does not exist yet.'
];

/* ─────────────────────────────────────────────
   WORLD ATMOSPHERE STATES — 4 stages
───────────────────────────────────────────── */
export const WORLD_STATES = [
  {
    sky: 'linear-gradient(180deg, #1a3a5c 0%, #2d5f4e 100%)',
    ground: 'linear-gradient(180deg, #3a5c3a 0%, #2a4428 100%)',
    panelFilter: 'none',
    heroFilter: 'none',
    heroOpacity: '1',
    caption: 'Aldric the Undaunted',
    silhouetteOpacity: '0.25',
    silhouetteColor: '#0a1a1a'
  },
  {
    sky: 'linear-gradient(180deg, #122840 0%, #1c3a2e 100%)',
    ground: 'linear-gradient(180deg, #283a28 0%, #182818 100%)',
    panelFilter: 'saturate(0.65) brightness(0.82)',
    heroFilter: 'grayscale(0.35)',
    heroOpacity: '0.9',
    caption: 'Aldric... the hero',
    silhouetteOpacity: '0.15',
    silhouetteColor: '#060e0e'
  },
  {
    sky: 'linear-gradient(180deg, #090e14 0%, #0c1510 100%)',
    ground: 'linear-gradient(180deg, #141414 0%, #0d0d0d 100%)',
    panelFilter: 'saturate(0.28) brightness(0.55)',
    heroFilter: 'grayscale(0.75) brightness(0.65)',
    heroOpacity: '0.75',
    caption: 'The hero',
    silhouetteOpacity: '0.08',
    silhouetteColor: '#040808'
  },
  {
    sky: 'linear-gradient(180deg, #030304 0%, #040504 100%)',
    ground: 'linear-gradient(180deg, #070707 0%, #050505 100%)',
    panelFilter: 'saturate(0) brightness(0.35)',
    heroFilter: 'grayscale(1) brightness(0.28)',
    heroOpacity: '0.5',
    caption: '—',
    silhouetteOpacity: '0.03',
    silhouetteColor: '#020404'
  }
];

/* ─────────────────────────────────────────────
   PHASE NARRATIVES — shown in loom panel center
───────────────────────────────────────────── */
export const NARRATIVES = [
  // Phase 1
  'The threads lie open before you. A hero rises — young, fierce, full of hope. The world watches him with love. You watch him with something else: the cool clarity of purpose. He is not your enemy. He is your instrument. Every trial you arrange will make him greater. Every comfort you remove will sharpen him. You tell yourself this is wisdom. Perhaps it is.',

  // Phase 2
  'The loom grows warm. Your influence deepens. He still fights — still wins — but the world around him has grown careful. Conversations shorten when he enters a room. Laughter stops a half-second too early. He does not notice. You have made careful that he would not. This is Phase Two: not breaking him, but refining. You tell yourself this is mercy. The word comes less naturally than it used to.',

  // Phase 3
  'The work nears its end. The world has learned silence. Characters look at the hero and find reasons to look away. Children do not wave. The elder speaks to no one. He will win — you designed that perfectly, with no margin for failure. What you did not design — what slipped through a variable you did not account for — is the quality of silence that follows a victory no one is present to witness.'
];

/* ─────────────────────────────────────────────
   PHASE META — labels and names
───────────────────────────────────────────── */
export const PHASES = {
  1: { badge: 'I — ARCHITECT',    label: 'Phase I — The Architect' },
  2: { badge: 'II — PUPPETEER',   label: 'Phase II — The Puppeteer' },
  3: { badge: 'III — THE VOID',   label: 'Phase III — The Void' }
};

/* ─────────────────────────────────────────────
   ENDINGS — selected from final world metrics
───────────────────────────────────────────── */
export const ENDINGS = {
  efficient_tyranny: {
    title: 'The Work Is Complete',
    subtitle: 'Outcome: Efficient Tyranny',
    quote: [
      'You met every objective. The world survived.',
      'Its people now speak in lowered voices and short sentences.',
      'He won. The system won. No one remembers why it mattered.'
    ]
  },
  total_erasure: {
    title: 'Silence, Perfected',
    subtitle: 'Outcome: Total Erasure',
    quote: [
      'The hero stands in an empty throne room.',
      'No banners. No songs. No witnesses.',
      'You optimized until nothing remained except compliance.'
    ]
  },
  fractured_salvation: {
    title: 'A Victory With Cracks',
    subtitle: 'Outcome: Fractured Salvation',
    quote: [
      'He still won, but pieces of the old world endured.',
      'Some voices survived your architecture of control.',
      'They will remember what you justified to get here.'
    ]
  }
};
