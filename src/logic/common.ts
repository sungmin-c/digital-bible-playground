import type { VerseCard, VerseKey } from '../content/types.ts'

export type Rand = () => number

// Fisher-Yates; returns a new array.
export function shuffle<T>(items: readonly T[], rand: Rand = Math.random): T[] {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export const isCorrectChoice = (key: VerseKey, index: number) => key.choices[index]?.correct === true

// Verses tied to the game's story come first; the common pool fills the rest.
export function drawVerses(related: readonly VerseCard[], common: readonly VerseCard[], n = 3, rand: Rand = Math.random) {
  return [...shuffle(related, rand), ...shuffle(common, rand)].slice(0, n)
}
