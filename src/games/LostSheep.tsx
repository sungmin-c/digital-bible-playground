import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { Lang, Level } from '../content/types.ts'
import { HIDING_PLACES, LOST_SHEEP_FINISH, LOST_SHEEP_KEY, LOST_SHEEP_LEVELS, LOST_SHEEP_PICS, LOST_SHEEP_VERSES } from '../content/lostSheep.ts'
import { parseScene, hideSheep, clueAt, look } from '../logic/lostSheep.ts'
import { NOT_HERE_MS, PAUSE_MS } from '../config.ts'
import { STR, fmt } from '../i18n.ts'
import { play } from '../sound.ts'
import { Pic, imageUrl } from '../components/Pic.tsx'
import { VerseKey } from '../components/VerseKey.tsx'
import { Finish, FinishVerse } from '../components/Finish.tsx'

type Props = { lang: Lang; level: Level; onAgain: () => void; onHome: () => void }
type Phase = 'search' | 'found' | 'key' | 'done'

const newScene = (lines: string[]) => {
  const scene = parseScene(lines)
  return { scene, sheepAt: hideSheep(scene) }
}

export function LostSheep({ lang, level, onAgain, onHome }: Props) {
  const t = STR[lang]
  const { scenes, clue, wide } = LOST_SHEEP_LEVELS[level]
  const [index, setIndex] = useState(0)
  const [{ scene, sheepAt }, setField] = useState(() => newScene(scenes[0]))
  const [looked, setLooked] = useState<number[]>([])
  const [miss, setMiss] = useState<{ spot: number; n: number } | null>(null) // n restarts the shake on repeat taps
  const [phase, setPhase] = useState<Phase>('search')
  const [keySolved, setKeySolved] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const pastureRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!miss) return
    const id = setTimeout(() => setMiss(null), NOT_HERE_MS)
    return () => clearTimeout(id)
  }, [miss])

  const nextScene = () => {
    if (index + 1 >= scenes.length) { setPhase('done'); play('done'); return }
    setIndex(index + 1)
    setField(newScene(scenes[index + 1]))
    setLooked([])
    setPhase('search')
  }

  // Found: a beat to see the sheep, then the verse key (after the first sheep only), then the next field.
  useEffect(() => {
    if (phase !== 'found') return
    const id = setTimeout(() => (keySolved ? nextScene() : setPhase('key')), PAUSE_MS)
    return () => clearTimeout(id)
  }, [phase])

  // A new field, or back from the verse key: focus the field so Tab starts at its first hiding place.
  useEffect(() => { if (phase === 'search' && (index > 0 || keySolved)) sectionRef.current?.focus() }, [phase, index])

  const onLook = (spot: number) => {
    if (phase !== 'search') return
    const [next, event] = look(looked, spot, sheepAt)
    setLooked(next)
    if (event === 'found') { setMiss(null); setPhase('found'); play('match') }
    else setMiss({ spot, n: (miss?.n ?? 0) + 1 })
  }

  // Slide the wide field by half a screen. Smoothness comes from CSS, which reduced-motion turns off.
  const slide = (dir: -1 | 1) => {
    const el = pastureRef.current
    if (el) el.scrollBy({ left: (dir * el.clientWidth) / 2 })
  }

  if (phase === 'done') {
    return (
      <Finish lang={lang} level={level} related={LOST_SHEEP_VERSES} onAgain={onAgain} onHome={onHome}>
        <FinishVerse lang={lang} verse={LOST_SHEEP_FINISH} icon={LOST_SHEEP_PICS.shepherd} src={imageUrl('lost-sheep/shepherd')} />
      </Finish>
    )
  }
  if (phase === 'key') return <VerseKey data={LOST_SHEEP_KEY} lang={lang} level={level} onSolved={() => { setKeySolved(true); nextScene() }} />

  const found = index + (phase === 'found' ? 1 : 0)
  const status = phase === 'found' ? t.foundSheep : miss ? t.notHere : ''
  const sheep = <Pic src={imageUrl('lost-sheep/sheep')} icon={LOST_SHEEP_PICS.sheep} label="" />

  return (
    <section className="lost-sheep" ref={sectionRef} tabIndex={-1}>
      <p className="game-bar">
        <span>{t.sheepHow}</span>
        <span>{fmt(t.sheepFound, { n: found, total: scenes.length })}</span>
      </p>
      <div className="pasture-wrap" data-wide={wide || undefined}>
        {wide && <button className="btn slide-btn slide-left" aria-label={t.seeLeft} onClick={() => slide(-1)}><span aria-hidden="true">◀</span></button>}
        <div className="pasture" ref={pastureRef} key={index} role="group" aria-label={t.pasture}>
          <div className="meadow" style={{ '--cols': scene.cols, '--rows': scene.rows } as CSSProperties}>
            {scene.cells.map((ch, i) => {
              const place = HIDING_PLACES[ch]
              if (!place) return <span key={i} />
              const isSheep = phase === 'found' && i === sheepAt
              const c = phase === 'search' ? clueAt(i, sheepAt, clue) : null
              const name = [place[lang], isSheep ? t.foundSheep : c === 'peek' ? t.cluePeek : c === 'wool' ? t.clueWool : null,
                looked.includes(i) ? t.looked : null].filter(Boolean).join(', ')
              return (
                <button
                  key={i}
                  className="spot"
                  aria-label={name}
                  data-looked={looked.includes(i) || undefined}
                  data-found={isSheep || undefined}
                  onClick={() => onLook(i)}
                >
                  {c === 'peek' && <span className="peek">{sheep}</span>}
                  {isSheep ? <span className="found-sheep">{sheep}</span> : (
                    <span key={miss?.spot === i ? miss.n : 0} className="place" data-shake={miss?.spot === i || undefined}>
                      <Pic src={imageUrl(place.image)} icon={place.icon} label="" />
                    </span>
                  )}
                  {c === 'wool' && <span className="wool"><Pic src={imageUrl('lost-sheep/wool')} icon={LOST_SHEEP_PICS.wool} label="" /></span>}
                  {miss?.spot === i && <span className="bubble" aria-hidden="true">{t.notHere}</span>}
                </button>
              )
            })}
          </div>
        </div>
        {wide && <button className="btn slide-btn slide-right" aria-label={t.seeRight} onClick={() => slide(1)}><span aria-hidden="true">▶</span></button>}
      </div>
      <p role="status" className="sheep-status">{status}</p>
    </section>
  )
}
