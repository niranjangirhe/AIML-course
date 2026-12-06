import { useEffect, useRef, useState } from 'react'
import { Demo } from './ui'

type World = { customer: boolean; thief: boolean; empty: boolean }
type Kind = 'selector' | 'sequence' | 'condition' | 'action'
type Node = { id: string; kind: Kind; label: string; test?: (w: World) => boolean; children?: Node[] }
type Status = 'running' | 'success' | 'failure'

const tree: Node = {
  id: 'root',
  kind: 'selector',
  label: 'What should Mira do? (try each until one works)',
  children: [
    {
      id: 'thief',
      kind: 'sequence',
      label: 'Stop a thief',
      children: [
        { id: 'c-thief', kind: 'condition', label: 'Is the customer a known thief?', test: (w) => w.customer && w.thief },
        { id: 'a-shout', kind: 'action', label: 'Shout “Out of my shop!”' },
        { id: 'a-lock', kind: 'action', label: 'Lock the till' },
      ],
    },
    {
      id: 'serve',
      kind: 'sequence',
      label: 'Serve a customer',
      children: [
        { id: 'c-cust', kind: 'condition', label: 'Is a customer at the counter?', test: (w) => w.customer },
        { id: 'c-stock', kind: 'condition', label: 'Is the item in stock?', test: (w) => !w.empty },
        { id: 'a-greet', kind: 'action', label: 'Greet them by name' },
        { id: 'a-sell', kind: 'action', label: 'Sell the item' },
      ],
    },
    {
      id: 'restock',
      kind: 'sequence',
      label: 'Restock the shelves',
      children: [
        { id: 'c-empty', kind: 'condition', label: 'Is a shelf empty?', test: (w) => w.empty },
        { id: 'a-fetch', kind: 'action', label: 'Fetch stock from the cellar' },
      ],
    },
    { id: 'a-polish', kind: 'action', label: 'Polish the counter' },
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

export default function MiraTree() {
  const [world, setWorld] = useState<World>({ customer: true, thief: false, empty: false })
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

  const set = (k: keyof World, v: boolean) =>
    setWorld((w) => {
      const n = { ...w, [k]: v }
      if (k === 'thief' && v) n.customer = true
      if (k === 'customer' && !v) n.thief = false
      return n
    })

  return (
    <Demo title="Mira’s behavior tree, one tick at a time">
      <div className="cga-bt">
        <div className="cga-bt-world">
          <p className="cga-meter-label">The shop right now</p>
          <label className="cga-check">
            <input type="checkbox" checked={world.customer} onChange={(e) => set('customer', e.target.checked)} />
            🧑 Customer at the counter
          </label>
          <label className="cga-check">
            <input type="checkbox" checked={world.thief} onChange={(e) => set('thief', e.target.checked)} />
            🦹 …and they are a known thief
          </label>
          <label className="cga-check">
            <input type="checkbox" checked={world.empty} onChange={(e) => set('empty', e.target.checked)} />
            📦 A shelf is empty
          </label>
          <div className="cga-bt-mira">
            <span className="cga-bt-face">🧝‍♀️</span>
            <div aria-live="polite">
              <p className="cga-meter-label">Mira does</p>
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
