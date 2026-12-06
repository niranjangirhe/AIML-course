import { useEffect, useMemo, useState } from 'react'
import { Demo } from './ui'

// A tiny seeded random generator, so the same settings always give the same 12 attempts.
function rng(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 2 ** 32
  }
}

type Outcome = 'unseen' | 'escaped' | 'caught'

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v))

export default function TuneGuard() {
  const [reaction, setReaction] = useState(0.6) // seconds
  const [aim, setAim] = useState(60) // percent
  const [hearing, setHearing] = useState(12) // metres
  const [barks, setBarks] = useState(false)
  const [run, setRun] = useState(1)
  const [shown, setShown] = useState(12)

  const attempts = useMemo(() => {
    const r = rng(run * 7919)
    const notice = clamp(hearing / 26)
    const escapeChance = clamp(reaction / 1.4)
    return Array.from({ length: 12 }, (): Outcome => {
      if (r() > notice) return 'unseen'
      if (r() < escapeChance) return 'escaped'
      return r() < aim / 100 ? 'caught' : 'escaped'
    })
  }, [reaction, aim, hearing, run])

  // Replay the 12 sneaking attempts one by one whenever the settings change.
  useEffect(() => {
    setShown(0)
    const id = window.setInterval(() => setShown((n) => (n >= 12 ? n : n + 1)), 120)
    return () => window.clearInterval(id)
  }, [attempts])

  const caught = attempts.filter((a) => a === 'caught').length
  const rate = caught / 12
  const superhuman = reaction < 0.2 || aim > 92
  let verdict: { label: string; face: string; tone: string; why: string }
  if (superhuman && rate > 0.4)
    verdict = { label: 'Unfair', face: '😤', tone: 'bad', why: 'The guard reacts faster or aims better than any human could. Players feel cheated, not outsmarted.' }
  else if (rate > 0.66)
    verdict = { label: 'Frustrating', face: '😩', tone: 'bad', why: 'You get caught almost every time. Players quit.' }
  else if (rate < 0.12)
    verdict = { label: 'Boring', face: '🥱', tone: 'warn', why: 'The guard barely matters. There is no tension.' }
  else verdict = { label: 'Fun', face: '😃', tone: 'good', why: 'A real threat you can beat with skill. This is the sweet spot designers aim for.' }

  const smart = clamp(0.25 + (1 - Math.abs(rate - 0.4) * 1.6) * 0.45 + (barks ? 0.3 : 0))

  const hearR = 20 + hearing * 4.2

  return (
    <Demo title="Tune the guard: smart, or fun?" right={<button className="cga-btn cga-btn-ghost" onClick={() => setRun((r) => r + 1)}>↻ New 12 attempts</button>}>
      <div className="cga-tune">
        <div className="cga-tune-stage">
          <svg viewBox="0 0 360 200" overflow="hidden" role="img" aria-label="A guard listening for a sneaking player">
            <rect x={0} y={150} width={360} height={50} className="cga-floor" />
            <circle cx={270} cy={120} r={hearR} className="cga-hear" />
            <circle cx={270} cy={120} r={hearR} className="cga-hear-pulse" />
            <text x={270} y={136} textAnchor="middle" fontSize={44}>
              💂
            </text>
            {barks && (
              <g className="cga-bark">
                <rect x={196} y={24} width={150} height={34} rx={10} />
                <text x={271} y={46} textAnchor="middle">
                  “Who’s there? I’ll check!”
                </text>
              </g>
            )}
            <text x={40} y={142} fontSize={30} className="cga-sneaker">
              🥷
            </text>
            <text x={14} y={166} className="cga-axis">
              12 sneaking attempts:
            </text>
            {attempts.slice(0, shown).map((a, i) => (
              <circle key={`${run}-${i}`} cx={22 + i * 24} cy={184} r={7} className={`cga-att cga-att-${a}`} />
            ))}
          </svg>
          <div className="cga-tune-legend">
            <span>
              <i className="cga-att-unseen" /> not noticed
            </span>
            <span>
              <i className="cga-att-escaped" /> noticed, escaped
            </span>
            <span>
              <i className="cga-att-caught" /> caught
            </span>
          </div>
        </div>

        <div className="cga-tune-side">
          <label className="cga-slider">
            <span>
              ⏱ Reaction time <b>{reaction.toFixed(2)} s</b>
            </span>
            <input type="range" min={0.05} max={1.5} step={0.05} value={reaction} onChange={(e) => setReaction(+e.target.value)} />
            <em>A human needs about 0.25 s.</em>
          </label>
          <label className="cga-slider">
            <span>
              🎯 Aim <b>{aim}%</b>
            </span>
            <input type="range" min={0} max={100} step={1} value={aim} onChange={(e) => setAim(+e.target.value)} />
          </label>
          <label className="cga-slider">
            <span>
              👂 Hearing range <b>{hearing} m</b>
            </span>
            <input type="range" min={2} max={26} step={1} value={hearing} onChange={(e) => setHearing(+e.target.value)} />
          </label>
          <label className="cga-check">
            <input type="checkbox" checked={barks} onChange={(e) => setBarks(e.target.checked)} />
            🗣 Guard says what it is doing (a “bark”)
          </label>
        </div>
      </div>

      <div className={`cga-verdict cga-tone-${verdict.tone}`} aria-live="polite">
        <span className="cga-verdict-face">{verdict.face}</span>
        <div>
          <strong>
            {verdict.label}: caught {caught} of 12
          </strong>
          <p>{verdict.why}</p>
        </div>
        <div className="cga-meter">
          <span className="cga-meter-label">How smart players think it is</span>
          <div className="cga-meter-bar">
            <i style={{ width: `${smart * 100}%` }} />
          </div>
        </div>
      </div>
      <p className="cga-muted cga-demo-note">
        Notice the barks checkbox: it changes nothing about the guard’s decisions, yet the “smart” meter jumps. Players judge
        what they can see and hear.
      </p>
    </Demo>
  )
}
