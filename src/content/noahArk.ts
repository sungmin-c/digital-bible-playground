import type { Level, Text, VerseCard, VerseKey } from './types.ts'

// Noah's Ark (Genesis 6-9). Images: public/images/noah-ark/<key>.webp (falls back to icon).
export const ANIMALS: Record<string, Text & { icon: string }> = {
  lion: { icon: '🦁', ko: '사자', en: 'Lion' },
  elephant: { icon: '🐘', ko: '코끼리', en: 'Elephant' },
  giraffe: { icon: '🦒', ko: '기린', en: 'Giraffe' },
  sheep: { icon: '🐑', ko: '양', en: 'Sheep' },
  cow: { icon: '🐄', ko: '소', en: 'Cow' },
  camel: { icon: '🐪', ko: '낙타', en: 'Camel' },
  rabbit: { icon: '🐇', ko: '토끼', en: 'Rabbit' },
  dove: { icon: '🕊️', ko: '비둘기', en: 'Dove' },
  horse: { icon: '🐎', ko: '말', en: 'Horse' },
  donkey: { icon: '🫏', ko: '당나귀', en: 'Donkey' },
  goat: { icon: '🐐', ko: '염소', en: 'Goat' },
}
export const COMMON_ANIMALS = ['lion', 'elephant', 'giraffe', 'sheep', 'cow', 'camel', 'rabbit', 'dove']
// The challenge level always mixes in animals that look alike (horse/donkey, sheep/goat).
export const LOOKALIKE_ANIMALS = ['horse', 'donkey', 'sheep', 'goat']
export const NOAH_PICS = { ark: '🚢', rainbow: '🌈' }

export const NOAH_LEVELS: Record<Level, { pairs: number; lookalikes: boolean; desc: Text }> = {
  toddler: { pairs: 4, lookalikes: false, desc: { ko: '4쌍', en: '4 pairs' } },
  elementary: { pairs: 6, lookalikes: false, desc: { ko: '6쌍', en: '6 pairs' } },
  challenge: { pairs: 8, lookalikes: true, desc: { ko: '8쌍 · 닮은 동물', en: '8 pairs · look-alike animals' } },
}

// Shown when half of the pairs are in the ark.
export const NOAH_KEY: VerseKey = {
  question: { ko: '동물들은 몇 마리씩 방주에 들어갔을까요?', en: 'How many of each animal went into the ark?' },
  choices: [
    { ko: '1마리', en: '1', icon: '🐑' },
    { ko: '2마리', en: '2', icon: '🐑🐑', correct: true },
    { ko: '3마리', en: '3', icon: '🐑🐑🐑' },
  ],
  hint: { book: 'GEN', chapter: 7, verse: 15 },
}

export const NOAH_FINISH: VerseCard = {
  ref: { book: 'GEN', chapter: 9, verse: 13 },
  line: { ko: '하나님은 약속을 지키세요', en: 'God keeps his promises' },
}

// Verse-card draw pool for this game (the finish verse is left out on purpose).
export const NOAH_VERSES: VerseCard[] = [
  { ref: { book: 'GEN', chapter: 6, verse: 22 }, line: { ko: '노아는 하나님이 말씀하신 대로 다 했어요.', en: 'Noah did everything just as God told him.' } },
  { ref: { book: 'GEN', chapter: 7, verse: 16 }, line: { ko: '하나님이 방주 문을 닫아 지켜 주셨어요.', en: 'God shut the door of the ark and kept them safe.' } },
  { ref: { book: 'GEN', chapter: 8, verse: 22 }, line: { ko: '땅이 있는 동안 심고 거두는 때는 멈추지 않아요.', en: 'As long as the earth lasts, planting and harvest will not stop.' } },
]
