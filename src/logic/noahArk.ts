import { shuffle, type Rand } from './common.ts'
import { newGame, type Card } from './memory.ts'

// All animals are visible; the child taps two of the same kind and that pair goes into the ark.
export type NoahState = { cards: Card[]; selected: string | null; ark: string[] }
export type NoahEvent = 'select' | 'deselect' | 'pair' | 'mismatch' | 'none'

// `always` (the look-alikes on the challenge level) are always in; the rest are picked at random.
export function pickAnimals(common: readonly string[], always: readonly string[], n: number, rand: Rand = Math.random): string[] {
  return [...always, ...shuffle(common.filter(k => !always.includes(k)), rand)].slice(0, n)
}

export const newField = (keys: readonly string[], rand: Rand = Math.random): NoahState =>
  ({ cards: newGame(keys, rand).cards, selected: null, ark: [] })

// Tapping the selected animal again lets go of it; a different kind lets go too (the UI shakes both).
export function choose(s: NoahState, id: string): [NoahState, NoahEvent] {
  const card = s.cards.find(c => c.id === id)
  if (!card || s.ark.includes(card.key)) return [s, 'none']
  if (s.selected == null) return [{ ...s, selected: id }, 'select']
  if (s.selected === id) return [{ ...s, selected: null }, 'deselect']
  const first = s.cards.find(c => c.id === s.selected)!
  return first.key === card.key
    ? [{ ...s, selected: null, ark: [...s.ark, card.key] }, 'pair']
    : [{ ...s, selected: null }, 'mismatch']
}

export const arkFull = (s: NoahState) => s.ark.length * 2 === s.cards.length
