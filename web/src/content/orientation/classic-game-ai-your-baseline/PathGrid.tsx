import { useEffect, useMemo, useRef, useState } from 'react'
import { Demo } from './ui'

const W = 18
const H = 11
const C = 32 // cell size in the SVG

type P = { x: number; y: number }
const key = (p: P) => p.y * W + p.x
const same = (a: P, b: P) => a.x === b.x && a.y === b.y

// A little castle courtyard: walls drawn as strings, # = wall.
const MAP = [
  '..................',
  '..####.......###..',
  '.....#.........#..',
  '.....#..####...#..',
  '.....#.....#......',
  '..####.....#..###.',
  '...........#....#.',
  '.######....#....#.',
  '......#.........#.',
  '......#....######.',
  '..................',
]

function initialWalls() {
  const s = new Set<number>()
  MAP.forEach((row, y) => [...row].forEach((c, x) => c === '#' && s.add(y * W + x)))
  return s
}

type Search = { visited: P[]; path: P[] }

// Grid search with 4 neighbours and equal step costs. With useHeuristic it is A*; without, it is Dijkstra.
function search(start: P, goal: P, walls: Set<number>, useHeuristic: boolean): Search {
  const h = (p: P) => (useHeuristic ? Math.abs(p.x - goal.x) + Math.abs(p.y - goal.y) : 0)
  const g = new Map<number, number>([[key(start), 0]])
  const from = new Map<number, P>()
  const open: { p: P; f: number; g: number }[] = [{ p: start, f: h(start), g: 0 }]
  const closed = new Set<number>()
  const visited: P[] = []
  while (open.length) {
    open.sort((a, b) => a.f - b.f || b.g - a.g)
    const cur = open.shift()!
    const k = key(cur.p)
    if (closed.has(k)) continue
    closed.add(k)
    visited.push(cur.p)
    if (same(cur.p, goal)) break
    for (const [dx, dy] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      const n = { x: cur.p.x + dx, y: cur.p.y + dy }
      if (n.x < 0 || n.y < 0 || n.x >= W || n.y >= H || walls.has(key(n))) continue
      const ng = cur.g + 1
      if (ng < (g.get(key(n)) ?? Infinity)) {
        g.set(key(n), ng)
        from.set(key(n), cur.p)
        open.push({ p: n, g: ng, f: ng + h(n) })
      }
    }
  }
  const path: P[] = []
  if (closed.has(key(goal))) {
    let p: P | undefined = goal
    while (p) {
      path.unshift(p)
      p = from.get(key(p))
    }
  }
  return { visited, path }
}

// Can the guard see the player? Within range, inside the cone, and no wall on the line between them.
function sees(guard: P, facing: number, player: P, walls: Set<number>) {
  const dx = player.x - guard.x
  const dy = player.y - guard.y
  const dist = Math.hypot(dx, dy)
  if (dist > 6.5 || dist === 0) return false
  let diff = Math.atan2(dy, dx) - facing
  diff = Math.atan2(Math.sin(diff), Math.cos(diff))
  if (Math.abs(diff) > Math.PI / 4) return false
  for (let t = 0.1; t < 1; t += 0.05) {
    const x = Math.round(guard.x + dx * t)
    const y = Math.round(guard.y + dy * t)
    if (walls.has(y * W + x)) return false
  }
  return true
}

type Mode = 'walls' | 'player' | 'guard'

