const events = [
  { year: '1950', kind: 'ai', title: '“Can machines think?”', text: 'Alan Turing proposes a test: if you can’t tell a machine’s answers from a person’s, call it intelligent.' },
  { year: '1956', kind: 'ai', title: 'AI gets its name', text: 'A summer workshop at Dartmouth College coins the term “artificial intelligence”.' },
  { year: '1959', kind: 'ml', title: '“Machine learning”', text: 'Arthur Samuel’s checkers program improves by playing itself, and he popularizes the term.' },
  { year: '1980', kind: 'game', title: 'Ghosts with personalities', text: 'Each Pac-Man ghost chases you with its own hand-written rule. Simple rules, lots of character.' },
  { year: '1980s', kind: 'ai', title: 'Expert systems', text: 'Companies build programs from thousands of if-then rules typed in by experts. They are brittle and costly to maintain.' },
  { year: '1997', kind: 'ai', title: 'Deep Blue wins at chess', text: 'IBM’s machine beats world champion Garry Kasparov using brute-force search and hand-tuned rules.' },
  { year: '2004–05', kind: 'game', title: 'Modern game AI', text: 'Halo 2 popularizes behavior trees; F.E.A.R. lets enemies plan with goals (GOAP). Still hand-designed.' },
  { year: '2012', kind: 'ml', title: 'Deep learning takes off', text: 'A neural network called AlexNet wins an image-recognition contest by a huge margin. Everything changes.' },
  { year: '2016', kind: 'ml', title: 'AlphaGo', text: 'Deep learning plus reinforcement learning beats Go champion Lee Sedol, a decade earlier than many expected.' },
  { year: '2017', kind: 'ml', title: 'The Transformer', text: 'The paper “Attention Is All You Need” introduces the design behind today’s language models.' },
  { year: '2022', kind: 'ml', title: 'ChatGPT', text: 'A chatbot built on a large language model reaches a million users in five days.' },
  { year: 'Today', kind: 'game', title: 'Small models, on device', text: 'Models with under a billion parameters run on phones and laptops. Your research starts here.' },
]

const kindLabel = { ai: 'Rules era', ml: 'Learning era', game: 'Games' } as const

export default function Timeline() {
  return (
    <div className="wai-demo">
      <div className="wai-demo-head">
        <span className="wai-demo-tag">Timeline</span>
        <span>75 years in 12 stops</span>
        <span className="wai-legend">
          {Object.entries(kindLabel).map(([k, l]) => (
            <span key={k}>
              <i className={`wai-dot wai-dot-${k}`} /> {l}
            </span>
          ))}
        </span>
      </div>
      <div className="wai-timeline" tabIndex={0} aria-label="Timeline, scroll sideways">
        {events.map((e) => (
          <div key={e.year + e.title} className={`wai-tl-item wai-tl-${e.kind}`}>
            <span className="wai-tl-year">{e.year}</span>
            <i className={`wai-dot wai-dot-${e.kind}`} />
            <strong>{e.title}</strong>
            <p>{e.text}</p>
          </div>
        ))}
      </div>
      <div className="wai-demo-foot">
        <span className="wai-muted">Scroll sideways →. Notice that games used hand-written rules all along. Learned NPCs are still mostly unexplored.</span>
      </div>
    </div>
  )
}
