const cols = [
  { name: 'Classical ML', sub: 'small and fast: trees, linear models' },
  { name: 'Neural networks', sub: 'layers of simple units' },
  { name: 'Language models', sub: 'huge neural networks trained on text' },
]

const rows = [
  {
    name: 'Supervised',
    sub: 'examples + answers',
    cells: [
      { text: 'Decision tree: will this customer steal from Mira again?', mine: false },
      { text: 'Face unlock; recognizing a player’s gesture', mine: false },
      { text: 'Tagging what a player said as a threat, a haggle or a greeting', mine: true },
    ],
  },
  {
    name: 'Unsupervised',
    sub: 'no answers, find structure',
    cells: [
      { text: 'k-means: group players into play styles', mine: false },
      { text: 'Spotting unusual behavior, like a cheating bot', mine: false },
      { text: 'Pre-training: guessing the next word in billions of sentences*', mine: false },
    ],
  },
  {
    name: 'Reinforcement',
    sub: 'trial, error, rewards',
    cells: [
      { text: 'The dog-and-bone grid above (a table of values)', mine: false },
      { text: 'An active ragdoll that learns to keep its balance', mine: true },
      { text: 'Tuning a chatbot with human thumbs-up ratings', mine: false },
    ],
  },
]

export default function FamilyMap() {
  return (
    <div className="wai-demo">
      <div className="wai-demo-head">
        <span className="wai-demo-tag">Map</span>
        <span>Two questions: how does it learn, and what learns?</span>
        <span className="wai-legend">
          <span>
            <i className="wai-dot wai-dot-mine" /> close to your prototypes
          </span>
        </span>
      </div>
      <div className="wai-map" role="table">
        <div role="row" className="wai-map-row wai-map-headrow">
          <div role="columnheader" className="wai-map-corner">
            <span>what learns →</span>
            <span>how it learns ↓</span>
          </div>
          {cols.map((c) => (
            <div role="columnheader" key={c.name} className="wai-map-col">
              <strong>{c.name}</strong>
              <span>{c.sub}</span>
            </div>
          ))}
        </div>
        {rows.map((r) => (
          <div role="row" key={r.name} className="wai-map-row">
            <div role="rowheader" className="wai-map-rowhead">
              <strong>{r.name}</strong>
              <span>{r.sub}</span>
            </div>
            {r.cells.map((c) => (
              <div role="cell" key={c.text} className={`wai-map-cell ${c.mine ? 'is-mine' : ''}`}>
                {c.text}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="wai-demo-foot">
        <span className="wai-muted">
          * Strictly this is <em>self-supervised</em> learning: the “answers” (the next words) come free from the text
          itself, so no person has to label anything. You will meet it again in the language-model modules.
        </span>
      </div>
    </div>
  )
}
