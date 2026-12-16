import type { Level, Text, VerseCard, VerseKey } from './types.ts'

// Cross the Red Sea (Exodus 13-14). Images: public/images/red-sea/<key>.webp (falls back to icon).
// Maps run from Egypt on the left to the far shore on the right, at most 9 columns x 5 rows.
//   '=' shore   'S' start   '.' path through the sea (dry once it parts)   '~' water
// Any shore cell in the rightmost column is the goal. Keep the second and second-to-last columns water
// except where the path meets the shore, or walking along the shore opens extra ways in.
export const RED_SEA_LEVELS: Record<Level, { map: string[]; cloudAhead: number; keys: number; desc: Text }> = {
  toddler: {
    map: [
      '=~~~~~~~=',
      '=~~~~~~~=',
      'S.......=',
      '=~~~~~~~=',
      '=~~~~~~~=',
    ],
    cloudAhead: 1,
    keys: 1,
    desc: { ko: '곧은 길', en: 'Straight path' },
  },
  elementary: {
    map: [
      '=~~.....=',
      '=~~.~~~~=',
      'S.......=',
      '=~~~~.~~=',
      '=~~~~...=',
    ],
    cloudAhead: 2,
    keys: 2,
    desc: { ko: '갈림길 2곳', en: '2 forks in the path' },
  },
  challenge: {
    map: [
      '=~...~.~=',
      '=~.~.~.~=',
      'S..~...~=',
      '=~.~.~.~=',
      '=~..~...=',
    ],
    cloudAhead: 3,
    keys: 2,
    desc: { ko: '갈림길 4곳 · 막힌 길', en: '4 forks · dead ends' },
  },
}

export const RED_SEA_PICS = { people: '👨‍👩‍👧‍👦', cloud: '☁️', moses: '🧔' }

// 1st: when the sea parts and the cloud first appears. 2nd (not on the toddler level): about halfway across.
export const RED_SEA_KEYS: VerseKey[] = [
  {
    question: { ko: '낮에 백성의 길을 알려 준 것은?', en: 'What showed the people the way during the day?' },
    choices: [
      { ko: '구름 기둥', en: 'Pillar of cloud', icon: '☁️', image: 'red-sea/cloud', correct: true },
      { ko: '별', en: 'Star', icon: '⭐', image: 'red-sea/star' },
      { ko: '등불', en: 'Lamp', icon: '🪔', image: 'red-sea/lamp' },
    ],
    hint: { book: 'EXO', chapter: 13, verse: 21 },
  },
  {
    question: { ko: '백성은 바다 가운데 어떤 땅으로 걸었나요?', en: 'What kind of ground did the people walk on in the middle of the sea?' },
    choices: [
      { ko: '진흙', en: 'Mud' },
      { ko: '마른 땅', en: 'Dry ground', correct: true },
      { ko: '모래 늪', en: 'Quicksand' },
    ],
    // Translations word it differently (개역개정: 21 "마른 땅", 22 "육지"), so both verses are given.
    hint: { book: 'EXO', chapter: 14, verse: 21, verseEnd: 22 },
  },
]

export const RED_SEA_FINISH: VerseCard = {
  ref: { book: 'EXO', chapter: 14, verse: 14 },
  line: { ko: '하나님이 우리를 위해 싸워 주세요', en: 'God fights for us' },
}

export const RED_SEA_VERSES: VerseCard[] = [
  { ref: { book: 'EXO', chapter: 13, verse: 21 }, line: { ko: '하나님은 낮에도 밤에도 길을 알려 주세요.', en: 'God shows the way by day and by night.' } },
  { ref: { book: 'EXO', chapter: 14, verse: 13 }, line: { ko: '무서워하지 말아요. 하나님이 구해 주세요.', en: 'Do not be afraid. God will save you.' } },
  { ref: { book: 'EXO', chapter: 15, verse: 2 }, line: { ko: '하나님은 나의 힘이고 나의 노래예요.', en: 'God is my strength and my song.' } },
]
