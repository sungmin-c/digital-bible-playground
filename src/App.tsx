import { useEffect, useState } from 'react'
import type { Lang, Level } from './content/types.ts'
import { GAMES, type GameId } from './content/games.ts'
import { IDLE_SECONDS, IDLE_WARN_SECONDS, IS_EVENT } from './config.ts'
import { STR, fmt } from './i18n.ts'
import { setMuted } from './sound.ts'
import { load, save } from './storage.ts'
import { MemoryGame, MEMORY_LEVELS, bestKey } from './games/MemoryGame.tsx'
import { NoahArk } from './games/NoahArk.tsx'
import { RedSea } from './games/RedSea.tsx'
import { PeterFishing } from './games/PeterFishing.tsx'
import { LostSheep } from './games/LostSheep.tsx'
import { NOAH_LEVELS } from './content/noahArk.ts'
import { RED_SEA_LEVELS } from './content/redSea.ts'
import { PETER_LEVELS } from './content/peterFishing.ts'
import { LOST_SHEEP_LEVELS } from './content/lostSheep.ts'

const GAME_VIEWS = { 'noah-ark': NoahArk, 'red-sea': RedSea, 'peter-fishing': PeterFishing, 'lost-sheep': LostSheep, memory: MemoryGame }

// One line under each level button, e.g. "6쌍 · 4×3" or "갈림길 2곳".
function levelDesc(game: GameId, level: Level, lang: Lang) {
  if (game === 'noah-ark') return NOAH_LEVELS[level].desc[lang]
  if (game === 'red-sea') return RED_SEA_LEVELS[level].desc[lang]
  if (game === 'peter-fishing') return PETER_LEVELS[level].desc[lang]
  if (game === 'lost-sheep') return LOST_SHEEP_LEVELS[level].desc[lang]
  const { pairs, cols, rows } = MEMORY_LEVELS[level]
  return `${fmt(STR[lang].pairs, { n: pairs })} · ${cols}×${rows}`
}

type Screen = { name: 'home' } | { name: 'levels'; game: GameId } | { name: 'play'; game: GameId; level: Level; round: number }
const LEVELS: Level[] = ['toddler', 'elementary', 'challenge']

export function App() {
  const [lang, setLang] = useState<Lang>(() => load('lang', 'ko'))
  const [muted, setMutedState] = useState(() => load('muted', false))
  const [screen, setScreen] = useState<Screen>({ name: 'home' })
  const [warn, setWarn] = useState(false)
  const [isFull, setIsFull] = useState(false)
  const t = STR[lang]

  useEffect(() => { save('lang', lang); document.documentElement.lang = lang; document.title = t.title }, [lang, t.title])
  useEffect(() => { save('muted', muted); setMuted(muted) }, [muted])
  useEffect(() => {
    const onChange = () => setIsFull(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  // Festival mode: return home after inactivity, block right-click / text selection / double-tap zoom.
  useEffect(() => {
    if (!IS_EVENT) return
    let last = Date.now()
    const bump = () => { last = Date.now(); setWarn(false) }
    const block = (e: Event) => e.preventDefault()
    const activity = ['pointerdown', 'keydown']
    const blocked = ['contextmenu', 'selectstart', 'dblclick']
    activity.forEach(e => window.addEventListener(e, bump, true))
    blocked.forEach(e => document.addEventListener(e, block))
    document.documentElement.classList.add('event')
    const id = setInterval(() => {
      const left = IDLE_SECONDS - (Date.now() - last) / 1000
      if (left > 0) return setWarn(left <= IDLE_WARN_SECONDS)
      setScreen({ name: 'home' })
      bump()
    }, 500)
    return () => {
      clearInterval(id)
      activity.forEach(e => window.removeEventListener(e, bump, true))
      blocked.forEach(e => document.removeEventListener(e, block))
    }
  }, [])

  const toggleFull = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {})
  const home = () => setScreen({ name: 'home' })

  return (
    <div className="app">
      <header className="top">
        <div className="top-left">
          <span className="brand">{t.title}</span>
          {screen.name !== 'home' && <button className="btn" onClick={home}>{t.home}</button>}
        </div>
        <div className="top-right">
          <button className="btn" onClick={() => setLang(lang === 'ko' ? 'en' : 'ko')} lang={lang === 'ko' ? 'en' : 'ko'}>{t.switchLang}</button>
          <button className="btn" aria-pressed={!muted} onClick={() => setMutedState(!muted)}>{t.sound} {muted ? t.off : t.on}</button>
          {document.fullscreenEnabled && (
            <button className={IS_EVENT && !isFull ? 'btn btn-primary' : 'btn'} onClick={toggleFull}>{isFull ? t.exitFullscreen : t.fullscreen}</button>
          )}
        </div>
      </header>

      {warn && <p className="idle-warning" role="alert">{t.idleWarn}</p>}

      <main>
        {screen.name === 'home' && (
          <section className="home">
            <h1>{t.chooseGame}</h1>
            <ul className="game-list">
              {GAMES.map(g => (
                <li key={g.id}>
                  <button className="game-tile" onClick={() => setScreen({ name: 'levels', game: g.id })}>
                    <strong>{g.title[lang]}</strong>
                    <span>{g.intro[lang]}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}

        {screen.name === 'levels' && (() => {
          const g = GAMES.find(x => x.id === screen.game)!
          return (
            <section className="panel levels">
              <h1>{g.title[lang]}</h1>
              <p className="intro">{g.intro[lang]}</p>
              <h2>{t.chooseLevel}</h2>
              <div className="level-list">
                {LEVELS.map(level => {
                  const best = g.id === 'memory' ? load<number | null>(bestKey(level), null) : null
                  return (
                    <button key={level} className="level-btn" onClick={() => setScreen({ name: 'play', game: g.id, level, round: Date.now() })}>
                      <strong>{t[level]}</strong>
                      <span>{levelDesc(g.id, level, lang)}</span>
                      {best != null && <small>{fmt(t.best, { n: best })}</small>}
                    </button>
                  )
                })}
              </div>
            </section>
          )
        })()}

        {screen.name === 'play' && (() => {
          const Game = GAME_VIEWS[screen.game]
          return (
            <Game
              key={screen.round}
              lang={lang}
              level={screen.level}
              onAgain={() => setScreen({ ...screen, round: Date.now() })}
              onHome={home}
            />
          )
        })()}
      </main>

      <footer className="foot">{t.privacy}</footer>
    </div>
  )
}
