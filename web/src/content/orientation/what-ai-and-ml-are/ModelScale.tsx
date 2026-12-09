const models = [
  { name: 'The house-price model (above)', n: 2, label: '2', note: 'you trained it by hand' },
  { name: 'A small decision tree for a guard', n: 200, label: '~200', note: 'Module 4' },
  { name: 'AlexNet (2012)', n: 60e6, label: '60 million', note: 'the image model that started the deep-learning boom' },
  { name: 'SmolLM2-360M', n: 360e6, label: '360 million', note: 'a small language model that runs on a laptop' },
  { name: 'Qwen3-0.6B', n: 0.6e9, label: '600 million', note: 'the model in your Sketch II prototype' },
  { name: 'GPT-3 (2020)', n: 175e9, label: '175 billion', note: 'needs a data centre, not a game PC' },
]

const MAX_LOG = Math.log10(175e9)

export default function ModelScale() {
  return (
    <div className="wai-demo">
      <div className="wai-demo-head">
        <span className="wai-demo-tag">Scale</span>
        <span>How many knobs? (each step on this scale is 10× more)</span>
      </div>
      <ul className="wai-scale">
        {models.map((m, i) => (
          <li key={m.name}>
            <span className="wai-scale-name">
              {m.name}
              <em>{m.note}</em>
            </span>
            <span className="wai-scale-track">
              <i style={{ width: `${Math.max(2, (Math.log10(m.n) / MAX_LOG) * 100)}%`, animationDelay: `${i * 0.12}s` }} />
            </span>
            <span className="wai-scale-n">{m.label}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
