import type { BibleRef, BookId, Lang, Text } from './types.ts'

export const BOOKS: Record<BookId, Text> = {
  GEN: { ko: '창세기', en: 'Genesis' },
  EXO: { ko: '출애굽기', en: 'Exodus' },
  JOS: { ko: '여호수아', en: 'Joshua' },
  RUT: { ko: '룻기', en: 'Ruth' },
  '1SA': { ko: '사무엘상', en: '1 Samuel' },
  '1KI': { ko: '열왕기상', en: '1 Kings' },
  EST: { ko: '에스더', en: 'Esther' },
  PSA: { ko: '시편', en: 'Psalms' },
  PRO: { ko: '잠언', en: 'Proverbs' },
  DAN: { ko: '다니엘', en: 'Daniel' },
  JON: { ko: '요나', en: 'Jonah' },
  MAT: { ko: '마태복음', en: 'Matthew' },
  MRK: { ko: '마가복음', en: 'Mark' },
  LUK: { ko: '누가복음', en: 'Luke' },
  JHN: { ko: '요한복음', en: 'John' },
  ACT: { ko: '사도행전', en: 'Acts' },
  '1CO': { ko: '고린도전서', en: '1 Corinthians' },
  GAL: { ko: '갈라디아서', en: 'Galatians' },
  EPH: { ko: '에베소서', en: 'Ephesians' },
  PHP: { ko: '빌립보서', en: 'Philippians' },
  COL: { ko: '골로새서', en: 'Colossians' },
  '1TH': { ko: '데살로니가전서', en: '1 Thessalonians' },
  '2TI': { ko: '디모데후서', en: '2 Timothy' },
  '1JN': { ko: '요한일서', en: '1 John' },
}

// 창세기 6장 / 창세기 7:15 / 출애굽기 14:21~22 · Genesis 6 / Genesis 7:15 / Exodus 14:21-22
export function formatRef(r: BibleRef, lang: Lang): string {
  const book = BOOKS[r.book][lang]
  if (r.verse == null) return lang === 'ko' ? `${book} ${r.chapter}장` : `${book} ${r.chapter}`
  const end = r.verseEnd ? (lang === 'ko' ? '~' : '-') + r.verseEnd : ''
  return `${book} ${r.chapter}:${r.verse}${end}`
}
