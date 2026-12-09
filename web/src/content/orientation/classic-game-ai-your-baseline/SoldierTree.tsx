import { useEffect, useRef, useState } from 'react'
import { Demo } from './ui'

type World = { enemy: boolean; grenade: boolean; empty: boolean }
type Kind = 'selector' | 'sequence' | 'condition' | 'action'
type Node = { id: string; kind: Kind; label: string; test?: (w: World) => boolean; children?: Node[] }
type Status = 'running' | 'success' | 'failure'

// A classic combat soldier tree, in the spirit of the Halo 2 example from the AI and Games video.
const tree: Node = {
  id: 'root',
  kind: 'selector',
  label: 'What should the soldier do? (try each until one works)',
  children: [
    {
      id: 'grenade',
      kind: 'sequence',
      label: 'Escape a grenade',
      children: [
        { id: 'c-grenade', kind: 'condition', label: 'Did a grenade land nearby?', test: (w) => w.grenade },
        { id: 'a-shout', kind: 'action', label: 'Shout “Grenade!”' },
        { id: 'a-dive', kind: 'action', label: 'Dive away from it' },
      ],
    },
    {
      id: 'fight',
      kind: 'sequence',
      label: 'Fight the player',
      children: [
        { id: 'c-see', kind: 'condition', label: 'Can I see the player?', test: (w) => w.enemy },
        { id: 'c-ammo', kind: 'condition', label: 'Do I have ammo?', test: (w) => !w.empty },
        { id: 'a-cover', kind: 'action', label: 'Move to cover' },
        { id: 'a-fire', kind: 'action', label: 'Fire a burst' },
      ],
    },
    {
      id: 'reload',
      kind: 'sequence',
      label: 'Reload',
      children: [
        { id: 'c-empty', kind: 'condition', label: 'Is my magazine empty?', test: (w) => w.empty },
        { id: 'a-reload', kind: 'action', label: 'Duck down and reload' },
      ],
    },
    { id: 'a-patrol', kind: 'action', label: 'Patrol the route' },
  ],
}

// Walk the tree exactly like a behavior tree "tick" and record every visit, so we can replay it.
function tick(node: Node, w: World, trace: { id: string; status: Status }[]): Status {
  trace.push({ id: node.id, status: 'running' })
  let result: Status
  if (node.kind === 'condition') result = node.test!(w) ? 'success' : 'failure'
  else if (node.kind === 'action') result = 'success'
  else if (node.kind === 'sequence') {
    result = 'success'
    for (const c of node.children!) if (tick(c, w, trace) === 'failure') {
      result = 'failure'
      break
    }
  } else {
    result = 'failure'
    for (const c of node.children!) if (tick(c, w, trace) === 'success') {
      result = 'success'
      break
    }
  }
  trace.push({ id: node.id, status: result })
  return result
}

const kindIcon: Record<Kind, string> = { selector: '?', sequence: '→', condition: '🔍', action: '⚡' }
const kindName: Record<Kind, string> = { selector: 'Selector', sequence: 'Sequence', condition: 'Condition', action: 'Action' }

function Row({ node, status, depth }: { node: Node; status: Record<string, Status>; depth: number }) {
  const s = status[node.id]
  return (
    <li className={`cga-bt-node cga-bt-${node.kind}`}>
      <div className={`cga-bt-row ${s ? `is-${s}` : ''}`} style={{ marginLeft: depth * 22 }}>
        <span className="cga-bt-icon" title={kindName[node.kind]}>
          {kindIcon[node.kind]}
        </span>
        <span className="cga-bt-label">{node.label}</span>
        {s && <span className="cga-bt-status">{s === 'running' ? '…' : s === 'success' ? '✓' : '✗'}</span>}
      </div>
      {node.children && (
        <ul>
          {node.children.map((c) => (
            <Row key={c.id} node={c} status={status} depth={depth + 1} />
          ))}
        </ul>
      )}
    </li>
  )
}

export default function SoldierTree() {
  const [world, setWorld] = useState<World>({ enemy: true, grenade: false, empty: false })
  const [status, setStatus] = useState<Record<string, Status>>({})
  const [doing, setDoing] = useState<string[]>([])
  const timer = useRef<number | undefined>(undefined)

  const run = (w: World) => {
    window.clearInterval(timer.current)
    const trace: { id: string; status: Status }[] = []
    tick(tree, w, trace)
    setStatus({})
    setDoing([])
    let i = 0
    timer.current = window.setInterval(() => {
      const t = trace[i++]
      if (!t) return window.clearInterval(timer.current)
      setStatus((s) => ({ ...s, [t.id]: t.status }))
      if (t.status === 'success' && t.id.startsWith('a-')) {
        const label = findLabel(tree, t.id)
        if (label) setDoing((d) => [...d, label])
      }
    }, 260)
  }

  useEffect(() => {
    run(world)
    return () => window.clearInterval(timer.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [world])

  const set = (k: keyof World, v: boolean) => setWorld((w) => ({ ...w, [k]: v }))

  return (
    <Demo title="A soldier’s behavior tree, one tick at a time">
      <div className="cga-bt">
        <div className="cga-bt-world">
          <p className="cga-meter-label">The battlefield right now</p>
          <label className="cga-check">
            <input type="checkbox" checked={world.enemy} onChange={(e) => set('enemy', e.target.checked)} />
            🧍 Player is in sight
          </label>
          <label className="cga-check">
            <input type="checkbox" checked={world.grenade} onChange={(e) => set('grenade', e.target.checked)} />
            💣 A grenade just landed nearby
          </label>
          <label className="cga-check">
            <input type="checkbox" checked={world.empty} onChange={(e) => set('empty', e.target.checked)} />
            🔫 Magazine is empty
          </label>
          <div className="cga-bt-agent">
            <span className="cga-bt-face">🪖</span>
            <div aria-live="polite">
              <p className="cga-meter-label">The soldier does</p>
              {doing.length ? (
                <ol>
                  {doing.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ol>
              ) : (
                <p className="cga-muted">thinking…</p>
              )}
            </div>
          </div>
          <button className="cga-btn" onClick={() => run(world)}>
            ↻ Tick again
          </button>
        </div>
        <ul className="cga-bt-tree">
          <Row node={tree} status={status} depth={0} />
        </ul>
      </div>
      <div className="cga-legend-row">
        <span>
          <b className="cga-bt-key">?</b> Selector: try children top to bottom, stop at the first success
        </span>
        <span>
          <b className="cga-bt-key">→</b> Sequence: do children in order, stop at the first failure
        </span>
        <span>🔍 Condition: a yes/no check</span>
        <span>⚡ Action: do something</span>
      </div>
    </Demo>
  )
}

function findLabel(n: Node, id: string): string | undefined {
  if (n.id === id) return n.label
  for (const c of n.children ?? []) {
    const l = findLabel(c, id)
    if (l) return l
  }
}
