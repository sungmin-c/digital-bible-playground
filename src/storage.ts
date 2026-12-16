// localStorage can throw (blocked storage inside some iframes), so every access is guarded.
export function load<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem('dbp:' + key)
    return v == null ? fallback : (JSON.parse(v) as T)
  } catch {
    return fallback
  }
}

export function save(key: string, value: unknown) {
  try {
    localStorage.setItem('dbp:' + key, JSON.stringify(value))
  } catch {
    // nothing to do: settings just won't persist
  }
}
