import { useMemo, useState } from 'react'
import { Demo } from './ui'

type Fact = 'hasSword' | 'hasBow' | 'hasArrows' | 'doorLocked' | 'keyOnHook' | 'hasKey' | 'knowsWhere' | 'near' | 'stopped'
type World = Record<Fact, boolean>

const factText: Record<Fact, string> = {
  hasSword: 'has a sword',
  hasBow: 'has a bow',
  hasArrows: 'has arrows',
  doorLocked: 'door is locked',
  keyOnHook: 'key on the hook',
  hasKey: 'holds the key',
  knowsWhere: 'knows where you are',
  near: 'is next to you',
  stopped: 'intruder stopped',
}

const factNot: Record<Fact, string> = {
  hasSword: 'no sword',
  hasBow: 'no bow',
  hasArrows: 'no arrows',
  doorLocked: 'door is unlocked',
  keyOnHook: 'key gone from the hook',
  hasKey: 'no key yet',
  knowsWhere: 'doesn’t know where you are',
  near: 'not next to you',
  stopped: 'intruder still free',
}
const say = ([f, v]: Cond) => (v ? factText[f] : factNot[f])

type Cond = [Fact, boolean]
type Action = { id: string; icon: string; label: string; cost: number; pre: Cond[]; eff: Cond[] }

// The designer writes only these small, separate actions. The planner chains them.
const actions: Action[] = [
  { id: 'search', icon: '🔦', label: 'Search the courtyard', cost: 3, pre: [['knowsWhere', false]], eff: [['knowsWhere', true]] },
  { id: 'grab', icon: '🗝', label: 'Grab the key', cost: 1, pre: [['keyOnHook', true], ['hasKey', false]], eff: [['hasKey', true], ['keyOnHook', false]] },
  { id: 'unlock', icon: '🚪', label: 'Unlock the door', cost: 1, pre: [['doorLocked', true], ['hasKey', true]], eff: [['doorLocked', false]] },
  { id: 'walk', icon: '🏃', label: 'Run to the intruder', cost: 2, pre: [['knowsWhere', true], ['doorLocked', false]], eff: [['near', true]] },
  { id: 'sword', icon: '⚔️', label: 'Sword attack', cost: 1, pre: [['hasSword', true], ['near', true]], eff: [['stopped', true]] },
  { id: 'arrows', icon: '🏹', label: 'Fetch arrows from the armoury', cost: 4, pre: [['hasBow', true], ['hasArrows', false]], eff: [['hasArrows', true]] },
  { id: 'shoot', icon: '🎯', label: 'Shoot through the window', cost: 2, pre: [['hasBow', true], ['hasArrows', true], ['knowsWhere', true]], eff: [['stopped', true]] },
  { id: 'bell', icon: '🔔', label: 'Ring the alarm bell (backup comes)', cost: 10, pre: [], eff: [['stopped', true]] },
]

const facts = Object.keys(factText) as Fact[]
const enc = (w: World) => facts.map((f) => (w[f] ? '1' : '0')).join('')

// Cheapest-first search over world states (uniform-cost search, the core of A*).
function plan(start: World) {
  const frontier: { w: World; cost: number; steps: Action[] }[] = [{ w: start, cost: 0, steps: [] }]
  const seen = new Set<string>()
  let explored = 0
  while (frontier.length) {
    frontier.sort((a, b) => a.cost - b.cost)
    const cur = frontier.shift()!
    const k = enc(cur.w)
    if (seen.has(k)) continue
    seen.add(k)
    explored++
    if (cur.w.stopped) return { steps: cur.steps, cost: cur.cost, explored }
    for (const a of actions) {
      if (!a.pre.every(([f, v]) => cur.w[f] === v)) continue
      const n = { ...cur.w }
      a.eff.forEach(([f, v]) => (n[f] = v))
      frontier.push({ w: n, cost: cur.cost + a.cost, steps: [...cur.steps, a] })
    }
  }
  return { steps: [] as Action[], cost: 0, explored }
}

const toggles: Fact[] = ['hasSword', 'hasBow', 'hasArrows', 'doorLocked', 'keyOnHook', 'knowsWhere']
const toggleIcon: Partial<Record<Fact, string>> = { hasSword: '⚔️', hasBow: '🏹', hasArrows: '➶', doorLocked: '🔒', keyOnHook: '🗝', knowsWhere: '📍' }

export default function GuardGoap() {
  const [w, setW] = useState<World>({
    hasSword: true,
    hasBow: false,
    hasArrows: false,
    doorLocked: true,
    keyOnHook: true,
    hasKey: false,
    knowsWhere: false,
    near: false,
    stopped: false,
  })
  const result = useMemo(() => plan(w), [w])
  const key = enc(w)

  return (
    <Demo title="The guard plans its own way to stop you">
      <div className="cga-goap">
        <div className="cga-goap-world">
          <p className="cga-meter-label">Goal</p>
          <p className="cga-goap-goal">🎯 Intruder stopped</p>
          <p className="cga-meter-label">What is true right now? (toggle)</p>
          {toggles.map((f) => (
            <label key={f} className={`cga-check ${w[f] ? 'is-on' : ''}`}>
              <input type="checkbox" checked={w[f]} onChange={(e) => setW((s) => ({ ...s, [f]: e.target.checked }))} />
              {toggleIcon[f]} {f === 'doorLocked' ? 'The door is locked' : f === 'keyOnHook' ? 'The key hangs on its hook' : `Guard ${factText[f]}`}
            </label>
          ))}
        </div>
        <div className="cga-goap-plan" key={key} aria-live="polite">
          <p className="cga-meter-label">
            Plan found by searching {result.explored} possible situations · total cost {result.cost}
          </p>
          <ol>
            {result.steps.map((a, i) => (
              <li key={a.id} style={{ animationDelay: `${i * 180}ms` }}>
                <span className="cga-goap-icon">{a.icon}</span>
                <div>
                  <strong>{a.label}</strong>
                  <span className="cga-muted">
                    {a.pre.length ? `needs: ${a.pre.map(say).join(', ')}` : 'needs: nothing'} → makes:{' '}
                    {a.eff.map(say).join(', ')}
                  </span>
                </div>
                <span className="cga-goap-cost">{a.cost}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <details className="cga-goap-all">
        <summary>All eight actions the designer wrote (the guard combines them itself)</summary>
        <ul>
          {actions.map((a) => (
            <li key={a.id} className={result.steps.includes(a) ? 'is-used' : ''}>
              {a.icon} <strong>{a.label}</strong> <span className="cga-muted">cost {a.cost}</span>
            </li>
          ))}
        </ul>
      </details>
      <p className="cga-muted cga-demo-note">
        Try: give the guard a bow and arrows. Take its sword. Hide the key. Nobody wrote “if no key, ring the bell”: the
        planner discovers it.
      </p>
    </Demo>
  )
}
