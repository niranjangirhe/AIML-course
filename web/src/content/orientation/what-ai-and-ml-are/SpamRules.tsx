import { useState } from 'react'

const emails = [
  { from: 'prizes@luckydraw.biz', text: 'WINNER!!! You won a FREE cruise. Click here to claim', spam: true },
  { from: 'Sam (friend)', text: 'Are you free for lunch tomorrow?', spam: false },
  { from: 'promo@x7-deals.ru', text: 'Congratu1ations, y0u have been selected for a pr1ze', spam: true },
  { from: 'Priya (teammate)', text: 'Click here to see the photos from Saturday’s match', spam: false },
  { from: 'security@bankk-alerts.com', text: 'URGENT: your account is locked. Verify your password now', spam: true },
  { from: 'orders@bookshop.com', text: 'Your order #4821 has shipped', spam: false },
  { from: 'Mom', text: 'Call me when you land!!!', spam: false },
  { from: 'pharma@cheap-meds.net', text: 'Limited offer: cheap meds, no prescription needed', spam: true },
  { from: 'Professor Rao', text: 'Lab meeting moved to 3pm, urgent paperwork due Friday', spam: false },
  { from: 'claims@intl-lottery.org', text: 'You are our lucky winner. Reply with your bank details', spam: true },
]

const rules = [
  { id: 'free', label: 'contains “free”', test: (t: string) => /\bfree\b/i.test(t) },
  { id: 'winner', label: 'contains “winner”', test: (t: string) => /winner/i.test(t) },
  { id: 'click', label: 'contains “click here”', test: (t: string) => /click here/i.test(t) },
  { id: 'bang', label: 'has “!!!”', test: (t: string) => /!!!/.test(t) },
  { id: 'urgent', label: 'contains “urgent”', test: (t: string) => /urgent/i.test(t) },
  { id: 'offer', label: 'contains “offer”', test: (t: string) => /offer/i.test(t) },
  { id: 'password', label: 'contains “password”', test: (t: string) => /password/i.test(t) },
]

export default function SpamRules() {
  const [on, setOn] = useState<Record<string, boolean>>({})
  const active = rules.filter((r) => on[r.id])
  const results = emails.map((e) => {
    const hit = active.find((r) => r.test(e.text))
    return { ...e, flagged: !!hit, by: hit?.label }
  })
  const caught = results.filter((r) => r.spam && r.flagged).length
  const falseAlarms = results.filter((r) => !r.spam && r.flagged).length
  const totalSpam = emails.filter((e) => e.spam).length
  const perfect = caught === totalSpam && falseAlarms === 0

  return (
    <div className="wai-demo">
      <div className="wai-demo-head">
        <span className="wai-demo-tag">Try it</span>
        <span>Build a spam filter by hand</span>
      </div>
      <div className="wai-spam">
        <div className="wai-spam-rules">
          <p className="wai-spam-h">Your rules: flag an email if it…</p>
          {rules.map((r) => (
            <label key={r.id} className={`wai-check ${on[r.id] ? 'is-on' : ''}`}>
              <input type="checkbox" checked={!!on[r.id]} onChange={(e) => { const v = e.target.checked; setOn((s) => ({ ...s, [r.id]: v })) }} />
              {r.label}
            </label>
          ))}
          <div className="wai-spam-score" aria-live="polite">
            <div>
              <span className="wai-big">
                {caught}/{totalSpam}
              </span>
              <span>spam caught</span>
            </div>
            <div className={falseAlarms ? 'is-bad' : ''}>
              <span className="wai-big">{falseAlarms}</span>
              <span>real emails wrongly flagged</span>
            </div>
          </div>
        </div>
        <ul className="wai-spam-list">
          {results.map((r) => {
            const right = r.flagged === r.spam
            return (
              <li key={r.text} className={`${r.flagged ? 'is-flagged' : ''} ${active.length ? (right ? 'is-right' : 'is-wrong') : ''}`}>
                <span className="wai-spam-from">{r.from}</span>
                <span className="wai-spam-text">{r.text}</span>
                <span className="wai-spam-verdict">
                  {r.flagged ? '🚫 Spam folder' : '📥 Inbox'}
                  {active.length > 0 && <b>{right ? ' ✓' : r.spam ? ' ✗ missed' : ' ✗ false alarm'}</b>}
                </span>
              </li>
            )
          })}
        </ul>
      </div>
      <div className="wai-demo-foot">
        <span className="wai-muted">
          {active.length === 0
            ? 'Tick a rule to start.'
            : perfect
              ? 'Perfect! (Did you really? Tell your teacher.)'
              : caught >= 4 && falseAlarms === 0
                ? 'The best you can do here. “Congratu1ations” slips past every rule, and tomorrow spammers will invent a new spelling. A learned filter weighs thousands of clues at once and is retrained as tricks change.'
                : 'Every rule that catches spam also risks real mail (“free for lunch”, “urgent paperwork”). Keep trying: can you catch more without false alarms?'}
        </span>
      </div>
    </div>
  )
}
