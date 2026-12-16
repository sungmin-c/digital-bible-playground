export type Lang = 'ko' | 'en'
export type Text = { ko: string; en: string }
export type Level = 'toddler' | 'elementary' | 'challenge'

// Stored as structure, not a string, so a Bible text or link can be attached later.
export type BookId = 'GEN' | 'EXO' | 'JOS' | 'RUT' | '1SA' | '1KI' | 'EST' | 'PSA' | 'PRO' | 'DAN' | 'JON'
  | 'MAT' | 'MRK' | 'LUK' | 'JHN' | 'ACT' | '1CO' | 'GAL' | 'EPH' | 'PHP' | 'COL' | '1TH' | '2TI' | '1JN'

export type BibleRef = { book: BookId; chapter: number; verse?: number; verseEnd?: number }

export type VerseKey = {
  question: Text
  choices: (Text & { correct?: true; icon?: string; image?: string /* 'red-sea/cloud' -> public/images/red-sea/cloud.webp */ })[]
  hint: BibleRef
}

export type VerseCard = {
  ref: BibleRef
  line: Text // our own one-line paraphrase, not a quote from any translation
  text?: { ko?: string; en?: string; source?: string } // Bible text slot, empty in v1
}

export type Person = Text & {
  key: string
  icon: string
  testament: 'OT' | 'NT'
  ref: BibleRef
}
