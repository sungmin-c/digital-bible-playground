import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { Lang, Level, VerseCard } from '../content/types.ts'
import { formatRef } from '../content/books.ts'
import { STR } from '../i18n.ts'
import { Pic } from './Pic.tsx'
import { VerseDraw } from './VerseDraw.tsx'
import { EventReward } from './EventReward.tsx'

type Props = { lang: Lang; level: Level; related?: VerseCard[]; onAgain: () => void; onHome: () => void; children: ReactNode }

// End screen shared by every game: the game's own message, the verse-card draw, then (festival mode) the talent screen.
export function Finish({ lang, level, related, onAgain, onHome, children }: Props) {
  const t = STR[lang]
  const [drawn, setDrawn] = useState(false)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const againRef = useRef<HTMLButtonElement>(null)

  // The game screen is gone, so keyboard and screen-reader users would otherwise land back at the header.
  useEffect(() => { titleRef.current?.focus() }, [])

  // After the verse card is picked, bring the reward and buttons on screen (the child shows it to a teacher).
  useEffect(() => {
    if (!drawn) return
    againRef.current?.scrollIntoView({ block: 'end' })
    againRef.current?.focus({ preventScroll: true })
  }, [drawn])

  return (
    <section className="panel finish">
      <h2 ref={titleRef} tabIndex={-1}>{t.done}</h2>
      {children}
      <VerseDraw lang={lang} related={related} onDrawn={() => setDrawn(true)} />
      {drawn && (
        <>
          <EventReward lang={lang} level={level} />
          <div className="actions">
            <button ref={againRef} className="btn btn-primary" onClick={onAgain}>{t.again}</button>
            <button className="btn" onClick={onHome}>{t.home}</button>
          </div>
        </>
      )}
    </section>
  )
}

// The game's closing verse, e.g. "God keeps his promises · Genesis 9:13".
export function FinishVerse({ lang, verse, icon, src }: { lang: Lang; verse: VerseCard; icon?: string; src?: string }) {
  return (
    <div className="story-pointer">
      {icon && <Pic src={src} icon={icon} label="" />}
      <div>
        <strong>{verse.line[lang]}</strong>
        <p>{formatRef(verse.ref, lang)}</p>
      </div>
    </div>
  )
}
