import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>Not here yet</h1>
      <p>This page doesn’t exist yet. Lessons will appear as the course grows.</p>
      <Link to="/">Back to the roadmap</Link>
    </main>
  )
}
