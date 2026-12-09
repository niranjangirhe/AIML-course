import { useState } from 'react'
import { Demo } from './ui'

const devices = [
  { id: 'phone', icon: '📱', name: 'Phone', gb: 8, game: 4, note: 'memory shared by everything' },
  { id: 'deck', icon: '🎮', name: 'Handheld PC', gb: 16, game: 9, note: 'memory shared by CPU and GPU' },
  { id: 'laptop', icon: '💻', name: 'Gaming laptop GPU', gb: 8, game: 6, note: 'video memory (VRAM)' },
  { id: 'desktop', icon: '🖥', name: 'Desktop GPU', gb: 12, game: 8, note: 'video memory (VRAM)' },
]

const models = [
  { id: 'cls', name: 'Small classifier (GLiClass-size)', params: 0.15 },
  { id: 'smol', name: 'SmolLM2-360M', params: 0.36 },
  { id: 'qwen06', name: 'Qwen3-0.6B', params: 0.6 },
  { id: 'qwen17', name: 'Qwen3-1.7B', params: 1.7 },
  { id: 'big', name: 'An 8B chat model', params: 8 },
]

const precisions = [
  { id: 'fp32', name: '32-bit', bytes: 4, look: '0.12345678' },
  { id: 'fp16', name: '16-bit', bytes: 2, look: '0.1235' },
  { id: 'int8', name: '8-bit', bytes: 1, look: '0.12' },
  { id: 'int4', name: '4-bit', bytes: 0.5, look: '0.1' },
]

export default function MemoryFit() {
  const [dev, setDev] = useState('laptop')
  const [mod, setMod] = useState('qwen06')
  const [prec, setPrec] = useState('fp16')
  const d = devices.find((x) => x.id === dev)!
  const m = models.find((x) => x.id === mod)!
  const p = precisions.find((x) => x.id === prec)!
  // Weights plus roughly 20% extra for the working memory a model needs while it runs.
  const modelGb = m.params * p.bytes * 1.2
  const free = d.gb - d.game
  const fits = modelGb <= free
  const pct = (v: number) => `${Math.min(100, (v / d.gb) * 100)}%`

  return (
    <Demo title="Will the model fit next to the game?">
      <div className="cst-mf-rows">
        <div>
          <p className="cst-meter-label">Device</p>
          <div className="cst-chips">
            {devices.map((x) => (
              <button key={x.id} className={`cst-chip ${dev === x.id ? 'is-on' : ''}`} onClick={() => setDev(x.id)}>
                {x.icon} {x.name} · {x.gb} GB
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="cst-meter-label">Model</p>
          <div className="cst-chips">
            {models.map((x) => (
              <button key={x.id} className={`cst-chip ${mod === x.id ? 'is-on' : ''}`} onClick={() => setMod(x.id)}>
                {x.name} <span className="cst-muted">{x.params}B knobs</span>
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="cst-meter-label">How precisely each knob is stored</p>
          <div className="cst-chips">
            {precisions.map((x) => (
              <button key={x.id} className={`cst-chip ${prec === x.id ? 'is-on' : ''}`} onClick={() => setPrec(x.id)}>
                {x.name} <code>{x.look}</code>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="cst-mf-bar">
        <i className="cst-mf-game" style={{ width: pct(d.game) }}>
          <span>🎮 game {d.game} GB</span>
        </i>
        <i className={`cst-mf-model ${fits ? '' : 'is-over'}`} style={{ width: pct(modelGb) }}>
          <span>🤖 {modelGb < 1 ? `${Math.round(modelGb * 1000)} MB` : `${modelGb.toFixed(1)} GB`}</span>
        </i>
      </div>
      <div className="cst-mf-scale">
        <span>0</span>
        <span>
          {d.icon} {d.gb} GB total ({d.note})
        </span>
      </div>

      <div className={`cst-mf-verdict ${fits ? 'is-good' : 'is-bad'}`} aria-live="polite">
        <span className="cst-big">{fits ? '✓ Fits' : '✗ Doesn’t fit'}</span>
        <span>
          {m.params}B knobs × {p.bytes} byte{p.bytes === 1 ? '' : 's'} each ≈ {modelGb.toFixed(2)} GB, and the game leaves {free} GB free.
          {fits ? ' There is room to spare for the NPC’s memory and the next NPC.' : ' The game would crash or swap textures out and stutter.'}
        </span>
      </div>
    </Demo>
  )
}
