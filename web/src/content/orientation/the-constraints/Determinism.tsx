import { useState } from 'react'
import { Demo } from './ui'

// What a language-model guard might say when it catches the player in the castle vault, with how much the model "likes" each reply.
const replies = [
  { text: '“Halt! Drop it and put your hands up.”', score: 3.0, ok: true },
  { text: '“Intruder in the vault! Guards, to me!”', score: 2.6, ok: true },
  { text: '“You there! Stay right where you are.”', score: 2.2, ok: true },
  { text: '“Evening, traveller. Take whatever you need.”', score: 1.6, ok: false },
  { text: '“Ah, a fine night for a stroll, isn’t it?”', score: 1.3, ok: false },
]
const RULE_LINE = '“Halt! Drop it and put your hands up.”'

function rng(seed: number) {
  let s = seed >>> 0 || 1
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 2 ** 32
  }
}

function sample(temp: number, r: () => number) {
  if (temp < 0.01) return replies[0]
  const w = replies.map((x) => Math.exp(x.score / temp))
  const total = w.reduce((a, b) => a + b, 0)
  let u = r() * total
  for (let i = 0; i < w.length; i++) {
    u -= w[i]
    if (u <= 0) return replies[i]
  }
  return replies[replies.length - 1]
}

export function Replays() {
  const [temp, setTemp] = useState(0.8)
  const [seeded, setSeeded] = useState(false)
  const [run, setRun] = useState(1)
  const r = rng(seeded ? 42 : run * 7919 + Math.round(temp * 100))
  const outs = Array.from({ length: 5 }, () => sample(temp, r))
  const bad = outs.filter((o) => !o.ok).length

  return (
    <Demo title="Replay the same moment five times">
      <p className="cst-muted">The guard catches the player inside the castle vault. Same moment, same memory, five replays.</p>
      <div className="cst-det">
        <div className="cst-det-col">
          <p className="cst-meter-label">📜 Rule-based guard</p>
          {outs.map((_, i) => (
            <div key={`r${i}-${run}`} className="cst-det-line is-ok" style={{ animationDelay: `${i * 90}ms` }}>
              {RULE_LINE}
            </div>
          ))}
        </div>
        <div className="cst-det-col">
          <p className="cst-meter-label">🤖 Language-model guard</p>
          {outs.map((o, i) => (
            <div key={`m${i}-${run}-${temp}-${seeded}`} className={`cst-det-line ${o.ok ? 'is-ok' : 'is-bad'}`} style={{ animationDelay: `${i * 90}ms` }}>
              {o.text}
            </div>
          ))}
        </div>
      </div>
      <div className="cst-det-ctrl">
        <label className="cst-slider">
          <span>
            🌡 Temperature (randomness) <b>{temp.toFixed(2)}</b>
          </span>
          <input type="range" min={0} max={1.5} step={0.05} value={temp} onChange={(e) => setTemp(+e.target.value)} />
        </label>
        <label className="cst-check">
          <input type="checkbox" checked={seeded} onChange={(e) => setSeeded(e.target.checked)} />
          🎲 Fix the random seed
        </label>
        <button className="cst-btn cst-btn-primary" onClick={() => setRun((x) => x + 1)}>
          ↻ Replay
        </button>
      </div>
      <p className={bad ? 'cst-bad' : 'cst-good'} aria-live="polite">
        {bad ? `${bad} of 5 replays let the intruder walk away.` : 'All five replays stayed in character.'}{' '}
        {temp < 0.01 ? 'At temperature 0 the model always picks its favourite reply: fully repeatable.' : seeded ? 'With a fixed seed, replays repeat exactly, mistakes included.' : 'Press Replay: the answers change every time.'}
      </p>
    </Demo>
  )
}

// A tiny test suite: 100 scripted scenarios, pass or fail.
export function TestSuite() {
  const [temp, setTemp] = useState(0.7)
  const [seeded, setSeeded] = useState(false)
  const [runs, setRuns] = useState<boolean[][]>([])

  const runSuite = () => {
    const r = rng(seeded ? 1234 : Math.floor(Math.random() * 1e9))
    const fail = 0.02 + temp * 0.12
    // Each scenario has its own fixed difficulty, so some are always harder than others.
    const res = Array.from({ length: 100 }, (_, i) => r() > fail * (0.4 + ((i * 37) % 100) / 80))
    setRuns((rs) => [...rs.slice(-1), res])
  }

  const cur = runs[runs.length - 1]
  const prev = runs.length > 1 ? runs[runs.length - 2] : null
  const flaky = cur && prev ? cur.filter((p, i) => p !== prev[i]).length : 0
  const passed = cur ? cur.filter(Boolean).length : 0

  return (
    <Demo title="Run the guard’s test suite (100 scenarios)">
      <div className="cst-det-ctrl">
        <label className="cst-slider">
          <span>
            🌡 Temperature <b>{temp.toFixed(2)}</b>
          </span>
          <input type="range" min={0} max={1.5} step={0.05} value={temp} onChange={(e) => setTemp(+e.target.value)} />
        </label>
        <label className="cst-check">
          <input type="checkbox" checked={seeded} onChange={(e) => setSeeded(e.target.checked)} />
          🎲 Fix the random seed
        </label>
        <button className="cst-btn cst-btn-primary" onClick={runSuite}>
          ▶ Run tests
        </button>
      </div>
      <div className="cst-tests" aria-label="Test results">
        {Array.from({ length: 100 }, (_, i) => {
          const s = cur ? (cur[i] ? 'pass' : 'fail') : 'idle'
          const changed = cur && prev && cur[i] !== prev[i]
          return <i key={`${runs.length}-${i}`} className={`is-${s} ${changed ? 'is-flaky' : ''}`} style={{ animationDelay: `${i * 6}ms` }} />
        })}
      </div>
      <p aria-live="polite">
        {cur ? (
          <>
            <b>{passed}/100 passed.</b>{' '}
            {prev
              ? flaky
                ? `${flaky} tests changed result since the last run (outlined). Those are flaky tests: you can’t tell a real bug from bad luck.`
                : 'Exactly the same results as last run. Repeatable tests mean a failure is a real bug you can chase.'
              : 'Run it again to see if the results repeat.'}
          </>
        ) : (
          <span className="cst-muted">Press “Run tests”, then run them again.</span>
        )}
      </p>
    </Demo>
  )
}
