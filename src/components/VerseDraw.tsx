import { useState } from 'react'
import type { Lang, VerseCard } from '../content/types.ts'
import { formatRef } from '../content/books.ts'
import { COMMON_VERSES } from '../content/verses.ts'
import { drawVerses } from '../logic/common.ts'
import { STR, fmt } from '../i18n.ts'

// Replaces the slot machine: pick one of three face-down cards. Every card is an equal reward.
export function VerseDraw({ lang, related = [], onDrawn }: { lang: Lang; related?: VerseCard[]; onDrawn: () => void }) {
  const t = STR[lang]
  const [cards] = useState(() => drawVerses(related, COMMON_VERSES))
  const [picked, setPicked] = useState<number | null>(null)

  const pick = (i: number) => {
    if (picked != null) return
    setPicked(i)
    onDrawn()
  }

  return (
    <section className="verse-draw" aria-labelledby="vd-title">
      <h3 id="vd-title">{t.drawTitle}</h3>
      {picked == null && <p className="muted">{t.drawHint}</p>}
      <div className="draw-row">
        {cards.map((c, i) =>
          picked === i ? (
            <div key={i} className="verse-card is-open" role="status">
              <strong className="ref">{formatRef(c.ref, lang)}</strong>
              <p>{c.line[lang]}</p>
              <small>{t.findInBible}</small>
            </div>
          ) : (
            <button key={i} className="verse-card" onClick={() => pick(i)} hidden={picked != null} aria-label={fmt(t.card, { n: i + 1 })}>
              <span aria-hidden="true">?</span>
            </button>
          ),
        )}
      </div>
    </section>
  )
}
