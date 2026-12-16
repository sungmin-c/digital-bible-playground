import type { VerseCard } from './types.ts'

// Common pool for the verse-card draw. `line` is our own paraphrase; `text` stays empty until a Bible source is chosen.
export const COMMON_VERSES: VerseCard[] = [
  { ref: { book: '1TH', chapter: 5, verse: 16 }, line: { ko: '어떤 날에도 기뻐할 수 있어요.', en: 'We can be glad every day.' } },
  { ref: { book: '1TH', chapter: 5, verse: 18 }, line: { ko: '모든 일에 하나님께 고맙다고 말해요.', en: 'Say thank you to God in everything.' } },
  { ref: { book: 'PHP', chapter: 4, verse: 13 }, line: { ko: '예수님이 힘을 주시면 나도 할 수 있어요.', en: 'With the strength Jesus gives, I can do it.' } },
  { ref: { book: 'EPH', chapter: 4, verse: 32 }, line: { ko: '친구에게 따뜻하게 대하고 용서해요.', en: 'Be kind to friends and forgive them.' } },
  { ref: { book: '1JN', chapter: 4, verse: 19 }, line: { ko: '하나님이 나를 먼저 사랑해 주셨어요.', en: 'God loved me first.' } },
  { ref: { book: 'MAT', chapter: 19, verse: 14 }, line: { ko: '예수님은 어린이가 오는 것을 기뻐하세요.', en: 'Jesus is happy when children come to him.' } },
  { ref: { book: 'MRK', chapter: 10, verse: 27 }, line: { ko: '하나님은 무엇이든 하실 수 있어요.', en: 'God can do anything.' } },
  { ref: { book: 'LUK', chapter: 6, verse: 31 }, line: { ko: '내가 받고 싶은 친절을 친구에게 먼저 해요.', en: 'Treat friends the kind way you want to be treated.' } },
  { ref: { book: '1CO', chapter: 16, verse: 14 }, line: { ko: '무엇을 하든지 사랑하는 마음으로 해요.', en: 'Do everything with a loving heart.' } },
  { ref: { book: 'PSA', chapter: 23, verse: 1 }, line: { ko: '하나님은 나를 돌보시는 목자예요.', en: 'God is my shepherd who takes care of me.' } },
  { ref: { book: 'PRO', chapter: 3, verse: 5 }, line: { ko: '내 생각보다 하나님을 더 믿어요.', en: 'Trust God more than my own ideas.' } },
  { ref: { book: 'JHN', chapter: 3, verse: 16 }, line: { ko: '하나님은 세상을 이만큼 사랑하셨어요.', en: 'God loved the world this much.' } },
]
