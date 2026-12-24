import { VocabSet, VocabWord } from './types';
import { ACT_WORDS } from './act-words';
import { SAT_WORDS } from './sat-words';
import { SAT_CSV_WORDS } from './sat-csv-words';
import { ACT_CSV_WORDS } from './act-csv-words';

function mergeUniqueWords(base: VocabWord[], extra: VocabWord[]): VocabWord[] {
  const byWord = new Map<string, VocabWord>();
  const result: VocabWord[] = [];

  for (const w of base) {
    const key = w.word.trim().toLowerCase();
    if (!byWord.has(key)) {
      const copy: VocabWord = { ...w, synonyms: [...w.synonyms] };
      byWord.set(key, copy);
      result.push(copy);
    }
  }

  for (const w of extra) {
    const key = w.word.trim().toLowerCase();
    const existing = byWord.get(key);
    if (existing) {
      const existingSyns = new Set(existing.synonyms.map((s) => s.toLowerCase()));
      for (const s of w.synonyms) {
        if (!existingSyns.has(s.toLowerCase()) && s.toLowerCase() !== key) {
          existing.synonyms.push(s);
          existingSyns.add(s.toLowerCase());
        }
      }
      if (!existing.definition && w.definition) {
        existing.definition = w.definition;
      }
    } else {
      const copy: VocabWord = { ...w, synonyms: [...w.synonyms] };
      byWord.set(key, copy);
      result.push(copy);
    }
  }

  return result;
}

export const PREMADE_SETS: VocabSet[] = [
  {
    id: 'sat-high-yield',
    title: 'SAT High-Frequency Words',
    subtitle: 'SAT Reading & Writing (Expanded Set)',
    category: 'sat',
    categoryLabel: 'SAT',
    description: 'Expanded college entrance vocabulary list with authentic definitions, contextual examples, and test-grade synonyms.',
    badgeColor: 'red',
    words: mergeUniqueWords(SAT_WORDS, SAT_CSV_WORDS)
  },
  {
    id: 'act-essential',
    title: 'ACT Essential Vocabulary',
    subtitle: 'ACT English & Reading Synonyms (Expanded Set)',
    category: 'act',
    categoryLabel: 'ACT',
    description: 'Expanded academic readiness vocabulary list with authentic definitions, contextual examples, and synonyms.',
    badgeColor: 'emerald',
    words: mergeUniqueWords(ACT_WORDS, ACT_CSV_WORDS)
  }
];

