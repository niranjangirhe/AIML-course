import { useEffect, useRef, useState } from 'react'

// Past house sales: size in m² → price in $ thousands (roughly 1.5k per m² + 30k, plus real-world noise).
const noise = [6, -9, 4, 11, -7, -3, 9, -12, 5, -4]
const sales = noise.map((n, i) => ({ x: 10 * (i + 1), y: 1.5 * 10 * (i + 1) + 30 + n }))

const W = 560
const H = 300
const L = 52
const R = 20
const T = 16
const B = 40
const X_MAX = 120
const Y_MAX = 240
const sx = (x: number) => L + (x / X_MAX) * (W - L - R)
const sy = (y: number) => H - B - (y / Y_MAX) * (H - T - B)

function avgMiss(w: number, b: number) {
  return sales.reduce((s, p) => s + Math.abs(w * p.x + b - p.y), 0) / sales.length
}

export default function KnobFitter() {
  const [w, setW] = useState(0.5)
  const [b, setB] = useState(90)
  const [training, setTraining] = useState(false)
  const [steps, setSteps] = useState(0)
  const [history, setHistory] = useState<number[]>([])
  const state = useRef({ w, b })
  useEffect(() => {
    state.current = { w, b }
  }, [w, b])

  const miss = avgMiss(w, b)

  useEffect(() => {
    if (!training) return
    let raf = 0
    let n = 0
    let { w, b } = state.current
    const tick = () => {
      // Two small steps of gradient descent on the squared error per frame.
      for (let k = 0; k < 2; k++) {
        let dw = 0
        let db = 0
        for (const p of sales) {
          const e = w * p.x + b - p.y
          dw += 2 * e * p.x
          db += 2 * e
        }
        w -= (0.00012 * dw) / sales.length
        b -= (0.3 * db) / sales.length
      }
      n += 1
      setW(w)
      setB(b)
      setSteps((s) => s + 2)
      setHistory((h) => [...h, avgMiss(w, b)].slice(-120))
      if (n < 60) raf = requestAnimationFrame(tick)
      else setTraining(false)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [training])

  const manual = (fn: () => void) => {
    setTraining(false)
    fn()
    setHistory([])
    setSteps(0)
  }

  const verdict = miss < 7.5 ? 'Excellent: as good as it gets with a straight line.' : miss < 15 ? 'Close! Fine-tune the knobs.' : miss < 35 ? 'Getting warmer.' : 'Way off. Try moving the knobs.'
  const maxH = Math.max(...history, 1)

  return (
    <div className="wai-demo">
      <div className="wai-demo-head">
        <span className="wai-demo-tag">Try it</span>
        <span>You are the learning algorithm</span>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="wai-plot" role="img" aria-label="Scatter plot of house size against sale price, with a line you control">
        {[0, 50, 100, 150, 200].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R} y1={sy(v)} y2={sy(v)} className="wai-grid" />
            <text x={L - 8} y={sy(v) + 4} textAnchor="end" className="wai-axis">
              {v}
            </text>
          </g>
        ))}
        {[0, 20, 40, 60, 80, 100, 120].map((v) => (
          <text key={v} x={sx(v)} y={H - B + 18} textAnchor="middle" className="wai-axis">
            {v}
          </text>
        ))}
        <text x={(L + W - R) / 2} y={H - 4} textAnchor="middle" className="wai-axis-title">
          Size (m²)
        </text>
        <text x={14} y={(T + H - B) / 2} textAnchor="middle" className="wai-axis-title" transform={`rotate(-90 14 ${(T + H - B) / 2})`}>
          Price ($ thousands)
        </text>

        {sales.map((p) => (
          <line key={`e${p.x}`} x1={sx(p.x)} x2={sx(p.x)} y1={sy(p.y)} y2={sy(Math.max(0, Math.min(Y_MAX, w * p.x + b)))} className="wai-resid" />
        ))}
        <clipPath id="kf-clip">
          <rect x={L} y={T} width={W - L - R} height={H - T - B} />
        </clipPath>
        <line x1={sx(0)} y1={sy(b)} x2={sx(X_MAX)} y2={sy(w * X_MAX + b)} className="wai-fit" clipPath="url(#kf-clip)" />
        {sales.map((p) => (
          <circle key={p.x} cx={sx(p.x)} cy={sy(p.y)} r={6} className="wai-pt" />
        ))}
        <g>
          <circle cx={sx(120)} cy={sy(Math.max(0, Math.min(Y_MAX, 120 * w + b)))} r={7} className="wai-pt-new" />
          <text x={sx(120) - 12} y={sy(Math.max(0, Math.min(Y_MAX, 120 * w + b))) - 12} textAnchor="end" className="wai-axis">
            120 m² house?
          </text>
        </g>
      </svg>

      <div className="wai-knobs">
        <label className="wai-knob">
          <span>
            🎛 Price per m² <b>${w.toFixed(2)}k</b>
          </span>
          <input type="range" min={0} max={3} step={0.05} value={w} onChange={(e) => manual(() => setW(+e.target.value))} />
        </label>
        <label className="wai-knob">
          <span>
            🎛 Base price <b>${b.toFixed(0)}k</b>
          </span>
          <input type="range" min={0} max={120} step={1} value={b} onChange={(e) => manual(() => setB(+e.target.value))} />
        </label>
        <div className="wai-meter" aria-live="polite">
          <span className="wai-meter-label">Average miss</span>
          <span className="wai-big">${miss.toFixed(1)}k</span>
          <span className="wai-meter-bar">
            <i style={{ width: `${Math.min(100, (miss / 60) * 100)}%` }} />
          </span>
          <span className="wai-muted">{verdict}</span>
        </div>
      </div>

      <div className="wai-demo-foot">
        <button className="wai-btn wai-btn-primary" onClick={() => setTraining(true)} disabled={training}>
          🤖 Let the computer turn the knobs
        </button>
        <button
          className="wai-btn wai-btn-ghost"
          onClick={() =>
            manual(() => {
              setW(Math.round(Math.random() * 50) / 20)
              setB(Math.round(Math.random() * 110))
            })
          }
        >
          Scramble knobs
        </button>
        {history.length > 1 && (
          <span className="wai-spark-wrap">
            <svg viewBox="0 0 120 34" className="wai-spark" aria-hidden>
              <polyline points={history.map((h, i) => `${(i / Math.max(1, history.length - 1)) * 118 + 1},${32 - (h / maxH) * 30}`).join(' ')} />
            </svg>
            <span className="wai-muted">{steps} training steps</span>
          </span>
        )}
        <span className="wai-predict">
          Prediction: a 120 m² house sells for <b>${Math.round(120 * w + b)}k</b>
        </span>
      </div>
    </div>
  )
}
