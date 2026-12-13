# AIML

Hands-on course: **On-Device AI for Dynamic NPCs**.

The course website lives in [`web/`](web/) (Vite + React + TypeScript + React Router).
Once deployed, it is available at <https://niranjangirhe.github.io/AIML-course/>.

```bash
cd web
npm install
npm run dev
```

Then open http://localhost:5173.

GitHub Pages deploys the site from `main` using the workflow in
`.github/workflows/pages.yml`. The workflow builds `web/` and publishes it
automatically after each push to `main`.

## Structure

| Route | Page |
| --- | --- |
| `/` | Course roadmap: every part, module and topic |
| `/modules/<module-id>` | Module overview: topics, project, progress |
| `/modules/<module-id>/<topic-slug>` | Topic lesson page, with sidebar, outline and previous/next links |

- **Roadmap data:** `web/src/data/curriculum.ts` (parts, modules, topics, subtopics). Topic slugs come from topic titles.
- **Lesson content:** add `web/src/content/<module-id>/<topic-slug>.tsx` with a default-exported component. It is picked up automatically; topics without a file show an outline placeholder.
- **Each lesson is hand-built** (own markup, CSS and JS; no shared template). Put its demos and stylesheet in a sibling folder, `web/src/content/<module-id>/<topic-slug>/`, prefix its CSS classes, and give each section the id `slugify(subtopic)` so the "On this page" outline links work. Example: `content/orientation/what-ai-and-ml-are.tsx`.
- **Progress:** "Mark as complete" is saved in the browser's localStorage.