export const AVATAR_CATALOG = [
  // --- COMMON (Tier 1: 0 - 220 Gems) ---
  {
    id: 'default-student',
    name: 'Young Scholar',
    emoji: '🎓',
    price: 0,
    description: 'Starting avatar for all dedicated vocabulary learners.',
    rarity: 'common' as const,
  },
  {
    id: 'cyber-owl',
    name: 'Wisdom Owl',
    emoji: '🦉',
    price: 150,
    description: 'Ancient night-vision wisdom for discerning subtle synonyms.',
    rarity: 'common' as const,
  },
  {
    id: 'eager-pup',
    name: 'Curious Hound',
    emoji: '🐶',
    price: 100,
    description: 'Enthusiastic and relentless in sniffing out elusive vocabulary roots.',
    rarity: 'common' as const,
  },
  {
    id: 'smart-otter',
    name: 'Clever Otter',
    emoji: '🦦',
    price: 120,
    description: 'Playful problem solver who easily cracks tricky antonym puzzles.',
    rarity: 'common' as const,
  },
  {
    id: 'bookish-koala',
    name: 'Pondering Koala',
    emoji: '🐨',
    price: 140,
    description: 'Calm, meditative scholar who reads through hefty glossaries.',
    rarity: 'common' as const,
  },
  {
    id: 'gentle-panda',
    name: 'Scholarly Panda',
    emoji: '🐼',
    price: 160,
    description: 'Balanced intellect and steady patience for long study sessions.',
    rarity: 'common' as const,
  },
  {
    id: 'wise-tortoise',
    name: 'Ancient Tortoise',
    emoji: '🐢',
    price: 180,
    description: 'Slow and steady pace that conquers the most rigorous test prep.',
    rarity: 'common' as const,
  },
  {
    id: 'erudite-feline',
    name: 'Erudite Feline',
    emoji: '🐱',
    price: 200,
    description: 'Nimble mind with razor-sharp perception for multiple-choice traps.',
    rarity: 'common' as const,
  },
  {
    id: 'busy-bee',
    name: 'Lexicon Bee',
    emoji: '🐝',
    price: 220,
    description: 'Buzzing with tireless energy to cross-pollinate meanings and definitions.',
    rarity: 'common' as const,
  },

  // --- RARE (Tier 2: 250 - 540 Gems) ---
  {
    id: 'speed-falcon',
    name: 'Aero Falcon',
    emoji: '🦅',
    price: 250,
    description: 'Lightning-fast reflexes for timed blitz challenges.',
    rarity: 'rare' as const,
  },
  {
    id: 'arctic-wolf',
    name: 'Timber Wolf',
    emoji: '🐺',
    price: 300,
    description: 'Fierce loyalty to daily study streaks in any winter storm.',
    rarity: 'rare' as const,
  },
  {
    id: 'prismatic-chameleon',
    name: 'Prismatic Chameleon',
    emoji: '🦎',
    price: 340,
    description: 'Seamlessly adapts to any context clue and part of speech.',
    rarity: 'rare' as const,
  },
  {
    id: 'deep-sea-octopus',
    name: 'Cephalopod Savant',
    emoji: '🐙',
    price: 380,
    description: 'Eight tentacles multitasking through 4-syllable SAT prefixes.',
    rarity: 'rare' as const,
  },
  {
    id: 'neon-fox',
    name: 'Cunning Fox',
    emoji: '🦊',
    price: 400,
    description: 'Sharp wits and crafty memory for decoding obscure meanings.',
    rarity: 'rare' as const,
  },
  {
    id: 'swift-cheetah',
    name: 'Velocity Cheetah',
    emoji: '🐆',
    price: 420,
    description: 'Blazing velocity for dominating the 60-second synonym blitz.',
    rarity: 'rare' as const,
  },
  {
    id: 'regal-monarch',
    name: 'Regal Lion',
    emoji: '🦁',
    price: 460,
    description: 'Commanding presence and roaring confidence in every word battle.',
    rarity: 'rare' as const,
  },
  {
    id: 'nocturnal-raven',
    name: 'Nocturnal Raven',
    emoji: '🐦‍⬛',
    price: 500,
    description: 'Mysterious avian observer of classical poetry and dramatic texts.',
    rarity: 'rare' as const,
  },
  {
    id: 'noble-stallion',
    name: 'Valiant Stallion',
    emoji: '🐴',
    price: 540,
    description: 'Galloping with tireless endurance through 150-word master decks.',
    rarity: 'rare' as const,
  },

  // --- EPIC (Tier 3: 650 - 1100 Gems) ---
  {
    id: 'word-wizard',
    name: 'Lexicon Mage',
    emoji: '🧙‍♂️',
    price: 650,
    description: 'Conjurer of linguistic mastery and archaic incantations.',
    rarity: 'epic' as const,
  },
  {
    id: 'arcane-sorceress',
    name: 'Spellbound Sorceress',
    emoji: '🧙‍♀️',
    price: 680,
    description: 'Weaver of esoteric syllables and hypnotic definition charms.',
    rarity: 'epic' as const,
  },
  {
    id: 'cybernetic-android',
    name: 'Cybernetic Android',
    emoji: '🤖',
    price: 720,
    description: 'Algorithmic neural engine with infinite vocabulary storage capacity.',
    rarity: 'epic' as const,
  },
  {
    id: 'shadow-shinobi',
    name: 'Silent Shinobi',
    emoji: '🥷',
    price: 780,
    description: 'Strikes with silent accuracy on the hardest vocabulary tests.',
    rarity: 'epic' as const,
  },
  {
    id: 'celestial-unicorn',
    name: 'Starlight Unicorn',
    emoji: '🦄',
    price: 840,
    description: 'Radiant creature illuminating the darkest, most archaic etymologies.',
    rarity: 'epic' as const,
  },
  {
    id: 'cosmic-brain',
    name: 'Cosmic Synapse',
    emoji: '🧠',
    price: 900,
    description: 'Expanded consciousness for flawless vocabulary retention.',
    rarity: 'epic' as const,
  },
  {
    id: 'galactic-voyager',
    name: 'Star Explorer',
    emoji: '👨‍🚀',
    price: 960,
    description: 'Charted uncharted galaxies of literature, science, and rhetoric.',
    rarity: 'epic' as const,
  },
  {
    id: 'thunder-djinn',
    name: 'Storm Elemental',
    emoji: '⚡',
    price: 1050,
    description: 'Unleashes electric rapid-fire recall in head-to-head live showdowns.',
    rarity: 'epic' as const,
  },
  {
    id: 'alchemical-scholar',
    name: 'Master Alchemist',
    emoji: '⚗️',
    price: 1100,
    description: 'Transmutes basic root words into gold-standard standardized test scores.',
    rarity: 'epic' as const,
  },

  // --- LEGENDARY (Tier 4: 1200 - 2800 Gems) ---
  {
    id: 'golden-phoenix',
    name: 'Solar Phoenix',
    emoji: '🔥',
    price: 1200,
    description: 'Rise triumphant with blazing test scores and unstoppable streaks.',
    rarity: 'legendary' as const,
  },
  {
    id: 'valkyrie-warrior',
    name: 'Aegis Valkyrie',
    emoji: '⚔️',
    price: 1500,
    description: 'Legendary defender of lexical truth and grammatical honor.',
    rarity: 'legendary' as const,
  },
  {
    id: 'imperial-dragon',
    name: 'Grand Wyrm',
    emoji: '🐉',
    price: 1750,
    description: 'Ancient beast hoarding centuries of lost idioms and mythological sagas.',
    rarity: 'legendary' as const,
  },
  {
    id: 'deep-space-nebula',
    name: 'Cosmic Entity',
    emoji: '🪐',
    price: 1900,
    description: 'Gravitational singularity of boundless erudition and cosmic knowledge.',
    rarity: 'legendary' as const,
  },
  {
    id: 'diamond-sphinx',
    name: 'Mythic Sphinx',
    emoji: '🦁',
    price: 2000,
    description: 'Master of riddles, words, and eternal lexical knowledge.',
    rarity: 'legendary' as const,
  },
  {
    id: 'chrono-warden',
    name: 'Chrono Archon',
    emoji: '⏳',
    price: 2200,
    description: 'Commands the sands of time, never faltering under timed pressure.',
    rarity: 'legendary' as const,
  },
  {
    id: 'omniscient-oracle',
    name: 'All-Seeing Oracle',
    emoji: '👁️‍🗨️',
    price: 2400,
    description: 'Glimpses every answer before the countdown even finishes.',
    rarity: 'legendary' as const,
  },
  {
    id: 'crown-imperium',
    name: 'Diamond Sovereign',
    emoji: '👑',
    price: 2600,
    description: 'Royalty of rhetoric, ruler of all vocabulary arenas and championships.',
    rarity: 'legendary' as const,
  },
  {
    id: 'master-bard',
    name: 'Immortal Troubadour',
    emoji: '🎭',
    price: 2800,
    description: 'Legendary voice whose verses evoke supreme eloquence and timeless wisdom.',
    rarity: 'legendary' as const,
  }
];

