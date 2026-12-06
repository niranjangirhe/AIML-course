import { useState } from 'react'

const rings = [
  {
    id: 'ai',
    label: 'Artificial intelligence',
    short: 'AI',
    r: 186,
    tone: 'a',
    what: 'Any technique that makes a computer behave in a smart way: sensing, deciding and acting.',
    analogy: 'Like the word “sport”: a huge umbrella that covers very different things.',
    examples: ['Chess engines', 'Route planning in maps apps', 'Stealth-game guards', 'Rule-based “expert systems”'],
    game: 'All NPC behavior counts as game AI, even pure if-then rules with no learning.',
  },
  {
    id: 'ml',
    label: 'Machine learning',
    short: 'ML',
    r: 141,
    tone: 'b',
    what: 'AI that learns its behavior from examples, instead of a person writing every rule.',
    analogy: 'Like learning to ride a bike by trying and wobbling, not by reading a manual.',
    examples: ['Spam filters', 'Shopping and video recommendations', 'Card-fraud detection'],
    game: 'Predicting whether a customer will steal from Mira, learned from records of past players.',
  },
  {
    id: 'dl',
    label: 'Deep learning',
    short: 'DL',
    r: 96,
    tone: 'c',
    what: 'Machine learning with neural networks: many layers of tiny number-crunching units stacked on top of each other.',
    analogy: 'Like an assembly line: the first stations spot edges, the next spot shapes, the last spot whole faces.',
    examples: ['Face unlock', 'Voice assistants hearing speech', 'Photo search (“show me beaches”)'],
    game: 'An active ragdoll that learns to keep its balance when hit (your Sketch I).',
  },
  {
    id: 'gen',
    label: 'Generative AI',
    short: 'Gen AI',
    r: 52,
    tone: 'd',
    what: 'Deep learning models that create new things: text, images, music, speech. Language models are the text kind.',
    analogy: 'Like your phone’s autocomplete, if it had read a whole library and could keep going for pages.',
    examples: ['Chatbots', 'Image generators', 'Coding assistants'],
    game: 'Mira speaking lines no writer scripted, using a small model such as Qwen3-0.6B (your Sketch II).',
  },
]

const BOTTOM = 392

export default function AiCircles() {
  const [active, setActive] = useState('ml')
  const ring = rings.find((r) => r.id === active)!

  return (
    <div className="wai-demo">
      <div className="wai-demo-head">
        <span className="wai-demo-tag">Explore</span>
        <span>Click a circle</span>
      </div>
      <div className="wai-circles">
        <svg viewBox="0 0 400 400" className="wai-circles-svg" role="img" aria-label="Nested circles: AI contains ML, which contains deep learning, which contains generative AI">
          {rings.map((r) => (
            <g
              key={r.id}
              className={`wai-ring wai-ring-${r.tone} ${active === r.id ? 'is-on' : ''}`}
              onClick={() => setActive(r.id)}
              onMouseEnter={() => setActive(r.id)}
              tabIndex={0}
              role="button"
              aria-label={r.label}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActive(r.id)}
            >
              <circle cx={200} cy={BOTTOM - r.r} r={r.r} />
              <text x={200} y={BOTTOM - 2 * r.r + (r.id === 'gen' ? 58 : 30)} textAnchor="middle">
                {r.id === 'gen' ? r.short : r.label}
              </text>
            </g>
          ))}
        </svg>
        <div className={`wai-circles-panel wai-tone-${ring.tone}`} aria-live="polite">
          <p className="wai-circles-title">{ring.label}</p>
          <p>{ring.what}</p>
          <p className="wai-circles-analogy">💡 {ring.analogy}</p>
          <p className="wai-circles-sub">Everyday examples</p>
          <ul>
            {ring.examples.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
          <p className="wai-circles-sub">In games</p>
          <p>{ring.game}</p>
        </div>
      </div>
    </div>
  )
}
