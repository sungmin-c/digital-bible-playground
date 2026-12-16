import type { Level, Text, VerseCard, VerseKey } from './types.ts'

// The lost sheep (Luke 15:3-7). Images: public/images/lost-sheep/<key>.webp (falls back to icon).
// Scenes are drawn with letters; only hiding places are buttons, and the sheep hides behind one of them at random.
//   '.' grass   'b' bush   'r' rock   't' tree
// Normal scenes are 6 columns wide. Challenge scenes are 12, twice the screen, so the child slides the field.
export const HIDING_PLACES: Record<string, Text & { icon: string; image: string }> = {
  b: { icon: '🌿', image: 'lost-sheep/bush', ko: '덤불', en: 'Bush' },
  r: { icon: '🪨', image: 'lost-sheep/rock', ko: '바위', en: 'Rock' },
  t: { icon: '🌳', image: 'lost-sheep/tree', ko: '나무', en: 'Tree' },
}

const FIELD_A = [
  '.b....',
  '....r.',
  '..t...',
  '.....b',
]
const FIELD_B = [
  'r...t.',
  '..b...',
  '.t..rb',
  'b..r..',
]
const WIDE_A = [
  '.b..r..t..b.',
  '...t...b...r',
  'r....b..t...',
  '..b.r....b.t',
]
const WIDE_B = [
  't..b...r.b..',
  '..r..t.....b',
  '.b....b.r.t.',
  'r..t.b.....r',
]
const WIDE_C = [
  '..t.b..b..r.',
  'b....r...t..',
  '..r.t..b...b',
  '.b.....t.r..',
]

// clue: 'peek' = half the sheep shows; 'wool' = only a small tuft of white wool beside the hiding place.
export const LOST_SHEEP_LEVELS: Record<Level, { scenes: string[][]; clue: 'peek' | 'wool'; wide: boolean; desc: Text }> = {
  toddler: { scenes: [FIELD_A], clue: 'peek', wide: false, desc: { ko: '1장면', en: '1 field' } },
  elementary: { scenes: [FIELD_A, FIELD_B], clue: 'wool', wide: false, desc: { ko: '2장면', en: '2 fields' } },
  challenge: { scenes: [WIDE_A, WIDE_B, WIDE_C], clue: 'wool', wide: true, desc: { ko: '3장면 · 넓은 들판', en: '3 fields · wide fields' } },
}

export const LOST_SHEEP_PICS = { sheep: '🐑', shepherd: '🧑‍🌾', wool: '☁️' }

// Shown right after the first sheep is found, on every level.
export const LOST_SHEEP_KEY: VerseKey = {
  question: { ko: '목자에게는 양이 모두 몇 마리 있었나요?', en: 'How many sheep did the shepherd have in all?' },
  choices: [
    { ko: '10마리', en: '10', icon: '🐑', image: 'lost-sheep/sheep' },
    { ko: '50마리', en: '50', icon: '🐑', image: 'lost-sheep/sheep' },
    { ko: '100마리', en: '100', icon: '🐑', image: 'lost-sheep/sheep', correct: true },
  ],
  hint: { book: 'LUK', chapter: 15, verse: 4 },
}

export const LOST_SHEEP_FINISH: VerseCard = {
  ref: { book: 'LUK', chapter: 15, verse: 5 },
  line: { ko: '하나님은 나를 끝까지 찾으세요', en: 'God keeps looking for me until he finds me' },
}

// Verse-card draw pool for this game (the finish verse is left out; Psalm 23:1 is already in the common pool).
export const LOST_SHEEP_VERSES: VerseCard[] = [
  { ref: { book: 'LUK', chapter: 15, verse: 6 }, line: { ko: '양을 찾으면 친구들과 함께 기뻐해요.', en: 'When the sheep is found, friends are glad together.' } },
  { ref: { book: 'LUK', chapter: 15, verse: 7 }, line: { ko: '한 사람이 돌아오면 하늘에서 크게 기뻐해요.', en: 'When one person comes back, heaven is full of joy.' } },
  { ref: { book: 'JHN', chapter: 10, verse: 11 }, line: { ko: '예수님은 양을 위해 목숨을 주는 좋은 목자세요.', en: 'Jesus is the good shepherd who gives his life for the sheep.' } },
]
