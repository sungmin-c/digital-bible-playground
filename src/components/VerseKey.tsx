import { useState } from 'react'
import type { Lang, Level, VerseKey as VerseKeyData } from '../content/types.ts'
import { formatRef } from '../content/books.ts'
import { isCorrectChoice } from '../logic/common.ts'
import { STR } from '../i18n.ts'
import { Pic, imageUrl } from './Pic.tsx'

// A question whose answer is in a Bible verse. Wrong answers cost nothing; the hint shows the reference to look up.
export function VerseKey({ data, lang, level, onSolved }: { data: VerseKeyData; lang: Lang; level: Level; onSolved: () => void }) {
  const t = STR[lang]
  const [wrong, setWrong] = useState<number[]>([])
  const [solved, setSolved] = useState(false)
  const [hint, setHint] = useState(false)

  const choose = (i: number) => {
    if (solved) return
    if (isCorrectChoice(data, i)) setSolved(true)
    else if (!wrong.includes(i)) setWrong([...wrong, i])
  }

  return (
    <section className="panel verse-key" aria-labelledby="vk-q">
      <h2 id="vk-q">{data.question[lang]}</h2>
      <div className="choices">
        {data.choices.map((c, i) => {
          const isWrong = wrong.includes(i)
          const isRight = solved && c.correct
          // autoFocus: the key replaces the game screen, so keyboard users start on the first choice.
          return (
            <button key={i} className="choice" data-state={isRight ? 'right' : isWrong ? 'wrong' : undefined} onClick={() => choose(i)} autoFocus={i === 0}>
              {c.icon && <Pic src={c.image && imageUrl(c.image)} icon={c.icon} label="" />}
              <span>{c[lang]}</span>
              {isWrong && <small>{t.tryAgain}</small>}
              {isRight && <small>{t.correct}</small>}
            </button>
          )
        })}
      </div>
      <p role="status" className="vk-status">{solved ? t.correct : wrong.length ? t.tryAgain : ''}</p>
      {solved ? (
        // key: without it React reuses the hint <button> node and autoFocus never runs.
        <button key="next" className="btn btn-accent" onClick={onSolved} autoFocus>{t.next}</button>
      ) : hint ? (
        <p className="hint">
          <span>{t.hintLook}</span>
          <strong>{formatRef(data.hint, lang)}</strong>
          {level === 'toddler' && <span>{t.hintToddler}</span>}
        </p>
      ) : (
        <button className="btn" onClick={() => setHint(true)}>{t.hint}</button>
      )}
    </section>
  )
}
