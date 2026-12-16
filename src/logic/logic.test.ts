import test from 'node:test'
import assert from 'node:assert/strict'
import { shuffle, isCorrectChoice, drawVerses } from './common.ts'
import { pickBalanced, newGame, flip, closeOpen, isDone } from './memory.ts'
import { pickAnimals, newField, choose, arkFull } from './noahArk.ts'
import { parseMap, move, neighbors, distances, pathToGoal, cloudCell } from './redSea.ts'
import { PEOPLE } from '../content/people.ts'
import { COMMON_VERSES } from '../content/verses.ts'
import { COMMON_ANIMALS, LOOKALIKE_ANIMALS, ANIMALS } from '../content/noahArk.ts'
import { RED_SEA_LEVELS } from '../content/redSea.ts'
import { parseScene, hideSheep, clueAt, look } from './lostSheep.ts'
import { LOST_SHEEP_LEVELS, HIDING_PLACES } from '../content/lostSheep.ts'
import { formatRef } from '../content/books.ts'
import type { VerseKey } from '../content/types.ts'

const seeded = (seed: number) => () => ((seed = (seed * 1103515245 + 12345) % 2 ** 31) / 2 ** 31)

test('shuffle keeps every item', () => {
  const out = shuffle([1, 2, 3, 4, 5], seeded(1))
  assert.deepEqual([...out].sort(), [1, 2, 3, 4, 5])
})

test('pickBalanced splits OT/NT evenly for every level', () => {
  for (const n of [6, 10, 18]) {
    const picked = pickBalanced(PEOPLE, n, seeded(n))
    assert.equal(picked.length, n)
    assert.equal(new Set(picked.map(p => p.key)).size, n)
    assert.equal(picked.filter(p => p.testament === 'OT').length, n / 2)
  }
})

test('deck has enough people of each testament for the challenge level', () => {
  assert.ok(PEOPLE.filter(p => p.testament === 'OT').length >= 9)
  assert.ok(PEOPLE.filter(p => p.testament === 'NT').length >= 9)
})

test('memory game: match, mismatch, ignore third card, finish', () => {
  let s = newGame(['noah', 'ruth'], seeded(3))
  const id = (key: string, side: string) => `${key}-${side}`

  s = flip(s, id('noah', 'a'))
  s = flip(s, id('ruth', 'a'))
  assert.equal(s.tries, 1)
  assert.equal(s.open.length, 2)
  assert.equal(flip(s, id('ruth', 'b')), s, 'third card ignored while two are open')

  s = closeOpen(s)
  s = flip(s, id('noah', 'a'))
  assert.equal(flip(s, id('noah', 'a')), s, 'same card twice ignored')
  s = flip(s, id('noah', 'b'))
  assert.deepEqual(s.matched, ['noah'])
  assert.equal(s.open.length, 0)
  assert.equal(flip(s, id('noah', 'a')), s, 'matched card ignored')
  assert.equal(isDone(s), false)

  s = flip(flip(s, id('ruth', 'a')), id('ruth', 'b'))
  assert.equal(isDone(s), true)
  assert.equal(s.tries, 3)
})

test('verse key answer check', () => {
  const key: VerseKey = {
    question: { ko: '', en: '' },
    choices: [{ ko: '1', en: '1' }, { ko: '2', en: '2', correct: true }],
    hint: { book: 'GEN', chapter: 7, verse: 15 },
  }
  assert.equal(isCorrectChoice(key, 1), true)
  assert.equal(isCorrectChoice(key, 0), false)
  assert.equal(isCorrectChoice(key, 9), false)
})

test('drawVerses puts related verses first', () => {
  const related = [COMMON_VERSES[0]]
  const out = drawVerses(related, COMMON_VERSES.slice(1), 3, seeded(5))
  assert.equal(out.length, 3)
  assert.equal(out[0], related[0])
})

test('formatRef', () => {
  assert.equal(formatRef({ book: 'GEN', chapter: 6 }, 'ko'), '창세기 6장')
  assert.equal(formatRef({ book: 'EXO', chapter: 14, verse: 21, verseEnd: 22 }, 'ko'), '출애굽기 14:21~22')
  assert.equal(formatRef({ book: 'JHN', chapter: 21, verse: 6 }, 'en'), 'John 21:6')
})

test('noah: look-alikes only on the challenge level', () => {
  const easy = pickAnimals(COMMON_ANIMALS, [], 6, seeded(2))
  assert.equal(new Set(easy).size, 6)
  assert.ok(easy.every(k => COMMON_ANIMALS.includes(k)))
  const hard = pickAnimals(COMMON_ANIMALS, LOOKALIKE_ANIMALS, 8, seeded(4))
  assert.equal(new Set(hard).size, 8)
  assert.ok(LOOKALIKE_ANIMALS.every(k => hard.includes(k)))
  assert.ok([...COMMON_ANIMALS, ...LOOKALIKE_ANIMALS].every(k => ANIMALS[k]))
})

