import { useState } from 'react'
import { Demo } from './ui'

type Job = {
  id: string
  icon: string
  name: string
  question: string
  rules: string
  learned: string
  verdict: 'rules' | 'model' | 'either'
  note: string
}

const jobs: Job[] = [
  {
    id: 'perceive',
    icon: '👁',
    name: 'Perceive',
    question: 'What just happened?',
    rules: 'If the text contains “let” and “through”, tag it as an entry request.',
    learned: 'A small classifier reads “mind if I slip past, friend?” and tags it entry request, 92% sure.',
    verdict: 'model',
    note: 'Players phrase things a thousand ways. Learned models shine at messy input.',
  },
  {
    id: 'remember',
    icon: '🧠',
    name: 'Remember',
    question: 'Have I met them? What happened?',
    rules: 'Look up the player’s ID in the guard’s ledger: visits = 3, wanted = no.',
    learned: 'Find past moments that feel similar to now (“the hooded one who tried a bribe last winter”).',
    verdict: 'either',
    note: 'Hard facts (wanted = yes) belong in a table. Fuzzy recall can use a model.',
  },
  {
    id: 'decide',
    icon: '⚖️',
    name: 'Decide',
    question: 'What should I do about it?',
    rules: 'Behavior tree: wanted? → arrest. Else let through.',
    learned: 'A decision model weighs mood, memory and the request and picks “let through, but follow them”.',
    verdict: 'either',
    note: 'Learned decisions adapt; rules guarantee. Your thesis lives exactly here.',
  },
  {
    id: 'move',
    icon: '🏃',
    name: 'Move & react',
    question: 'How does my body respond?',
    rules: 'Play the “step into the gateway” animation; A* finds the route.',
    learned: 'A physics policy keeps the guard balanced when the player shoves past (Sketch I style).',
    verdict: 'either',
    note: 'Routes are solved by A*. Physical reactions are where learned control helps.',
  },
  {
    id: 'speak',
    icon: '💬',
    name: 'Speak',
    question: 'What do I say?',
    rules: 'Pick one of 20 pre-written lines: “Halt! State your business.”',
    learned: 'A small language model writes a fresh line that mentions last winter’s bribe.',
    verdict: 'model',
    note: 'Fresh dialogue is the classic job for a language model, kept on a short leash.',
  },
]

export default function JobExplode() {
  const [apart, setApart] = useState(false)
  const [mode, setMode] = useState<Record<string, 'rules' | 'learned'>>({})

  return (
    <Demo tag="Demo" title="One moment at the city gate, pulled apart">
      <div className="wlf-scene">
        <div className="wlf-scene-strip">
          <span className="wlf-scene-who">🥷</span>
          <span className="wlf-scene-bubble">“Let me through, I’ve got business in town.”</span>
          <span className="wlf-scene-arrow">→</span>
          <span className={`wlf-scene-npc ${apart ? 'is-apart' : ''}`}>💂</span>
          <span className="wlf-scene-bubble wlf-scene-reply">“After last winter’s bribe? Go on through. I’m watching you.”</span>
        </div>
        <button className="wlf-btn wlf-btn-primary" onClick={() => setApart((a) => !a)}>
          {apart ? 'Put the guard back together' : '🔍 Pull the guard apart into jobs'}
        </button>
      </div>

      <div className={`wlf-jobs ${apart ? 'is-apart' : ''}`}>
        {jobs.map((j, i) => {
          const m = mode[j.id] ?? 'rules'
          return (
            <div key={j.id} className="wlf-job" style={{ transitionDelay: apart ? `${i * 90}ms` : '0ms' }}>
              <div className="wlf-job-top">
                <span className="wlf-job-icon">{j.icon}</span>
                <div>
                  <strong>{j.name}</strong>
                  <span className="wlf-muted">{j.question}</span>
                </div>
              </div>
              <div className="wlf-toggle wlf-toggle-sm" role="radiogroup" aria-label={`${j.name}: rules or learned`}>
                <button role="radio" aria-checked={m === 'rules'} className={m === 'rules' ? 'is-on' : ''} onClick={() => setMode((s) => ({ ...s, [j.id]: 'rules' }))}>
                  📜 Rules
                </button>
                <button role="radio" aria-checked={m === 'learned'} className={m === 'learned' ? 'is-on' : ''} onClick={() => setMode((s) => ({ ...s, [j.id]: 'learned' }))}>
                  🤖 Learned
                </button>
              </div>
              <p className="wlf-job-text" key={m}>
                {m === 'rules' ? j.rules : j.learned}
              </p>
              <p className="wlf-job-note">
                <span className={`wlf-pill wlf-pill-${j.verdict}`}>{j.verdict === 'model' ? 'model helps a lot' : j.verdict === 'rules' ? 'rules win' : 'it depends'}</span> {j.note}
              </p>
            </div>
          )
        })}
      </div>
    </Demo>
  )
}
