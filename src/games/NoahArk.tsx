import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { Lang, Level } from '../content/types.ts'
import { ANIMALS, COMMON_ANIMALS, LOOKALIKE_ANIMALS, NOAH_FINISH, NOAH_KEY, NOAH_LEVELS, NOAH_PICS, NOAH_VERSES } from '../content/noahArk.ts'
import { pickAnimals, newField, choose, arkFull } from '../logic/noahArk.ts'
import { PAUSE_MS, SHAKE_MS } from '../config.ts'
import { STR, fmt } from '../i18n.ts'
import { play } from '../sound.ts'
import { Pic, imageUrl } from '../components/Pic.tsx'
import { VerseKey } from '../components/VerseKey.tsx'
import { Finish, FinishVerse } from '../components/Finish.tsx'

type Props = { lang: Lang; level: Level; onAgain: () => void; onHome: () => void }
const COLS = 4

export function NoahArk({ lang, level, onAgain, onHome }: Props) {
  const t = STR[lang]
  const { pairs, lookalikes } = NOAH_LEVELS[level]
  const [field, setField] = useState(() => newField(pickAnimals(COMMON_ANIMALS, lookalikes ? LOOKALIKE_ANIMALS : [], pairs)))
  const [shake, setShake] = useState<string[]>([])
  const [verseKey, setVerseKey] = useState<'waiting' | 'open' | 'solved'>('waiting')
  const [finished, setFinished] = useState(false)
  const fieldRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!shake.length) return
    const id = setTimeout(() => setShake([]), SHAKE_MS)
    return () => clearTimeout(id)
  }, [shake])

  // Half the pairs are in: after a short pause the verse key takes the game's place.
  useEffect(() => {
    if (verseKey !== 'waiting' || field.ark.length < pairs / 2) return
    const id = setTimeout(() => setVerseKey('open'), PAUSE_MS)
    return () => clearTimeout(id)
  }, [field.ark.length, pairs, verseKey])

  // Back from the verse key: return focus to the field so Tab continues with the animals.
  useEffect(() => { if (verseKey === 'solved') fieldRef.current?.focus() }, [verseKey])

  useEffect(() => {
    if (!arkFull(field) || verseKey !== 'solved') return
    const id = setTimeout(() => { setFinished(true); play('done') }, PAUSE_MS)
    return () => clearTimeout(id)
  }, [field, verseKey])

  const onPick = (id: string) => {
    const [next, event] = choose(field, id)
    if (event === 'mismatch') setShake([field.selected!, id])
    if (event === 'select') play('flip')
    if (event === 'pair') play('match')
    setField(next)
  }

  if (finished) {
    return (
      <Finish lang={lang} level={level} related={NOAH_VERSES} onAgain={onAgain} onHome={onHome}>
        <FinishVerse lang={lang} verse={NOAH_FINISH} icon={NOAH_PICS.rainbow} src={imageUrl('noah-ark/rainbow')} />
      </Finish>
    )
  }

  if (verseKey === 'open') return <VerseKey data={NOAH_KEY} lang={lang} level={level} onSolved={() => setVerseKey('solved')} />

  return (
    <section className="noah" ref={fieldRef} tabIndex={-1}>
      <p className="game-bar">{t.noahHow}</p>
      <div className="noah-layout">
        <div className="field" style={{ '--cols': COLS, '--rows': Math.ceil(field.cards.length / COLS) } as CSSProperties}>
          {field.cards.map(card => {
            // A pair that went into the ark leaves an empty spot, so the other animals don't jump around.
            if (field.ark.includes(card.key)) return <span key={card.id} className="slot" />
            const a = ANIMALS[card.key]
            const selected = field.selected === card.id
            return (
              <button
                key={card.id}
                className="animal"
                aria-pressed={selected}
                data-shake={shake.includes(card.id) || undefined}
                onClick={() => onPick(card.id)}
              >
                {selected && <span className="check" aria-hidden="true">✓</span>}
                <Pic src={imageUrl(`noah-ark/${card.key}`)} icon={a.icon} label="" />
                <span className="animal-name">{a[lang]}</span>
              </button>
            )
          })}
        </div>
        <aside className="ark" aria-labelledby="ark-title">
          <div className="ark-head">
            <Pic src={imageUrl('noah-ark/ark')} icon={NOAH_PICS.ark} label="" />
            <h2 id="ark-title">{t.ark}</h2>
          </div>
          <p role="status" className="ark-count">{fmt(t.inArk, { n: field.ark.length, total: pairs })}</p>
          <ul className="ark-pairs">
            {field.ark.map(key => (
              <li key={key}>
                <span className="ark-pair" aria-hidden="true">
                  <Pic src={imageUrl(`noah-ark/${key}`)} icon={ANIMALS[key].icon} label="" />
                  <Pic src={imageUrl(`noah-ark/${key}`)} icon={ANIMALS[key].icon} label="" />
                </span>
                {ANIMALS[key][lang]}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
