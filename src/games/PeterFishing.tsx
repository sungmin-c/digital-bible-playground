import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { Lang, Level } from '../content/types.ts'
import { EMPTY_CASTS, PETER_FINISH, PETER_KEYS, PETER_LEVELS, PETER_PICS, PETER_VERSES } from '../content/peterFishing.ts'
import { CALL_MS, PAUSE_MS } from '../config.ts'
import { STR, fmt } from '../i18n.ts'
import { play } from '../sound.ts'
import { Pic, imageUrl } from '../components/Pic.tsx'
import { VerseKey } from '../components/VerseKey.tsx'
import { Finish, FinishVerse } from '../components/Finish.tsx'

type Props = { lang: Lang; level: Level; onAgain: () => void; onHome: () => void }
// night: empty casts -> call: dawn, Jesus speaks -> key -> cast: right side -> pull -> landed -> (challenge) count -> done
type Phase = 'night' | 'call' | 'key' | 'cast' | 'pull' | 'landed' | 'count' | 'done'

// Where the net floats, in % of the scene width. The shore is on the left, the boat in the middle.
const NET_LEFT = 32 // empty casts
const NET_RIGHT_FAR = 86 // the full net, before the first pull
const NET_RIGHT_NEAR = 64 // the full net, after the last pull
const NET_SHORE = 9

export function PeterFishing({ lang, level, onAgain, onHome }: Props) {
  const t = STR[lang]
  const { pulls, countKey } = PETER_LEVELS[level]
  const [phase, setPhase] = useState<Phase>('night')
  const [casts, setCasts] = useState(0)
  const [casting, setCasting] = useState(false)
  const [pulled, setPulled] = useState(0)
  const actionRef = useRef<HTMLButtonElement>(null)

  // An empty cast: the net drops, comes back with nothing. After the third, dawn and Jesus on the shore.
  useEffect(() => {
    if (!casting) return
    const id = setTimeout(() => {
      setCasting(false)
      setCasts(casts + 1)
      if (casts + 1 >= EMPTY_CASTS) setPhase('call')
    }, PAUSE_MS)
    return () => clearTimeout(id)
  }, [casting, casts])

  useEffect(() => {
    if (phase !== 'call' && phase !== 'landed') return
    const id = phase === 'call'
      ? setTimeout(() => setPhase('key'), CALL_MS)
      : setTimeout(() => { if (countKey) setPhase('count'); else { setPhase('done'); play('done') } }, PAUSE_MS)
    return () => clearTimeout(id)
  }, [phase, countKey])

  // Back from the verse key: the one action button is where keyboard users continue.
  useEffect(() => { if (phase === 'cast') actionRef.current?.focus() }, [phase])

  // One button that changes job, so focus stays on it. Waiting phases ignore presses instead of disabling it
  // (a disabled button drops keyboard focus).
  const busy = casting || phase === 'call' || phase === 'landed'
  const act = () => {
    if (busy) return
    if (phase === 'night') { setCasting(true); play('flip') }
    else if (phase === 'cast') { setPhase('pull'); play('match') }
    else if (phase === 'pull') {
      setPulled(pulled + 1)
      if (pulled + 1 < pulls) play('flip')
      else { setPhase('landed'); play('match') }
    }
  }

  if (phase === 'done') {
    return (
      <Finish lang={lang} level={level} related={PETER_VERSES} onAgain={onAgain} onHome={onHome}>
        <FinishVerse lang={lang} verse={PETER_FINISH} icon={PETER_PICS.fish} src={imageUrl('peter-fishing/fish')} />
      </Finish>
    )
  }
  if (phase === 'key') return <VerseKey data={PETER_KEYS[0]} lang={lang} level={level} onSolved={() => setPhase('cast')} />
  if (phase === 'count') {
    return <VerseKey data={PETER_KEYS[1]} lang={lang} level={level} onSolved={() => { setPhase('done'); play('done') }} />
  }

  const dawn = phase !== 'night'
  const full = phase === 'pull' || phase === 'landed'
  const netX = casting ? NET_LEFT
    : phase === 'landed' ? NET_SHORE
    : full ? NET_RIGHT_FAR - (NET_RIGHT_FAR - NET_RIGHT_NEAR) * (pulled / pulls)
    : null
  // The catch grows as the net comes in: 2 fish to start, 8 at most so they fit in the net.
  const fish = full ? 2 + Math.ceil((pulled * 6) / pulls) : 0

  const bar = phase === 'cast' ? t.castRightHow : full ? t.pullHow : t.peterHow
  const status = phase === 'call' ? t.otherSide
    : phase === 'landed' ? t.landed
    : phase === 'pull' ? fmt(t.pulled, { n: pulled, total: pulls })
    : casts > 0 && !casting ? t.emptyNet
    : ''
  const label = phase === 'cast' ? t.castRight : full ? t.pull : t.castNet

  return (
    <section className="peter">
      <p className="game-bar">{bar}</p>
      <div className="lake" role="img" aria-label={t.lake} data-dawn={dawn || undefined}>
        <span className="shore" />
        {dawn && (
          <span className="jesus">
            {phase === 'call' && <span className="bubble" aria-hidden="true">{t.otherSide}</span>}
            <Pic src={imageUrl('peter-fishing/jesus')} icon={PETER_PICS.jesus} label="" />
            <span className="fire"><Pic src={imageUrl('peter-fishing/fire')} icon={PETER_PICS.fire} label="" /></span>
          </span>
        )}
        <span className="boat">
          <Pic src={imageUrl('peter-fishing/boat')} icon={PETER_PICS.boat} label="" />
        </span>
        {netX != null && (
          <span className="net" data-casting={casting || undefined} style={{ '--x': `${netX}%` } as CSSProperties}>
            <Pic src={imageUrl('peter-fishing/net')} icon={PETER_PICS.net} label="" />
            {fish > 0 && (
              <span className="catch">
                {Array.from({ length: fish }, (_, i) => (
                  <Pic key={i} src={imageUrl('peter-fishing/fish')} icon={PETER_PICS.fish} label="" />
                ))}
              </span>
            )}
          </span>
        )}
      </div>
      <p role="status" className="peter-status">{status}</p>
      {full && <progress className="pull-progress" value={pulled} max={pulls} aria-label={fmt(t.pulled, { n: pulled, total: pulls })} />}
      <button
        ref={actionRef}
        className="btn btn-accent peter-action"
        aria-disabled={busy || undefined}
        onClick={act}
      >
        {label}
      </button>
    </section>
  )
}
