import type { Person } from '../content/types.ts'
import { shuffle, type Rand } from './common.ts'

export type Card = { id: string; key: string }
export type MemoryState = { cards: Card[]; open: string[]; matched: string[]; tries: number }

// Half OT, half NT (OT gets the extra one when n is odd), then shuffled.
export function pickBalanced(people: readonly Person[], n: number, rand: Rand = Math.random): Person[] {
  const ot = shuffle(people.filter(p => p.testament === 'OT'), rand)
  const nt = shuffle(people.filter(p => p.testament === 'NT'), rand)
  const otCount = Math.min(ot.length, Math.max(Math.ceil(n / 2), n - nt.length))
  return shuffle([...ot.slice(0, otCount), ...nt.slice(0, n - otCount)], rand)
}

export function newGame(keys: readonly string[], rand: Rand = Math.random): MemoryState {
  const cards = shuffle(keys.flatMap(key => [{ id: key + '-a', key }, { id: key + '-b', key }]), rand)
  return { cards, open: [], matched: [], tries: 0 }
}

// Two open cards that differ stay open until closeOpen() is called (the UI waits ~0.9s so the child can see them).
export function flip(s: MemoryState, id: string): MemoryState {
  const card = s.cards.find(c => c.id === id)
  if (!card || s.open.length >= 2 || s.open.includes(id) || s.matched.includes(card.key)) return s
  const open = [...s.open, id]
  if (open.length < 2) return { ...s, open }
  const tries = s.tries + 1
  const first = s.cards.find(c => c.id === open[0])!
  return first.key === card.key
    ? { ...s, open: [], matched: [...s.matched, card.key], tries }
    : { ...s, open, tries }
}

export const closeOpen = (s: MemoryState): MemoryState => ({ ...s, open: [] })
export const isDone = (s: MemoryState) => s.matched.length * 2 === s.cards.length
