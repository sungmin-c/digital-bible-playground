import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { Lang, Level } from '../content/types.ts'
import { RED_SEA_FINISH, RED_SEA_KEYS, RED_SEA_LEVELS, RED_SEA_PICS, RED_SEA_VERSES } from '../content/redSea.ts'
import { parseMap, move, distances, cloudCell, type Dir } from '../logic/redSea.ts'
import { PART_SEA_MS, PAUSE_MS } from '../config.ts'
import { STR } from '../i18n.ts'
import { play } from '../sound.ts'
import { Pic, imageUrl } from '../components/Pic.tsx'
import { VerseKey } from '../components/VerseKey.tsx'
import { Finish, FinishVerse } from '../components/Finish.tsx'

type Props = { lang: Lang; level: Level; onAgain: () => void; onHome: () => void }
type Phase = 'closed' | 'parting' | 'key' | 'walk' | 'arrived' | 'done'

const ARROW_KEYS: Record<string, Dir> = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' }
const ARROWS: Record<Dir, string> = { up: '↑', down: '↓', left: '←', right: '→' }
const PAD: Dir[] = ['up', 'left', 'right', 'down']

export function RedSea({ lang, level, onAgain, onHome }: Props) {
  const t = STR[lang]
  const { cloudAhead, keys } = RED_SEA_LEVELS[level]
  const [{ map, dist }] = useState(() => {
    const map = parseMap(RED_SEA_LEVELS[level].map)
    return { map, dist: distances(map) }
  })
  const [phase, setPhase] = useState<Phase>('closed')
  const [pos, setPos] = useState(map.start)
  const [solved, setSolved] = useState(0) // verse keys answered so far
  const [bump, setBump] = useState(0) // walked into water n times in a row (restarts the shake)
  const gameRef = useRef<HTMLElement>(null)

  // Parting: the water draws back, the cloud appears, then the first verse key. Arriving: a beat on the far shore.
  useEffect(() => {
    if (phase !== 'parting' && phase !== 'arrived') return
    const id = phase === 'parting'
      ? setTimeout(() => setPhase('key'), PART_SEA_MS + PAUSE_MS)
      : setTimeout(() => { setPhase('done'); play('done') }, PAUSE_MS)
    return () => clearTimeout(id)
  }, [phase])

  // Back from a verse key: focus the game so Tab reaches the arrow buttons (arrow keys work anywhere).
  useEffect(() => { if (phase === 'walk') gameRef.current?.focus() }, [phase])

  const go = (dir: Dir) => {
    const next = move(map, pos, dir)
    if (next == null) return setBump(b => b + 1)
    setPos(next)
    setBump(0)
    if (map.goals.includes(next)) setPhase('arrived')
    else if (solved < keys && dist[next] <= dist[map.start] / 2) setPhase('key')
  }

  useEffect(() => {
    if (phase !== 'walk') return
    const onKey = (e: KeyboardEvent) => {
      const dir = ARROW_KEYS[e.key]
      if (!dir) return
      e.preventDefault()
      go(dir)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [phase, pos, solved]) // all that `go` reads besides values that never change

  if (phase === 'done') {
    return (
      <Finish lang={lang} level={level} related={RED_SEA_VERSES} onAgain={onAgain} onHome={onHome}>
        <FinishVerse lang={lang} verse={RED_SEA_FINISH} />
      </Finish>
    )
  }

  if (phase === 'key') {
    return <VerseKey data={RED_SEA_KEYS[solved]} lang={lang} level={level} onSolved={() => { setSolved(solved + 1); setPhase('walk') }} />
  }

  const parted = phase !== 'closed'
  const cloud = parted ? cloudCell(map, pos, cloudAhead, dist) : null

  return (
    <section className="red-sea" ref={gameRef} tabIndex={-1}>
      <p className="game-bar">{parted ? t.walkHow : t.seaHow}</p>
      <div className="sea-layout">
        <div
          className="sea"
          role="img"
          aria-label={t.seaMap}
          data-phase={phase}
          style={{ '--cols': map.cols, '--rows': map.rows } as CSSProperties}
        >
          {map.cells.map((ch, i) => (
            <span key={i} className="cell" data-kind={ch === '~' ? 'water' : ch === '.' ? 'path' : 'shore'}>
              {i === pos && (
                <span key={bump} className="who" data-bump={bump > 0 || undefined}>
                  <Pic src={imageUrl('red-sea/people')} icon={RED_SEA_PICS.people} label="" />
                </span>
              )}
              {i === cloud && (
                <span className="cloud">
                  <Pic src={imageUrl('red-sea/cloud')} icon={RED_SEA_PICS.cloud} label="" />
                </span>
              )}
            </span>
          ))}
        </div>
        {parted ? (
          <div className="pad">
            {PAD.map(d => (
              <button key={d} className={`pad-btn pad-${d}`} aria-label={t[d]} disabled={phase !== 'walk'} onClick={() => go(d)}>
                <span aria-hidden="true">{ARROWS[d]}</span>
              </button>
            ))}
          </div>
        ) : (
          <button className="btn btn-accent moses" onClick={() => { setPhase('parting'); play('match') }}>
            <Pic src={imageUrl('red-sea/moses')} icon={RED_SEA_PICS.moses} label="" />
            <span>{t.moses}</span>
          </button>
        )}
      </div>
    </section>
  )
}
