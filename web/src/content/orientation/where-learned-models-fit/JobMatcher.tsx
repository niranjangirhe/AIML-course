import { useState } from 'react'
import { Demo } from './ui'

type Kind = 'classifier' | 'slm' | 'memory' | 'policy' | 'rules'

const kinds: Record<Kind, { icon: string; name: string; what: string; example: string }> = {
  classifier: { icon: '🏷', name: 'Classifier', what: 'Picks a label from a fixed list.', example: 'GLiClass tagging a line as “threat”, “bribe” or “greeting”' },
  slm: { icon: '💬', name: 'Small language model', what: 'Writes new text.', example: 'Qwen3-0.6B or SmolLM2 writing the guard’s reply' },
  memory: { icon: '🗂', name: 'Memory lookup', what: 'Finds past events that match now.', example: 'Embeddings that fetch “the hooded briber from last winter”' },
  policy: { icon: '🦾', name: 'RL policy', what: 'Turns body state into motor actions, many times a second.', example: 'An active ragdoll that keeps its balance when hit' },
  rules: { icon: '📜', name: 'Keep it as rules', what: 'Hand-written logic. Exact and cheap.', example: 'A* pathfinding, a door state machine' },
}

const tasks: { text: string; answer: Kind; why: string }[] = [
  { text: 'Is the player’s typed message a threat, a bribe or a greeting?', answer: 'classifier', why: 'A fixed set of labels from messy text is a classifier’s home turf.' },
  { text: 'Write the guard’s reply in its own voice.', answer: 'slm', why: 'Only a language model can produce fresh sentences.' },
  { text: 'Recall what this traveller did on earlier visits.', answer: 'memory', why: 'Store events, then fetch the ones that match the current moment.' },
  { text: 'Keep a stumbling guard on its feet after an explosion.', answer: 'policy', why: 'Continuous balance control is a classic reinforcement learning job (your Sketch I).' },
  { text: 'Find a route from the gate to the barracks.', answer: 'rules', why: 'A* already finds the best route, exactly and quickly. Learning would only add risk.' },
  { text: 'Never let someone flagged as wanted through the gate.', answer: 'rules', why: 'A hard guarantee must be a rule. A model that is right 95% of the time is wrong here 1 time in 20.' },
]

export default function JobMatcher() {
  const [picked, setPicked] = useState<Record<number, Kind>>({})
  const score = tasks.filter((t, i) => picked[i] === t.answer).length
  const done = Object.keys(picked).length

  return (
    <Demo title="Hire the right model for each job" right={<span className="wlf-muted">{done === tasks.length ? `${score}/${tasks.length} matched` : `${done}/${tasks.length} answered`}</span>}>
      <div className="wlf-kinds">
        {(Object.keys(kinds) as Kind[]).map((k) => (
          <div key={k} className={`wlf-kind wlf-kind-${k}`}>
            <span>{kinds[k].icon}</span>
            <strong>{kinds[k].name}</strong>
            <em>{kinds[k].what}</em>
          </div>
        ))}
      </div>
      <ol className="wlf-match">
        {tasks.map((t, i) => {
          const p = picked[i]
          return (
            <li key={i} className={p ? (p === t.answer ? 'is-right' : 'is-wrong') : ''}>
              <p>{t.text}</p>
              <div className="wlf-match-btns">
                {(Object.keys(kinds) as Kind[]).map((k) => (
                  <button
                    key={k}
                    disabled={p !== undefined}
                    title={kinds[k].name}
                    className={`wlf-match-btn ${p !== undefined && k === t.answer ? 'is-answer' : ''} ${p === k && k !== t.answer ? 'is-wrong' : ''}`}
                    onClick={() => setPicked((s) => ({ ...s, [i]: k }))}
                  >
                    {kinds[k].icon} <span>{kinds[k].name}</span>
                  </button>
                ))}
              </div>
              {p && (
                <p className="wlf-match-why">
                  {p === t.answer ? '✓ ' : `✗ Better: ${kinds[t.answer].name}. `}
                  {t.why} <span className="wlf-muted">e.g. {kinds[t.answer].example}.</span>
                </p>
              )}
            </li>
          )
        })}
      </ol>
      {done > 0 && (
        <div className="wlf-demo-foot">
          <button className="wlf-btn wlf-btn-ghost" onClick={() => setPicked({})}>
            Start over
          </button>
        </div>
      )}
    </Demo>
  )
}

// Your two main prototypes, drawn as stacks of jobs.
const sketches = [
  {
    name: 'Sketch I',
    title: 'Physics-driven reactions',
    face: '🤸',
    layers: [
      { k: 'classifier' as Kind, text: 'Decision model (Laya / GLiClass): how hard was I hit, and by what?' },
      { k: 'policy' as Kind, text: 'Active ragdoll: stay balanced, stagger or fall' },
      { k: 'rules' as Kind, text: 'Game loop, physics engine, animation blending' },
    ],
  },
  {
    name: 'Sketch II',
    title: 'A shopkeeper NPC with memory',
    face: '🛒',
    layers: [
      { k: 'classifier' as Kind, text: 'GLiClass: what does the customer want? are they a threat?' },
      { k: 'memory' as Kind, text: 'Memory of past visits and events' },
      { k: 'slm' as Kind, text: 'Qwen3-0.6B / SmolLM2: what the shopkeeper says' },
      { k: 'rules' as Kind, text: 'Shop logic, prices, inventory, the “no thieves” guarantee' },
    ],
  },
]

export function SketchStacks() {
  return (
    <div className="wlf-sketches">
      {sketches.map((s) => (
        <div key={s.name} className="wlf-sketch">
          <div className="wlf-sketch-head">
            <span className="wlf-sketch-face">{s.face}</span>
            <div>
              <span className="wlf-muted">{s.name}</span>
              <strong>{s.title}</strong>
            </div>
          </div>
          <ul>
            {s.layers.map((l, i) => (
              <li key={i} className={`wlf-kind-${l.k}`} style={{ animationDelay: `${i * 120}ms` }}>
                <span>{kinds[l.k].icon}</span>
                {l.text}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