export default function PathGrid() {
  const [walls, setWalls] = useState(initialWalls)
  const [guard, setGuard] = useState<P>({ x: 1, y: 9 })
  const [player, setPlayer] = useState<P>({ x: 14, y: 2 })
  const [facing, setFacing] = useState(-Math.PI / 4)
  const [mode, setMode] = useState<Mode>('walls')
  const [astar, setAstar] = useState(true)
  const [step, setStep] = useState(-1)
  const timer = useRef<number | undefined>(undefined)
  const painting = useRef<boolean | null>(null)

  const result = useMemo(() => search(guard, player, walls, astar), [guard, player, walls, astar])
  const total = result.visited.length + result.path.length

  useEffect(() => () => window.clearInterval(timer.current), [])

  // Any change to the map cancels the running animation.
  useEffect(() => {
    window.clearInterval(timer.current)
    setStep(-1)
  }, [result])

  const play = () => {
    window.clearInterval(timer.current)
    setStep(0)
    timer.current = window.setInterval(() => {
      setStep((s) => {
        if (s >= total) {
          window.clearInterval(timer.current)
          return s
        }
        return s + 1
      })
    }, 28)
  }

  const visitedShown = step < 0 ? 0 : Math.min(step, result.visited.length)
  const pathShown = step < 0 ? 0 : Math.max(0, step - result.visited.length)
  const done = step >= total
  const canSee = sees(guard, facing, player, walls)

  const applyCell = (p: P, isDown: boolean) => {
    if (mode === 'player') {
      if (isDown && !walls.has(key(p)) && !same(p, guard)) setPlayer(p)
      return
    }
    if (mode === 'guard') {
      if (!isDown) return
      if (same(p, guard)) setFacing((f) => f + Math.PI / 2)
      else if (!walls.has(key(p)) && !same(p, player)) setGuard(p)
      return
    }
    if (same(p, guard) || same(p, player)) return
    if (isDown) painting.current = !walls.has(key(p))
    if (painting.current === null) return
    const add = painting.current
    setWalls((w) => {
      if (w.has(key(p)) === add) return w
      const n = new Set(w)
      if (add) n.add(key(p))
      else n.delete(key(p))
      return n
    })
  }

  const cone = () => {
    const r = 6.5 * C
    const cx = guard.x * C + C / 2
    const cy = guard.y * C + C / 2
    const a1 = facing - Math.PI / 4
    const a2 = facing + Math.PI / 4
    return `M${cx},${cy} L${cx + r * Math.cos(a1)},${cy + r * Math.sin(a1)} A${r},${r} 0 0 1 ${cx + r * Math.cos(a2)},${cy + r * Math.sin(a2)} Z`
  }

  return (
    <Demo title="How the guard sees you, and how it gets to you" right={<span className={`cga-pill ${canSee ? 'cga-pill-bad' : 'cga-pill-good'}`}>{canSee ? '👁 Guard sees you!' : '🙈 Hidden'}</span>}>
      <div className="cga-chips" role="radiogroup" aria-label="What clicking does">
        {(
          [
            ['walls', '🧱 Draw walls'],
            ['player', '🥷 Move the player'],
            ['guard', '💂 Move or turn the guard'],
          ] as const
        ).map(([m, label]) => (
          <button key={m} role="radio" aria-checked={mode === m} className={`cga-chip ${mode === m ? 'is-on' : ''}`} onClick={() => setMode(m)}>
            {label}
          </button>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W * C} ${H * C}`}
        className="cga-grid-svg"
        onPointerUp={() => (painting.current = null)}
        onPointerLeave={() => (painting.current = null)}
        role="img"
        aria-label="A grid courtyard with walls, a guard and a player"
      >
        {Array.from({ length: W * H }, (_, i) => {
          const p = { x: i % W, y: Math.floor(i / W) }
          return (
            <rect
              key={i}
              x={p.x * C}
              y={p.y * C}
              width={C}
              height={C}
              className={`cga-cell ${walls.has(i) ? 'is-wall' : ''}`}
              onPointerDown={(e) => {
                e.preventDefault()
                applyCell(p, true)
              }}
              onPointerEnter={() => applyCell(p, false)}
            />
          )
        })}
        <path d={cone()} className={`cga-cone ${canSee ? 'is-alert' : ''}`} />
        {result.visited.slice(0, visitedShown).map((p, i) => (
          <rect key={`v${i}`} x={p.x * C + 3} y={p.y * C + 3} width={C - 6} height={C - 6} rx={5} className="cga-visited" />
        ))}
        {result.path.length > 1 && pathShown > 0 && (
          <polyline
            points={result.path
              .slice(0, pathShown)
              .map((p) => `${p.x * C + C / 2},${p.y * C + C / 2}`)
              .join(' ')}
            className="cga-route"
          />
        )}
        <text x={guard.x * C + C / 2} y={guard.y * C + C / 2 + 9} textAnchor="middle" fontSize={24} pointerEvents="none">
          💂
        </text>
        <text x={player.x * C + C / 2} y={player.y * C + C / 2 + 9} textAnchor="middle" fontSize={24} pointerEvents="none" className={canSee ? 'cga-shake' : ''}>
          🥷
        </text>
      </svg>
      <div className="cga-demo-foot">
        <button className="cga-btn cga-btn-primary" onClick={play}>
          ▶ Find a path
        </button>
        <div className="cga-toggle" role="radiogroup" aria-label="Search method">
          <button role="radio" aria-checked={astar} className={astar ? 'is-on' : ''} onClick={() => setAstar(true)}>
            A* (aims at the goal)
          </button>
          <button role="radio" aria-checked={!astar} className={!astar ? 'is-on' : ''} onClick={() => setAstar(false)}>
            Dijkstra (searches evenly)
          </button>
        </div>
        <button className="cga-btn cga-btn-ghost" onClick={() => setWalls(initialWalls())}>
          Reset walls
        </button>
        <span className="cga-muted" aria-live="polite">
          {done
            ? result.path.length
              ? `Checked ${result.visited.length} squares, route is ${result.path.length - 1} steps.`
              : `Checked ${result.visited.length} squares: no route exists!`
            : 'Switch methods and compare how many squares each one checks.'}
        </span>
      </div>
    </Demo>
  )
}
