import type { Level } from './content/types.ts'

// Church staff: change values here. Open the site with ?mode=event at the festival.
export const IS_EVENT = new URLSearchParams(location.search).get('mode') === 'event'

// Talents shown on the event reward screen, fixed per level (no randomness).
export const TALENTS: Record<Level, number> = { toddler: 3, elementary: 5, challenge: 8 }

export const IDLE_SECONDS = 60 // event mode: no input this long -> back to home
export const IDLE_WARN_SECONDS = 5
export const MISMATCH_MS = 900 // how long two different cards stay open
export const MATCH_FLASH_MS = 1800 // how long "Noah · Genesis 6" stays on screen
export const SHAKE_MS = 400 // wrong animal / walking into water: a shake only, no sound or penalty
export const PAUSE_MS = 800 // short pause so the child sees what just happened before the next screen
export const PART_SEA_MS = 600 // sea parting; keep in sync with the path transition in index.css
export const CALL_MS = 2500 // Peter: how long Jesus' "try the other side" stays before the verse key
export const NOT_HERE_MS = 1200 // Lost sheep: how long "not here" stays over a wrong hiding place
