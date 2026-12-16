import type { Rand } from './common.ts'

// Hide-and-seek field. Cells are indexed row by row: i = row * cols + col.
// Any character that is not '.' (grass) is a hiding place, and only hiding places can be tapped.
export type Scene = { cols: number; rows: number; cells: string[]; spots: number[] }
export type Clue = 'peek' | 'wool'

export function parseScene(lines: readonly string[]): Scene {
  const cols = lines[0].length
  if (lines.some(l => l.length !== cols)) throw new Error('every scene row must be the same length')
  const cells = lines.join('').split('')
  return { cols, rows: lines.length, cells, spots: cells.map((_, i) => i).filter(i => cells[i] !== '.') }
}

// The sheep goes behind one hiding place, chosen at random.
export const hideSheep = (s: Scene, rand: Rand = Math.random) => s.spots[Math.floor(rand() * s.spots.length)]

// Only the place the sheep is behind shows a clue, so the child finds it by looking, not by luck.
export const clueAt = (spot: number, sheepAt: number, clue: Clue): Clue | null => (spot === sheepAt ? clue : null)

// Looking behind a place: found, or a miss that is remembered (looked-at places are dimmed but can be tapped again).
export function look(looked: readonly number[], spot: number, sheepAt: number): [number[], 'found' | 'miss'] {
  if (spot === sheepAt) return [[...looked], 'found']
  return [looked.includes(spot) ? [...looked] : [...looked, spot], 'miss']
}
