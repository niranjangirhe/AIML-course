import { useEffect, useRef, useState } from 'react'

// A tiny reinforcement-learning world: Q-learning on a 5 × 5 grid.
const N = 5
const START = { x: 0, y: 4 }
const GOAL = { x: 4, y: 0 }
const FIRE = ['1,3', '2,1', '2,2', '3,3', '4,2']
const MOVES = [
  { dx: 0, dy: -1, arrow: '↑' },
  { dx: 1, dy: 0, arrow: '→' },
  { dx: 0, dy: 1, arrow: '↓' },
  { dx: -1, dy: 0, arrow: '←' },
]
const ALPHA = 0.5
const GAMMA = 0.92
const EPS = 0.15
const MAX_STEPS = 40

type Q = number[][] // [cell][action]
const idx = (x: number, y: number) => y * N + x
const emptyQ = (): Q => Array.from({ length: N * N }, () => [0, 0, 0, 0])

function best(q: number[]) {
  const m = Math.max(...q)
  const ties = q.map((v, i) => (v === m ? i : -1)).filter((i) => i >= 0)
  return ties[Math.floor(Math.random() * ties.length)]
}

function step(Q: Q, pos: { x: number; y: number }) {
  const s = idx(pos.x, pos.y)
  const a = Math.random() < EPS ? Math.floor(Math.random() * 4) : best(Q[s])
  const nx = Math.max(0, Math.min(N - 1, pos.x + MOVES[a].dx))
  const ny = Math.max(0, Math.min(N - 1, pos.y + MOVES[a].dy))
  const key = `${nx},${ny}`
  const fire = FIRE.includes(key)
  const goal = nx === GOAL.x && ny === GOAL.y
  const reward = goal ? 20 : fire ? -20 : -1
  const done = goal || fire
  const target = reward + (done ? 0 : GAMMA * Math.max(...Q[idx(nx, ny)]))
  Q[s][a] += ALPHA * (target - Q[s][a])
  return { pos: { x: nx, y: ny }, reward, done, fire, goal }
}

type Result = { steps: number; reward: number; outcome: 'bone' | 'fire' | 'lost' }

function episode(Q: Q): Result {
  let pos = START
  let total = 0
  for (let n = 1; n <= MAX_STEPS; n++) {
    const r = step(Q, pos)
    pos = r.pos
    total += r.reward
    if (r.done) return { steps: n, reward: total, outcome: r.goal ? 'bone' : 'fire' }
  }
  return { steps: MAX_STEPS, reward: total, outcome: 'lost' }
}

const C = 58

