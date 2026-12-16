import type { Level, Text, VerseCard, VerseKey } from './types.ts'

// Peter's catch (John 21). Images: public/images/peter-fishing/<key>.webp (falls back to icon).
// The night sea and the dawn sky are CSS colors, not images.
export const PETER_LEVELS: Record<Level, { pulls: number; countKey: boolean; desc: Text }> = {
  toddler: { pulls: 5, countKey: false, desc: { ko: '5번', en: '5 pulls' } },
  elementary: { pulls: 10, countKey: false, desc: { ko: '10번', en: '10 pulls' } },
  challenge: { pulls: 10, countKey: true, desc: { ko: '10번 · 물고기 수 질문', en: '10 pulls · fish count question' } },
}

// The net comes up empty this many times before Jesus calls from the shore (John 21:3). Not shown as a number.
export const EMPTY_CASTS = 3

export const PETER_PICS = { boat: '⛵', net: '🕸️', fish: '🐟', jesus: '🧑', fire: '🔥' }

// 1st: right after Jesus calls from the shore. 2nd (challenge only): once the net is up on the shore.
export const PETER_KEYS: VerseKey[] = [
  {
    question: { ko: '예수님은 그물을 배 어느 쪽에 던지라고 하셨나요?', en: 'Which side of the boat did Jesus tell them to throw the net?' },
    choices: [
      { ko: '왼쪽', en: 'Left side', icon: '⬅️' },
      { ko: '오른쪽', en: 'Right side', icon: '➡️', correct: true },
    ],
    hint: { book: 'JHN', chapter: 21, verse: 6 },
  },
  {
    question: { ko: '잡은 큰 물고기는 몇 마리였나요?', en: 'How many big fish did they catch?' },
    choices: [
      { ko: '100마리', en: '100', icon: '🐟', image: 'peter-fishing/fish' },
      { ko: '153마리', en: '153', icon: '🐟', image: 'peter-fishing/fish', correct: true },
      { ko: '200마리', en: '200', icon: '🐟', image: 'peter-fishing/fish' },
    ],
    hint: { book: 'JHN', chapter: 21, verse: 11 },
  },
]

export const PETER_FINISH: VerseCard = {
  ref: { book: 'JHN', chapter: 21, verse: 6 },
  line: { ko: '예수님 말씀대로 하면 넉넉해요', en: 'Doing what Jesus says brings plenty' },
}

// Verse-card draw pool for this game (the finish verse is left out on purpose).
export const PETER_VERSES: VerseCard[] = [
  { ref: { book: 'JHN', chapter: 21, verse: 7 }, line: { ko: '요한이 "주님이시다!" 하고 예수님을 알아봤어요.', en: 'John saw who it was and said, "It is the Lord!"' } },
  { ref: { book: 'JHN', chapter: 21, verse: 12 }, line: { ko: '예수님이 "와서 아침을 먹어라" 하고 불러 주셨어요.', en: 'Jesus called them: "Come and have breakfast."' } },
  { ref: { book: 'JHN', chapter: 21, verse: 17 }, line: { ko: '예수님은 베드로에게 다시 일을 맡기셨어요.', en: 'Jesus gave Peter his work to do again.' } },
]
