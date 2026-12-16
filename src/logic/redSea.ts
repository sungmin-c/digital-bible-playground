// Grid path for "Cross the Red Sea". Cells are indexed row by row: i = row * cols + col.
// Map characters: '~' water, '.' sea path (dry once the sea parts), '=' shore, 'S' start (on the left shore).
// The goal is any walkable cell in the rightmost column (the far shore).
export type SeaMap = { cols: number; rows: number; cells: string[]; start: number; goals: number[] }
export type Dir = 'up' | 'down' | 'left' | 'right'

export function parseMap(lines: readonly string[]): SeaMap {
  const cols = lines[0].length
  if (lines.some(l => l.length !== cols)) throw new Error('every map row must be the same length')
  const cells = lines.join('').split('')
  const walk = (i: number) => cells[i] !== '~'
  const goals = cells.map((_, i) => i).filter(i => i % cols === cols - 1 && walk(i))
  return { cols, rows: lines.length, cells, start: cells.indexOf('S'), goals }
}

export const isWalkable = (m: SeaMap, i: number) => m.cells[i] !== '~'

// The next cell in that direction, or null when it is water or off the map.
export function move(m: SeaMap, from: number, dir: Dir): number | null {
  const r = Math.floor(from / m.cols), c = from % m.cols
  const [nr, nc] = dir === 'up' ? [r - 1, c] : dir === 'down' ? [r + 1, c] : dir === 'left' ? [r, c - 1] : [r, c + 1]
  if (nr < 0 || nr >= m.rows || nc < 0 || nc >= m.cols) return null
  const i = nr * m.cols + nc
  return isWalkable(m, i) ? i : null
}

const DIRS: Dir[] = ['right', 'up', 'down', 'left']
export const neighbors = (m: SeaMap, i: number) => DIRS.map(d => move(m, i, d)).filter((n): n is number => n != null)

// Steps from each cell to the nearest goal (BFS); Infinity where the goal cannot be reached.
export function distances(m: SeaMap): number[] {
  const dist = m.cells.map(() => Infinity)
  const queue = [...m.goals]
  m.goals.forEach(g => { dist[g] = 0 })
  for (let k = 0; k < queue.length; k++) {
    for (const n of neighbors(m, queue[k])) {
      if (dist[n] === Infinity) { dist[n] = dist[queue[k]] + 1; queue.push(n) }
    }
  }
  return dist
}

// Shortest route from `from` to the far shore, not including `from`. From a dead end it leads back out.
export function pathToGoal(m: SeaMap, from: number, dist = distances(m)): number[] {
  const path: number[] = []
  let cur = from
  while (dist[cur] > 0 && dist[cur] !== Infinity) {
    cur = neighbors(m, cur).find(n => dist[n] === dist[cur] - 1)!
    path.push(cur)
  }
  return path
}

// Where the pillar of cloud floats: `ahead` steps along the shortest route (the far shore if closer). null once there.
export function cloudCell(m: SeaMap, from: number, ahead: number, dist = distances(m)): number | null {
  const path = pathToGoal(m, from, dist)
  return path.length ? path[Math.min(ahead, path.length) - 1] : null
}
