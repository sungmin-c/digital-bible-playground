import { useEffect, useState, type CSSProperties } from 'react'
import type { Lang, Level, Person } from '../content/types.ts'
import { PEOPLE } from '../content/people.ts'
import { formatRef } from '../content/books.ts'
import { pickBalanced, newGame, flip, closeOpen, isDone } from '../logic/memory.ts'
import { MATCH_FLASH_MS, MISMATCH_MS } from '../config.ts'
import { STR, fmt } from '../i18n.ts'
import { play } from '../sound.ts'
import { load, save } from '../storage.ts'
import { Pic, imageUrl } from '../components/Pic.tsx'
import { Finish } from '../components/Finish.tsx'

export const MEMORY_LEVELS: Record<Level, { pairs: number; cols: number; rows: number }> = {
  toddler: { pairs: 6, cols: 4, rows: 3 },
  elementary: { pairs: 10, cols: 5, rows: 4 },
  challenge: { pairs: 18, cols: 6, rows: 6 },
}

export const bestKey = (level: Level) => `best:memory:${level}`

type Props = { lang: Lang; level: Level; onAgain: () => void; onHome: () => void }

export function MemoryGame({ lang, level, onAgain, onHome }: Props) {
  const t = STR[lang]
  const { pairs, cols, rows } = MEMORY_LEVELS[level]
  const [people] = useState(() => pickBalanced(PEOPLE, pairs))
  const [game, setGame] = useState(() => newGame(people.map(p => p.key)))
  const [flash, setFlash] = useState<Person | null>(null)
  const [result, setResult] = useState<{ person: Person; best: number | null; isNewBest: boolean } | null>(null)
  const byKey = (key: string) => people.find(p => p.key === key)!

  // Two different cards: leave them open briefly, then turn them back.
  useEffect(() => {
    if (game.open.length !== 2) return
    const id = setTimeout(() => setGame(closeOpen), MISMATCH_MS)
    return () => clearTimeout(id)
  }, [game.open])

  useEffect(() => {
    if (!flash) return
    const id = setTimeout(() => setFlash(null), MATCH_FLASH_MS)
    return () => clearTimeout(id)
  }, [flash])

  useEffect(() => {
    if (!isDone(game)) return
    const id = setTimeout(() => {
      const best = load<number | null>(bestKey(level), null)
      const isNewBest = best == null || game.tries < best
      if (isNewBest) save(bestKey(level), game.tries)
      setResult({ person: people[Math.floor(Math.random() * people.length)], best: isNewBest ? game.tries : best, isNewBest })
      play('done')
    }, MATCH_FLASH_MS)
    return () => clearTimeout(id)
  }, [game, level, people])

  const onFlip = (id: string) => {
    const next = flip(game, id)
    if (next === game) return
    if (next.matched.length > game.matched.length) {
      setFlash(byKey(next.matched[next.matched.length - 1]))
      play('match')
    } else play('flip')
    setGame(next)
  }

  if (result) {
    const p = result.person
    return (
      <Finish lang={lang} level={level} onAgain={onAgain} onHome={onHome}>
        <p className="muted">
          {fmt(t.tries, { n: game.tries })}
          {' · '}
          {result.isNewBest ? t.newBest : fmt(t.best, { n: result.best! })}
        </p>
        <div className="story-pointer">
          <Pic src={imageUrl(`memory/${p.key}`)} icon={p.icon} label="" />
          <div>
            <p>{t.findStory}</p>
            <strong>{p[lang]} · {formatRef(p.ref, lang)}</strong>
          </div>
        </div>
      </Finish>
    )
  }

  return (
    <section className="memory">
      <p className="game-bar">
        <span>{fmt(t.found, { n: game.matched.length, total: pairs })}</span>
        <span>{fmt(t.tries, { n: game.tries })}</span>
      </p>
      <div className="card-grid" data-level={level} style={{ '--cols': cols, '--rows': rows } as CSSProperties}>
        {game.cards.map((card, i) => {
          const p = byKey(card.key)
          const isMatched = game.matched.includes(card.key)
          const faceUp = isMatched || game.open.includes(card.id)
          const tag = t[p.testament]
          return (
            <button
              key={card.id}
              className="card"
              data-state={isMatched ? 'matched' : faceUp ? 'open' : 'hidden'}
              aria-label={faceUp ? `${p[lang]}, ${tag}${isMatched ? ', ' + t.matched : ''}` : fmt(t.card, { n: i + 1 })}
              aria-disabled={isMatched || undefined}
              onClick={() => onFlip(card.id)}
            >
              <span className="card-inner" aria-hidden="true">
                <span className="card-back">?</span>
                <span className="card-front">
                  <span className={`tag tag-${p.testament}`}>{tag}</span>
                  <Pic src={imageUrl(`memory/${p.key}`)} icon={p.icon} label="" />
                  <span className="card-name">{p[lang]}</span>
                </span>
              </span>
            </button>
          )
        })}
      </div>
      <p className="flash" role="status">
        {flash && <>{flash.icon} <strong>{flash[lang]}</strong> · {formatRef(flash.ref, lang)}</>}
      </p>
    </section>
  )
}
