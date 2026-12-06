import { useEffect, useRef, useState } from 'react'
import { Demo } from './ui'

const work = [
  { id: 'render', label: 'Drawing the picture', ms: 7, cls: 'render' },
  { id: 'physics', label: 'Physics', ms: 2, cls: 'physics' },
  { id: 'game', label: 'Game logic & classic AI', ms: 1.5, cls: 'game' },
  { id: 'audio', label: 'Audio & input', ms: 1, cls: 'audio' },
]

export default function FrameBudget() {
  const [fps, setFps] = useState(60)
  const [model, setModel] = useState(2)
  const budget = 1000 / fps
  const used = work.reduce((s, w) => s + w.ms, 0) + model
  const actualFps = Math.min(fps, 1000 / used)
  const over = used - budget
  const scale = Math.max(budget, used) * 1.05

  // A ball that only moves when a frame is finished: low fps looks choppy.
  const [x, setX] = useState(0)
  const live = useRef(actualFps)
  useEffect(() => {
    live.current = actualFps
  }, [actualFps])
  useEffect(() => {
    let raf = 0
    let last = performance.now()
    let t = 0
    const loop = (now: number) => {
      const frameMs = 1000 / live.current
      if (now - last >= frameMs) {
        t += (now - last) / 1000
        last = now
        setX((Math.sin(t * 2.2) + 1) / 2)
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <Demo title="Fit the model inside one frame">
      <div className="cst-chips">
        {[30, 60, 120].map((f) => (
          <button key={f} className={`cst-chip ${fps === f ? 'is-on' : ''}`} onClick={() => setFps(f)}>
            {f} fps · {(1000 / f).toFixed(1)} ms per frame
          </button>
        ))}
      </div>

      <div className="cst-fb-bar" aria-label={`Frame uses ${used.toFixed(1)} of ${budget.toFixed(1)} ms`}>
        {work.map((w) => (
          <i key={w.id} className={`cst-seg-${w.cls}`} style={{ width: `${(w.ms / scale) * 100}%` }} title={`${w.label}: ${w.ms} ms`} />
        ))}
        <i className={`cst-seg-model ${over > 0 ? 'is-over' : ''}`} style={{ width: `${(model / scale) * 100}%` }} title={`NPC model: ${model} ms`} />
        <span className="cst-fb-line" style={{ left: `${(budget / scale) * 100}%` }}>
          <em>budget {budget.toFixed(1)} ms</em>
        </span>
      </div>
      <div className="cst-legend-row">
        {work.map((w) => (
          <span key={w.id}>
            <i className={`cst-sw cst-seg-${w.cls}`} /> {w.label} {w.ms} ms
          </span>
        ))}
        <span>
          <i className="cst-sw cst-seg-model" /> <b>NPC model {model} ms</b>
        </span>
      </div>

      <label className="cst-slider">
        <span>
          🤖 Time the NPC’s model needs <b>{model} ms</b>
        </span>
        <input type="range" min={0} max={40} step={0.5} value={model} onChange={(e) => setModel(+e.target.value)} />
      </label>

      <div className="cst-fb-out">
        <div className="cst-fb-track" aria-hidden>
          <span className="cst-fb-ball" style={{ left: `calc(${x * 100}% - ${x * 28}px)` }}>
            ⚽
          </span>
        </div>
        <div className={`cst-fb-verdict ${over > 0 ? 'is-bad' : 'is-good'}`} aria-live="polite">
          <span className="cst-big">{Math.round(actualFps)} fps</span>
          <span>
            {over > 0
              ? `Over budget by ${over.toFixed(1)} ms. The whole game slows down, not just the NPC.`
              : `${(budget - used).toFixed(1)} ms to spare. Smooth.`}
          </span>
        </div>
      </div>
    </Demo>
  )
}
