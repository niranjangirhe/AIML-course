import { useEffect, useRef, useState } from 'react'

const GROUND = 190
const X0 = 44
const PX_PER_M = 44
const MAX_M = 13
const mx = (m: number) => X0 + Math.max(-0.5, Math.min(MAX_M, m)) * PX_PER_M

type Phase = 'idle' | 'guess' | 'check' | 'adjust'
type Throw = { power: number; landed: number; err: number }

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
const newTarget = () => Math.round((5.5 + Math.random() * 5) * 10) / 10

function lrName(lr: number) {
  if (lr < 0.3) return 'cautious'
  if (lr < 1.1) return 'steady'
  if (lr < 1.9) return 'bold'
  return 'reckless'
}

export default function ThrowLoop() {
  const [target, setTarget] = useState(newTarget)
  const [power, setPower] = useState(3)
  const [lr, setLr] = useState(0.4)
  const [phase, setPhase] = useState<Phase>('idle')
  const [ball, setBall] = useState<{ x: number; y: number } | null>(null)
  const [throws, setThrows] = useState<Throw[]>([])
  const [busy, setBusy] = useState(false)
  const alive = useRef(true)
  const live = useRef({ power, lr, target })
  useEffect(() => {
    live.current = { power, lr, target }
  }, [power, lr, target])

  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
    }
  }, [])

  const fly = (to: number) =>
    new Promise<void>((resolve) => {
      const start = performance.now()
      const dur = 650
      const x1 = mx(to)
      const peak = 30 + Math.min(Math.abs(to), MAX_M) * 7
      const step = (now: number) => {
        if (!alive.current) return resolve()
        const t = Math.min(1, (now - start) / dur)
        setBall({ x: X0 + (x1 - X0) * t, y: GROUND - 34 * (1 - t) - 4 * peak * t * (1 - t) })
        if (t < 1) requestAnimationFrame(step)
        else resolve()
      }
      requestAnimationFrame(step)
    })

  const throwOnce = async (fast = false) => {
    const { power, lr, target } = live.current
    const landed = power + (Math.random() - 0.5) * 0.4
    const err = landed - target
    setPhase('guess')
    await fly(landed)
    if (!alive.current) return
    setPhase('check')
    setThrows((t) => [...t, { power, landed, err }].slice(-14))
    await sleep(fast ? 350 : 700)
    if (!alive.current) return
    setPhase('adjust')
    const next = power - lr * err
    live.current.power = next
    setPower(next)
    await sleep(fast ? 350 : 700)
    if (alive.current) setPhase('idle')
  }

  const run = async (n: number) => {
    setBusy(true)
    for (let i = 0; i < n && alive.current; i++) {
      await throwOnce(n > 1)
      const last = live.current
      if (Math.abs(last.power - last.target) > 40) break
    }
    if (alive.current) setBusy(false)
  }

  const reset = () => {
    setTarget(newTarget())
    setPower(3)
    setThrows([])
    setBall(null)
    setPhase('idle')
  }

  const last = throws[throws.length - 1]
  const hit = last && Math.abs(last.err) < 0.35
  const maxErr = Math.max(1, ...throws.map((t) => Math.abs(t.err)))

  return (
    <div className="wai-demo">
      <div className="wai-demo-head">
        <span className="wai-demo-tag">Try it</span>
        <span>Learning to throw</span>
      </div>

      <div className="wai-loop-phases" aria-live="polite">
        {(['guess', 'check', 'adjust'] as const).map((p, i) => (
          <span key={p} className={phase === p ? 'is-on' : ''}>
            {i + 1}. {p === 'guess' ? 'Guess: throw' : p === 'check' ? 'Check: how far off?' : 'Adjust: change strength'}
          </span>
        ))}
      </div>

      <svg viewBox="0 0 640 230" className="wai-throw-svg" role="img" aria-label="A person throws a ball toward a bin">
        <line x1={0} x2={640} y1={GROUND} y2={GROUND} className="wai-ground" />
        {Array.from({ length: MAX_M + 1 }, (_, m) => (
          <g key={m}>
            <line x1={mx(m)} x2={mx(m)} y1={GROUND} y2={GROUND + 6} className="wai-ground" />
            {m % 2 === 0 && (
              <text x={mx(m)} y={GROUND + 20} textAnchor="middle" className="wai-axis">
                {m} m
              </text>
            )}
          </g>
        ))}
        <text x={X0 - 10} y={GROUND - 2} fontSize="40" textAnchor="middle">
          🧍
        </text>
        <g className="wai-bin">
          <path d={`M${mx(target) - 16},${GROUND - 30} L${mx(target) + 16},${GROUND - 30} L${mx(target) + 12},${GROUND} L${mx(target) - 12},${GROUND} Z`} />
          <text x={mx(target)} y={GROUND - 38} textAnchor="middle" className="wai-axis-title">
            target {target.toFixed(1)} m
          </text>
        </g>
        {throws.map((t, i) => (
          <circle key={i} cx={mx(t.landed)} cy={GROUND - 4} r={4} className="wai-landing" style={{ opacity: 0.15 + (0.6 * (i + 1)) / throws.length }} />
        ))}
        {last && phase !== 'guess' && (
          <g className="wai-miss">
            <line x1={mx(last.landed)} x2={mx(target)} y1={GROUND + 32} y2={GROUND + 32} />
            <text x={(mx(last.landed) + mx(target)) / 2} y={GROUND + 28} textAnchor="middle">
              {hit ? 'in the bin!' : `${last.err > 0 ? 'overshot' : 'short'} by ${Math.abs(last.err).toFixed(1)} m`}
            </text>
          </g>
        )}
        {ball && <circle cx={ball.x} cy={ball.y} r={7} className="wai-ball" />}
        {last && (last.landed > MAX_M || last.landed < -0.5) && phase !== 'guess' && (
          <text x={last.landed > MAX_M ? 630 : 10} y={60} textAnchor={last.landed > MAX_M ? 'end' : 'start'} className="wai-warn-text">
            {last.landed > MAX_M ? 'Off the field →' : '← Behind the thrower!'}
          </text>
        )}
      </svg>

      <div className="wai-throw-controls">
        <div className="wai-throw-stat">
          <span className="wai-meter-label">🎛 Throw strength (the knob)</span>
          <span className="wai-big">{power.toFixed(2)}</span>
        </div>
        <label className="wai-knob">
          <span>
            Learning rate <b>{lr.toFixed(2)}</b> <em>({lrName(lr)})</em>
          </span>
          <input type="range" min={0.05} max={2.3} step={0.05} value={lr} onChange={(e) => setLr(+e.target.value)} disabled={busy} />
        </label>
        <div className="wai-errbars" aria-label="Error of each throw">
          <span className="wai-meter-label">Miss per throw</span>
          <svg viewBox="0 0 150 50" aria-hidden>
            <line x1={0} x2={150} y1={25} y2={25} className="wai-grid" />
            {throws.map((t, i) => {
              const h = (Math.abs(t.err) / maxErr) * 23
              return <rect key={i} x={i * 10.5 + 1} width={8} y={t.err > 0 ? 25 - h : 25} height={Math.max(1, h)} className={t.err > 0 ? 'wai-bar-over' : 'wai-bar-short'} />
            })}
          </svg>
        </div>
      </div>

      <div className="wai-demo-foot">
        <button className="wai-btn wai-btn-primary" onClick={() => run(1)} disabled={busy}>
          Throw
        </button>
        <button className="wai-btn" onClick={() => run(10)} disabled={busy}>
          Auto: 10 throws
        </button>
        <button className="wai-btn wai-btn-ghost" onClick={reset} disabled={busy}>
          New target
        </button>
        <span className="wai-muted">
          Rule used after each miss: <code>strength = strength − learning rate × miss</code>. Try 0.1, 0.5, 1.5 and 2.2.
        </span>
      </div>
    </div>
  )
}