export default function GridWorld() {
  const Q = useRef<Q>(emptyQ())
  // A copy of the learned values for drawing; the ref is what the learning code mutates.
  const [qView, setQView] = useState<Q>(emptyQ)
  const sync = () => setQView(Q.current.map((q) => [...q]))
  const [pos, setPos] = useState(START)
  const [trail, setTrail] = useState<string[]>([])
  const [results, setResults] = useState<Result[]>([])
  const [busy, setBusy] = useState(false)
  const [showBrain, setShowBrain] = useState(true)
  const alive = useRef(true)
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
    }
  }, [])

  const watch = async () => {
    setBusy(true)
    let p = START
    let total = 0
    const path = [`${p.x},${p.y}`]
    setPos(p)
    setTrail(path)
    let outcome: Result['outcome'] = 'lost'
    let n = 0
    for (n = 1; n <= MAX_STEPS; n++) {
      await new Promise((r) => setTimeout(r, 170))
      if (!alive.current) return
      const r = step(Q.current, p)
      p = r.pos
      total += r.reward
      path.push(`${p.x},${p.y}`)
      setPos(p)
      setTrail([...path])
      sync()
      if (r.done) {
        outcome = r.goal ? 'bone' : 'fire'
        break
      }
    }
    setResults((rs) => [...rs, { steps: Math.min(n, MAX_STEPS), reward: total, outcome }])
    setBusy(false)
  }

  const practice = (k: number) => {
    const rs: Result[] = []
    for (let i = 0; i < k; i++) rs.push(episode(Q.current))
    setResults((old) => [...old, ...rs])
    setPos(START)
    setTrail([])
    sync()
  }

  const forget = () => {
    Q.current = emptyQ()
    sync()
    setResults([])
    setPos(START)
    setTrail([])
  }

  const last = results[results.length - 1]
  const recent = results.slice(-20)
  const success = recent.length ? Math.round((recent.filter((r) => r.outcome === 'bone').length / recent.length) * 100) : 0
  const maxAbs = Math.max(1, ...qView.map((q) => Math.max(...q.map(Math.abs))))

  return (
    <div className="wai-fam-body">
      <svg viewBox={`0 0 ${N * C} ${N * C}`} className="wai-grid-svg" role="img" aria-label="A dog on a grid learning to reach a bone while avoiding fire">
        {Array.from({ length: N * N }, (_, i) => {
          const x = i % N
          const y = Math.floor(i / N)
          const key = `${x},${y}`
          const q = qView[i]
          const v = Math.max(...q)
          const learned = q.some((n) => n !== 0)
          const isFire = FIRE.includes(key)
          const isGoal = x === GOAL.x && y === GOAL.y
          return (
            <g key={key}>
              <rect
                x={x * C + 1}
                y={y * C + 1}
                width={C - 2}
                height={C - 2}
                rx={8}
                className={`wai-cell ${isFire ? 'is-fire' : ''} ${isGoal ? 'is-goal' : ''} ${trail.includes(key) ? 'is-trail' : ''}`}
                style={
                  showBrain && !isFire && !isGoal && learned
                    ? { fill: v >= 0 ? `rgba(47, 160, 120, ${Math.min(0.55, (v / maxAbs) * 0.6)})` : `rgba(210, 80, 60, ${Math.min(0.45, (-v / maxAbs) * 0.6)})` }
                    : undefined
                }
              />
              {isFire && (
                <text x={x * C + C / 2} y={y * C + C / 2 + 9} textAnchor="middle" fontSize="26">
                  🔥
                </text>
              )}
              {isGoal && (
                <text x={x * C + C / 2} y={y * C + C / 2 + 9} textAnchor="middle" fontSize="26">
                  🦴
                </text>
              )}
              {showBrain && !isFire && !isGoal && learned && (
                <text x={x * C + C - 10} y={y * C + 18} textAnchor="middle" className="wai-cell-arrow">
                  {MOVES[q.indexOf(Math.max(...q))].arrow}
                </text>
              )}
            </g>
          )
        })}
        <text x={pos.x * C + C / 2} y={pos.y * C + C / 2 + 10} textAnchor="middle" fontSize="30" className="wai-agent">
          🐕
        </text>
      </svg>
      <div className="wai-fam-text">
        <p>
          <strong>Learning by trial, error and rewards.</strong> Nobody shows the right move. The learner tries
          things, gets a treat for good results and a penalty for bad ones, and slowly works out what pays off.
        </p>
        <p>
          The dog knows nothing at first. Reaching the 🦴 earns +20, stepping in 🔥 costs −20, and every step costs
          −1, so shorter is better. Watch a few tries, then let it practise.
        </p>
        <div className="wai-rl-btns">
          <button className="wai-btn wai-btn-primary" onClick={watch} disabled={busy}>
            ▶ Watch one try
          </button>
          <button className="wai-btn" onClick={() => practice(50)} disabled={busy}>
            ⏩ Practise 50 tries
          </button>
          <button className="wai-btn wai-btn-ghost" onClick={forget} disabled={busy}>
            Forget everything
          </button>
        </div>
        <label className="wai-check-inline">
          <input type="checkbox" checked={showBrain} onChange={(e) => setShowBrain(e.target.checked)} /> Show what it has
          learned (green = good place to be, arrow = best move)
        </label>
        <p aria-live="polite" className="wai-rl-stats">
          Tries: <b>{results.length}</b>
          {last && (
            <>
              {' '}
              · Last try:{' '}
              <b>{last.outcome === 'bone' ? `🦴 found it in ${last.steps} steps` : last.outcome === 'fire' ? '🔥 ouch' : 'wandered off'}</b> · Success
              in last {recent.length}: <b>{success}%</b>
            </>
          )}
        </p>
        <p className="wai-muted">Everyday: robots learning to walk, game-playing AIs, your active ragdoll (Sketch I).</p>
      </div>
    </div>
  )
}
