import { useEffect, useRef, useState } from 'react'
import GridWorld from './GridWorld'

// Small seeded random generator so the dots look the same on every visit.
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}
function blob(r: () => number, cx: number, cy: number, n: number, spread: number) {
  return Array.from({ length: n }, () => ({ x: cx + (r() + r() + r() - 1.5) * spread, y: cy + (r() + r() + r() - 1.5) * spread }))
}

const PW = 360
const PH = 240

/* ---------- Supervised ---------- */

const r1 = rng(7)
const labeled = [
  ...blob(r1, 95, 80, 11, 70).map((p) => ({ ...p, c: 0 })),
  ...blob(r1, 260, 170, 11, 70).map((p) => ({ ...p, c: 1 })),
]
const queries = [
  { x: 120, y: 120 },
  { x: 250, y: 140 },
  { x: 180, y: 110 },
  { x: 300, y: 70 },
  { x: 70, y: 190 },
  { x: 200, y: 175 },
]

function Supervised() {
  const [qi, setQi] = useState(0)
  useEffect(() => {
    const id = window.setInterval(() => setQi((i) => (i + 1) % queries.length), 2600)
    return () => window.clearInterval(id)
  }, [])
  const q = queries[qi]
  const near = [...labeled].sort((a, b) => Math.hypot(a.x - q.x, a.y - q.y) - Math.hypot(b.x - q.x, b.y - q.y)).slice(0, 3)
  const guess = near.filter((p) => p.c === 1).length >= 2 ? 1 : 0
  return (
    <div className="wai-fam-body">
      <svg viewBox={`0 0 ${PW} ${PH}`} className="wai-fam-svg" role="img" aria-label="Labeled doughnuts and bagels and a new pastry being classified">
        <text x={PW / 2} y={PH - 4} textAnchor="middle" className="wai-axis-title">
          diameter →
        </text>
        <text x={10} y={PH / 2} textAnchor="middle" className="wai-axis-title" transform={`rotate(-90 10 ${PH / 2})`}>
          mass →
        </text>
        {near.map((p, i) => (
          <line key={`${qi}-${i}`} x1={q.x} y1={q.y} x2={p.x} y2={p.y} className="wai-nn-line" />
        ))}
        {labeled.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={6} className={`wai-cls wai-cls-${p.c}`} />
        ))}
        <g key={qi} className="wai-query">
          <circle cx={q.x} cy={q.y} r={12} className="wai-query-ring" />
          <circle cx={q.x} cy={q.y} r={13} className={`wai-cls wai-cls-${guess}`} />
          <text x={q.x} y={q.y + 4} textAnchor="middle" className="wai-query-q">
            ?
          </text>
        </g>
      </svg>
      <div className="wai-fam-text">
        <p>
          <strong>Learning with an answer key.</strong> Every example comes with the right answer, like flashcards
          with the answer on the back.
        </p>
        <p className="wai-legend-row">
          <span>
            <i className="wai-dot wai-cls-0" /> 🍩 doughnut
          </span>
          <span>
            <i className="wai-dot wai-cls-1" /> 🥯 bagel
          </span>
        </p>
        <p>
          The classic task from the Crash Course video below: tell a doughnut from a bagel. Every past pastry was
          weighed, measured and labeled. When a new one arrives, the model compares it with the three most similar
          labeled pastries and predicts:{' '}
          <b className={`wai-guess-${guess}`}>{guess ? '🥯 bagel' : '🍩 doughnut'}</b>
        </p>
        <p className="wai-muted">Everyday: spam filters, face unlock, house-price estimates.</p>
      </div>
    </div>
  )
}

/* ---------- Unsupervised ---------- */

const r2 = rng(42)
const players = [...blob(r2, 85, 80, 9, 55), ...blob(r2, 285, 180, 9, 50), ...blob(r2, 285, 55, 9, 50)]
const groupNames = ['Explorers', 'Fighters', 'Completionists']

