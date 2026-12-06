import { useState } from 'react'

const modes = {
  classic: {
    name: 'Traditional programming',
    inA: { title: 'Rules', sub: 'written by a person', eg: 'if temp < 20 °C: heat on' },
    inB: { title: 'Data', sub: 'the input', eg: 'temp = 18 °C' },
    box: { title: 'Program', sub: 'applies the rules' },
    out: { title: 'Answers', sub: 'the output', eg: 'heat on' },
    note: 'A person has to understand the problem well enough to write every rule. Great for thermostats, tax forms and most game logic.',
  },
  ml: {
    name: 'Machine learning',
    inA: { title: 'Data', sub: 'lots of examples', eg: '10,000 emails' },
    inB: { title: 'Answers', sub: 'for each example', eg: 'spam / not spam' },
    box: { title: 'Learning', sub: 'finds the pattern' },
    out: { title: 'Rules', sub: 'a trained model', eg: 'a spam detector' },
    note: 'Nobody writes the rules. The learned rules (the model) are then used like a normal program on new emails it has never seen.',
  },
}

type Mode = keyof typeof modes

function Box({ x, y, w, h, title, sub, eg, tone }: { x: number; y: number; w: number; h: number; title: string; sub: string; eg?: string; tone: string }) {
  return (
    <g className={`wai-flow-box wai-flow-${tone}`}>
      <rect x={x} y={y} width={w} height={h} rx={12} />
      <text x={x + w / 2} y={y + 24} textAnchor="middle" className="wai-flow-title">
        {title}
      </text>
      <text x={x + w / 2} y={y + 42} textAnchor="middle" className="wai-flow-sub">
        {sub}
      </text>
      {eg && (
        <text x={x + w / 2} y={y + 62} textAnchor="middle" className="wai-flow-eg">
          {eg}
        </text>
      )}
    </g>
  )
}

export default function RulesVsLearning() {
  const [mode, setMode] = useState<Mode>('ml')
  const m = modes[mode]

  return (
    <div className="wai-demo">
      <div className="wai-demo-head">
        <span className="wai-demo-tag">Compare</span>
        <div className="wai-toggle" role="tablist">
          {(Object.keys(modes) as Mode[]).map((k) => (
            <button key={k} role="tab" aria-selected={mode === k} className={mode === k ? 'is-on' : ''} onClick={() => setMode(k)}>
              {modes[k].name}
            </button>
          ))}
        </div>
      </div>
      <svg key={mode} viewBox="0 0 660 230" className="wai-flow-svg" role="img" aria-label={`${m.name}: ${m.inA.title} and ${m.inB.title} go in, ${m.out.title} come out`}>
        <path d="M190,55 C225,55 225,100 258,108" className="wai-flow-wire" />
        <path d="M190,175 C225,175 225,130 258,122" className="wai-flow-wire" />
        <path d="M418,115 L468,115" className="wai-flow-wire" />
        <Box x={10} y={18} w={180} h={76} tone={mode === 'ml' ? 'data' : 'rules'} {...m.inA} />
        <Box x={10} y={138} w={180} h={76} tone={mode === 'ml' ? 'answers' : 'data'} {...m.inB} />
        <g className="wai-flow-engine">
          <rect x={258} y={60} width={160} height={110} rx={16} />
          <text x={338} y={104} textAnchor="middle" className="wai-flow-title">
            {mode === 'ml' ? '⚙️' : '🖥'} {m.box.title}
          </text>
          <text x={338} y={126} textAnchor="middle" className="wai-flow-sub">
            {m.box.sub}
          </text>
        </g>
        <Box x={470} y={76} w={180} h={78} tone={mode === 'ml' ? 'rules' : 'answers'} {...m.out} />
      </svg>
      <div className="wai-demo-foot">
        <span className="wai-muted">{m.note}</span>
      </div>
    </div>
  )
}
