import type { Person } from './types.ts'

// Card deck for the memory game. Keep OT and NT counts equal so the challenge level (18 pairs) can mix 9 + 9.
// Image: public/images/memory/<key>.webp (falls back to icon).
export const PEOPLE: Person[] = [
  { key: 'noah', icon: '🚢', ko: '노아', en: 'Noah', testament: 'OT', ref: { book: 'GEN', chapter: 6 } },
  { key: 'abraham', icon: '⛺', ko: '아브라함', en: 'Abraham', testament: 'OT', ref: { book: 'GEN', chapter: 12 } },
  { key: 'joseph', icon: '🌾', ko: '요셉', en: 'Joseph', testament: 'OT', ref: { book: 'GEN', chapter: 37 } },
  { key: 'moses', icon: '🌊', ko: '모세', en: 'Moses', testament: 'OT', ref: { book: 'EXO', chapter: 3 } },
  { key: 'joshua', icon: '🧱', ko: '여호수아', en: 'Joshua', testament: 'OT', ref: { book: 'JOS', chapter: 6 } },
  { key: 'ruth', icon: '🌿', ko: '룻', en: 'Ruth', testament: 'OT', ref: { book: 'RUT', chapter: 1 } },
  { key: 'david', icon: '🪨', ko: '다윗', en: 'David', testament: 'OT', ref: { book: '1SA', chapter: 17 } },
  { key: 'elijah', icon: '☁️', ko: '엘리야', en: 'Elijah', testament: 'OT', ref: { book: '1KI', chapter: 18 } },
  { key: 'daniel', icon: '🦁', ko: '다니엘', en: 'Daniel', testament: 'OT', ref: { book: 'DAN', chapter: 6 } },
  { key: 'jonah', icon: '🐋', ko: '요나', en: 'Jonah', testament: 'OT', ref: { book: 'JON', chapter: 1 } },
  { key: 'esther', icon: '👑', ko: '에스더', en: 'Esther', testament: 'OT', ref: { book: 'EST', chapter: 4 } },
  { key: 'jesus', icon: '👶', ko: '아기 예수', en: 'Baby Jesus', testament: 'NT', ref: { book: 'LUK', chapter: 2 } },
  { key: 'mary', icon: '🌹', ko: '마리아', en: 'Mary', testament: 'NT', ref: { book: 'LUK', chapter: 1 } },
  { key: 'john-baptist', icon: '💧', ko: '세례 요한', en: 'John the Baptist', testament: 'NT', ref: { book: 'MAT', chapter: 3 } },
  { key: 'peter', icon: '🎣', ko: '베드로', en: 'Peter', testament: 'NT', ref: { book: 'JHN', chapter: 21 } },
  { key: 'zacchaeus', icon: '🌳', ko: '삭개오', en: 'Zacchaeus', testament: 'NT', ref: { book: 'LUK', chapter: 19 } },
  { key: 'paul', icon: '📜', ko: '바울', en: 'Paul', testament: 'NT', ref: { book: 'ACT', chapter: 9 } },
  { key: 'martha', icon: '🍞', ko: '마르다', en: 'Martha', testament: 'NT', ref: { book: 'LUK', chapter: 10 } },
  { key: 'thomas', icon: '✋', ko: '도마', en: 'Thomas', testament: 'NT', ref: { book: 'JHN', chapter: 20 } },
  { key: 'timothy', icon: '📖', ko: '디모데', en: 'Timothy', testament: 'NT', ref: { book: '2TI', chapter: 1 } },
  { key: 'andrew', icon: '🧺', ko: '안드레', en: 'Andrew', testament: 'NT', ref: { book: 'JHN', chapter: 6 } },
  { key: 'lydia', icon: '🧵', ko: '루디아', en: 'Lydia', testament: 'NT', ref: { book: 'ACT', chapter: 16 } },
]