function Unsupervised() {
  const [cents, setCents] = useState<{ x: number; y: number }[] | null>(null)
  const [iter, setIter] = useState(0)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const assign = (c: { x: number; y: number }[]) =>
    players.map((p) => c.map((k) => Math.hypot(p.x - k.x, p.y - k.y)).reduce((best, d, i, arr) => (d < arr[best] ? i : best), 0))

  const run = () => {
    window.clearTimeout(timer.current)
    const r = rng(Math.floor(Math.random() * 1e6) + 1)
    // k-means++ start: each new centre is picked far from the ones already chosen, which avoids silly splits.
    let c = [players[Math.floor(r() * players.length)]]
    while (c.length < 3) {
      const d2 = players.map((p) => Math.min(...c.map((k) => (p.x - k.x) ** 2 + (p.y - k.y) ** 2)))
      let pick = r() * d2.reduce((a, b) => a + b, 0)
      let j = 0
      while ((pick -= d2[j]) > 0) j++
      c = [...c, players[j]]
    }
    // Start the marks a little off their seed points so the movement is visible.
    c = c.map((k) => ({ x: k.x + (r() - 0.5) * 80, y: k.y + (r() - 0.5) * 60 }))
    setCents(c)
    setIter(0)
    let n = 0
    const step = () => {
      const a = assign(c)
      c = c.map((k, i) => {
        const mine = players.filter((_, j) => a[j] === i)
        return mine.length ? { x: mine.reduce((s, p) => s + p.x, 0) / mine.length, y: mine.reduce((s, p) => s + p.y, 0) / mine.length } : k
      })
      n += 1
      setCents(c)
      setIter(n)
      if (n < 6) timer.current = window.setTimeout(step, 750)
    }
    timer.current = window.setTimeout(step, 900)
  }

  const a = cents ? assign(cents) : null
  // Name the groups by where their centre sits, so the labels stay sensible whatever the start.
  const nameOf = (k: { x: number; y: number }) => (k.x < 180 ? groupNames[0] : k.y > 117 ? groupNames[1] : groupNames[2])

  return (
    <div className="wai-fam-body">
      <svg viewBox={`0 0 ${PW} ${PH}`} className="wai-fam-svg" role="img" aria-label="Unlabeled players being grouped into clusters">
        <text x={PW / 2} y={PH - 4} textAnchor="middle" className="wai-axis-title">
          time spent fighting →
        </text>
        <text x={10} y={PH / 2} textAnchor="middle" className="wai-axis-title" transform={`rotate(-90 10 ${PH / 2})`}>
          time exploring →
        </text>
        {players.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={6} className={`wai-cls ${a ? `wai-grp-${a[i]}` : 'wai-cls-none'}`} />
        ))}
        {cents?.map((k, i) => (
          <g key={i} className={`wai-cent wai-grp-${i}`} style={{ transform: `translate(${k.x}px, ${k.y}px)` }}>
            <path d="M-9,-9 L9,9 M9,-9 L-9,9" />
            {iter >= 6 && (
              <text y={-14} textAnchor="middle" className="wai-axis-title">
                {nameOf(k)}?
              </text>
            )}
          </g>
        ))}
      </svg>
      <div className="wai-fam-text">
        <p>
          <strong>Learning without answers.</strong> Nobody labels the examples. The model looks for structure on its
          own, like sorting a pile of mixed Lego by shape and color without instructions.
        </p>
        <p>
          Here are 27 players from your game’s logs. Nobody told the computer what kinds of players exist. Press the
          button and watch it find groups by itself (the ✕ marks move to the middle of each group).
        </p>
        <p>
          <button className="wai-btn wai-btn-primary" onClick={run}>
            {cents ? 'Run again from a new start' : 'Find groups'}
          </button>{' '}
          {cents && <span className="wai-muted">round {iter} of 6</span>}
        </p>
        <p className="wai-muted">
          It finds the groups, but not their names. A person decides that one group looks like “explorers”.
          Everyday: grouping customers, spotting unusual bank activity.
        </p>
      </div>
    </div>
  )
}

/* ---------- Tabs ---------- */

const tabs = [
  { id: 'sup', name: 'Supervised', icon: '🧑‍🏫', analogy: 'A teacher with an answer key' },
  { id: 'unsup', name: 'Unsupervised', icon: '🧩', analogy: 'Sorting without instructions' },
  { id: 'rl', name: 'Reinforcement', icon: '🐕', analogy: 'Training a dog with treats' },
] as const

export default function Families() {
  const [tab, setTab] = useState<(typeof tabs)[number]['id']>('sup')
  return (
    <div className="wai-demo">
      <div className="wai-fam-tabs" role="tablist">
        {tabs.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} className={tab === t.id ? 'is-on' : ''} onClick={() => setTab(t.id)}>
            <span className="wai-fam-icon" aria-hidden>
              {t.icon}
            </span>
            <strong>{t.name}</strong>
            <span>{t.analogy}</span>
          </button>
        ))}
      </div>
      {tab === 'sup' && <Supervised />}
      {tab === 'unsup' && <Unsupervised />}
      {tab === 'rl' && <GridWorld />}
    </div>
  )
}