export const TITLE_CATALOG = [
  // Foundations & Early Learner
  { id: 't-1', title: 'Vocab Novice', price: 0, description: 'Default title for beginning learners.' },
  { id: 't-2', title: 'Word Apprentice', price: 60, description: 'Taking first steps on the journey of lexical enrichment.' },
  { id: 't-3', title: 'Synonym Scout', price: 100, description: 'Can spot twin meanings and near-synonyms in seconds.' },
  { id: 't-4', title: 'Definition Detective', price: 150, description: 'Solves complex contextual clues with deductive reasoning.' },
  { id: 't-5', title: 'Root Whisperer', price: 200, description: 'Dissects Latin and Greek affixes with effortless precision.' },

  // Standardized Test Prep & Academic Honors
  { id: 't-6', title: 'ISEE Ace', price: 250, description: 'Has dominated Lower & Middle level standardized entrance exams.' },
  { id: 't-7', title: 'SSAT Strategist', price: 300, description: 'Deciphers challenging analogical and verbal reasoning questions.' },
  { id: 't-8', title: 'Context Clue Connoisseur', price: 400, description: 'Never fooled by subtle connotation differences in reading passages.' },
  { id: 't-9', title: 'Streak Sentinel', price: 450, description: 'Guardian of daily habits and unstoppable weekly study streaks.' },
  { id: 't-10', title: 'SAT Wordsmith', price: 500, description: 'Unfazed by 4-syllable digital SAT reading & writing traps.' },
  { id: 't-11', title: 'ACT Verbal Vanguard', price: 550, description: 'Dominates rapid-fire ACT English and Reading test sections.' },
  { id: 't-12', title: 'GRE Vocabulary Sovereign', price: 750, description: 'Tackles post-graduate verbal reasoning with scholarly swagger.' },
  { id: 't-13', title: 'Lexicographer Laureate', price: 950, description: 'Distinguished authority on linguistic nuances and rare definitions.' },
  { id: 't-14', title: 'Dean of Linguistics', price: 1100, description: 'Academic luminary inspiring peers across the Study Master community.' },

  // Speed, Arcades & Live Arena Competitors
  { id: 't-15', title: 'Blitz Sprinter', price: 350, description: 'Relentless speed demon in timed 60-second synonym challenges.' },
  { id: 't-16', title: 'Tile Match Maestro', price: 600, description: 'Clears memory tile grids in record-shattering split seconds.' },
  { id: 't-17', title: 'Arcade Champion', price: 650, description: 'Master of balloon-popping agility and reflex vocabulary.' },
  { id: 't-18', title: 'Verbal Titan', price: 800, description: 'Master of all word games, multiplayer showdowns, and timed sets.' },
  { id: 't-19', title: 'Live Arena Gladiator', price: 850, description: 'Unbeatable synchronized live arena competitor with lightning speed.' },
  { id: 't-20', title: 'Grand Arena Victor', price: 1200, description: 'Stands undefeated on the live arena podium against all contenders.' },

  // Prestige, Mythic & Supreme Titles
  { id: 't-21', title: 'Rhetoric Virtuoso', price: 1300, description: 'Commands language with persuasive eloquence and poetic flair.' },
  { id: 't-22', title: 'Word Wizard Supreme', price: 1400, description: 'Conjures accurate synonyms out of thin air under extreme pressure.' },
  { id: 't-23', title: 'Lexicon Grandmaster', price: 1500, description: 'Supreme authority on definitions, antonyms, and etymologies.' },
  { id: 't-24', title: 'Polymath Prodigy', price: 1750, description: 'Cross-disciplinary genius traversing science, literature, and history.' },
  { id: 't-25', title: 'Cosmic Philosopher', price: 2000, description: 'Contemplates the deepest metaphysical concepts with crystal clarity.' },
  { id: 't-26', title: 'Omni-Linguistic Deity', price: 2400, description: 'Transcends all languages and tests with effortless omniscience.' },
  { id: 't-27', title: 'Eternal Sphinx of Knowledge', price: 2700, description: 'Ancient guardian of the world’s most enigmatic words and riddles.' },
  { id: 't-28', title: 'The Living Dictionary', price: 3000, description: 'Every definition, nuance, and synonym is etched into your mind.' },
];