test('noah: select, let go, mismatch, pair, full ark', () => {
  let s = newField(['lion', 'goat'], seeded(7))
  let e
  ;[s, e] = choose(s, 'lion-a')
  assert.equal(e, 'select')
  ;[s, e] = choose(s, 'lion-a')
  assert.equal(e, 'deselect')
  assert.equal(s.selected, null)
  ;[s, e] = choose(s, 'lion-a')
  ;[s, e] = choose(s, 'goat-b')
  assert.equal(e, 'mismatch')
  assert.equal(s.selected, null, 'a wrong animal lets go of the selection')
  ;[s, e] = choose(s, 'lion-b')
  ;[s, e] = choose(s, 'lion-a')
  assert.equal(e, 'pair')
  assert.deepEqual(s.ark, ['lion'])
  assert.equal(choose(s, 'lion-a')[1], 'none', 'animals in the ark cannot be picked')
  assert.equal(arkFull(s), false)
  ;[s] = choose(s, 'goat-a')
  ;[s] = choose(s, 'goat-b')
  assert.equal(arkFull(s), true)
})

test('red sea: water and edges block, paths and shores do not', () => {
  const m = parseMap(['=~.', 'S..'])
  assert.equal(m.start, 3)
  assert.deepEqual(m.goals, [2, 5])
  assert.equal(move(m, 3, 'up'), 0, 'shore')
  assert.equal(move(m, 3, 'left'), null, 'edge')
  assert.equal(move(m, 0, 'right'), null, 'water')
  assert.equal(move(m, 3, 'right'), 4)
  assert.throws(() => parseMap(['==', '=']))
})

test('red sea: every level map is solvable and matches its description', () => {
  const counts = (lines: string[]) => {
    const m = parseMap(lines)
    const sea = m.cells.map((_, i) => i).filter(i => m.cells[i] === '.')
    return {
      m,
      forks: sea.filter(i => neighbors(m, i).length >= 3).length,
      deadEnds: sea.filter(i => neighbors(m, i).length === 1).length,
    }
  }
  const expected = { toddler: [0, 0], elementary: [2, 0], challenge: [4, 4] }
  for (const [level, { map }] of Object.entries(RED_SEA_LEVELS)) {
    const { m, forks, deadEnds } = counts(map)
    assert.ok(m.cols <= 9 && m.rows <= 5, level + ' fits 9x5')
    const dist = distances(m)
    assert.ok(m.cells.every((ch, i) => ch === '~' || dist[i] < Infinity), level + ': every dry cell reaches the far shore')
    assert.deepEqual([forks, deadEnds], expected[level as keyof typeof expected], level)
  }
})

test('red sea: shortest path, and the cloud leads back out of a dead end', () => {
  const toddler = parseMap(RED_SEA_LEVELS.toddler.map)
  assert.equal(pathToGoal(toddler, toddler.start).length, 8)
  assert.equal(cloudCell(toddler, toddler.start, 1), toddler.start + 1)
  assert.equal(cloudCell(toddler, toddler.goals[2], 1), null, 'no cloud on the far shore')

  const m = parseMap(RED_SEA_LEVELS.challenge.map)
  const at = (r: number, c: number) => r * m.cols + c
  assert.equal(pathToGoal(m, m.start).length, 14)
  // (4,3) is a dead end: the route goes back (4,2) -> (3,2) -> (2,2)
  assert.deepEqual(pathToGoal(m, at(4, 3)).slice(0, 3), [at(4, 2), at(3, 2), at(2, 2)])
  assert.equal(cloudCell(m, at(4, 3), 3), at(2, 2))
  assert.equal(cloudCell(m, at(4, 7), 3), at(4, 8), 'cloud stops at the shore when it is closer')
})

test('lost sheep: scenes parse, every level has enough hiding places, wide fields are twice as wide', () => {
  for (const [level, { scenes, wide }] of Object.entries(LOST_SHEEP_LEVELS)) {
    for (const lines of scenes) {
      const s = parseScene(lines)
      assert.equal(s.cols, wide ? 12 : 6, level)
      assert.ok(s.spots.length >= (wide ? 10 : 4), level + ' has enough hiding places')
      assert.ok(s.spots.every(i => HIDING_PLACES[s.cells[i]]), level + ' uses only known hiding places')
    }
  }
  assert.deepEqual(LOST_SHEEP_LEVELS.toddler.scenes.length, 1)
  assert.deepEqual(LOST_SHEEP_LEVELS.elementary.scenes.length, 2)
  assert.deepEqual(LOST_SHEEP_LEVELS.challenge.scenes.length, 3)
  assert.throws(() => parseScene(['..', '.']))
})

test('lost sheep: the sheep always hides behind a hiding place, and each one gets used', () => {
  const s = parseScene(LOST_SHEEP_LEVELS.elementary.scenes[1])
  const rand = seeded(9)
  const seen = new Set<number>()
  for (let k = 0; k < 500; k++) {
    const at = hideSheep(s, rand)
    assert.ok(s.spots.includes(at))
    seen.add(at)
  }
  assert.equal(seen.size, s.spots.length)
  assert.equal(hideSheep(s, () => 0.9999), s.spots.at(-1))
})

test('lost sheep: only the sheep\'s place shows a clue; misses are remembered once', () => {
  const s = parseScene(LOST_SHEEP_LEVELS.toddler.scenes[0])
  const [a, b] = s.spots
  assert.equal(clueAt(a, a, 'wool'), 'wool')
  assert.equal(clueAt(a, a, 'peek'), 'peek')
  assert.equal(s.spots.filter(i => clueAt(i, a, 'wool')).length, 1)

  let looked: number[] = []
  let e
  ;[looked, e] = look(looked, b, a)
  assert.equal(e, 'miss')
  ;[looked, e] = look(looked, b, a)
  assert.deepEqual(looked, [b], 'looking twice is still one place')
  ;[looked, e] = look(looked, a, a)
  assert.equal(e, 'found')
})
