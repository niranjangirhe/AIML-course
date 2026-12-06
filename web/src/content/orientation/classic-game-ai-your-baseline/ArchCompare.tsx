import { useState } from 'react'
import { Demo } from './ui'

type Arch = 'fsm' | 'bt' | 'utility' | 'goap'

const archs: Record<Arch, { name: string; icon: string; breaks: string; famous: string }> = {
  fsm: {
    name: 'State machine',
    icon: '🔁',
    breaks: 'Too many states: the arrows turn into spaghetti and the missing arrows become bugs.',
    famous: 'Pac-Man’s ghosts, Half-Life’s soldiers',
  },
  bt: {
    name: 'Behavior tree',
    icon: '🌳',
    breaks: 'Huge trees with fixed priorities. Behavior can feel rigid: it always tries the same branch first.',
    famous: 'Halo 2, most Unreal and Unity games today',
  },
  utility: {
    name: 'Utility AI',
    icon: '📊',
    breaks: 'Tuning dozens of curves by hand. Two scores close together make the NPC flip-flop.',
    famous: 'The Sims, Guild Wars 2',
  },
  goap: {
    name: 'GOAP planner',
    icon: '🧩',
    breaks: 'Planning costs CPU, and surprising plans can be hard to debug or direct.',
    famous: 'F.E.A.R., Tomb Raider (2013)',
  },
}

const traits: { label: string; scores: Record<Arch, number> }[] = [
  { label: 'Quick to build', scores: { fsm: 5, bt: 4, utility: 3, goap: 2 } },
  { label: 'Easy to debug', scores: { fsm: 4, bt: 4, utility: 3, goap: 2 } },
  { label: 'Scales to many behaviors', scores: { fsm: 1, bt: 4, utility: 4, goap: 4 } },
  { label: 'Surprising, emergent behavior', scores: { fsm: 1, bt: 2, utility: 4, goap: 5 } },
  { label: 'Designer stays in control', scores: { fsm: 5, bt: 5, utility: 3, goap: 2 } },
  { label: 'Cheap to run each frame', scores: { fsm: 5, bt: 4, utility: 4, goap: 2 } },
]

export function ArchTable() {
  const [on, setOn] = useState<Arch>('bt')
  return (
    <Demo tag="Compare" title="The four architectures side by side">
      <div className="cga-arch-tabs" role="tablist">
        {(Object.keys(archs) as Arch[]).map((a) => (
          <button key={a} role="tab" aria-selected={on === a} className={on === a ? 'is-on' : ''} onClick={() => setOn(a)}>
            <span>{archs[a].icon}</span>
            {archs[a].name}
          </button>
        ))}
      </div>
      <table className="cga-arch-table">
        <tbody>
          {traits.map((t) => (
            <tr key={t.label}>
              <th>{t.label}</th>
              {(Object.keys(archs) as Arch[]).map((a) => (
                <td key={a} className={a === on ? 'is-on' : ''} aria-label={`${archs[a].name}: ${t.scores[a]} of 5`}>
                  <span className="cga-pips">
                    {Array.from({ length: 5 }, (_, i) => (
                      <i key={i} className={i < t.scores[a] ? 'is-full' : ''} />
                    ))}
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="cga-arch-detail" key={on}>
        <p>
          <strong>⚠️ Where it breaks:</strong> {archs[on].breaks}
        </p>
        <p className="cga-muted">Used in: {archs[on].famous}</p>
      </div>
    </Demo>
  )
}

const scenarios: { text: string; answer: Arch; why: string }[] = [
  { text: 'A door that is open, closing, closed or opening.', answer: 'fsm', why: 'Four clear states and a handful of arrows: the perfect job for a state machine.' },
  { text: 'A villager who balances hunger, sleep, work and gossip all day.', answer: 'utility', why: 'Many competing needs that rise and fall: scoring each one is natural.' },
  { text: 'Soldiers who should find their own way to flank you, using cover, grenades or doors.', answer: 'goap', why: 'You want them to invent multi-step plans from a toolbox of actions.' },
  { text: 'A boss with clear phases, each with a fixed priority list of moves.', answer: 'bt', why: 'Readable priorities and reusable branches are what behavior trees are good at.' },
]

export function PickArch() {
  const [picked, setPicked] = useState<Record<number, Arch>>({})
  return (
    <Demo tag="Quick check" title="Which architecture would you reach for?">
      <div className="cga-pick">
        {scenarios.map((s, i) => {
          const p = picked[i]
          return (
            <div key={i} className="cga-pick-item">
              <p>{s.text}</p>
              <div className="cga-pick-btns">
                {(Object.keys(archs) as Arch[]).map((a) => (
                  <button
                    key={a}
                    disabled={p !== undefined}
                    className={`cga-btn ${p !== undefined && a === s.answer ? 'is-right' : ''} ${p === a && a !== s.answer ? 'is-wrong' : ''}`}
                    onClick={() => setPicked((x) => ({ ...x, [i]: a }))}
                  >
                    {archs[a].icon} {archs[a].name}
                  </button>
                ))}
              </div>
              {p !== undefined && (
                <p className="cga-pick-why">
                  {p === s.answer ? '✓ ' : '✗ Most designers would pick ' + archs[s.answer].name + '. '}
                  {s.why}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </Demo>
  )
}
