import type { Lang, Level } from '../content/types.ts'
import { IS_EVENT, TALENTS } from '../config.ts'
import { STR, fmt } from '../i18n.ts'

// Festival-only result screen for the teacher. Normal mode shows nothing here.
export function EventReward({ lang, level }: { lang: Lang; level: Level }) {
  if (!IS_EVENT) return null
  const t = STR[lang]
  return (
    <section className="event-reward" role="status">
      <p className="great">{t.great}</p>
      <p className="talents">{fmt(t.talents, { n: TALENTS[level] })}</p>
      <p>{t.showTeacher}</p>
    </section>
  )
}
