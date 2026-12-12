# Websy

Websy is the developer portfolio of Jerahmeel Njoku. The Vite frontend lives in `frontend/`.

```sh
cd frontend
pnpm install --frozen-lockfile
pnpm dev
```

```sh
pnpm typecheck
pnpm lint
pnpm build
pnpm test:e2e
```

The end-to-end suite runs against the production build in Google Chrome. For Vercel, set the project root to `frontend` and use the Vite preset. The home page uses section links alongside dedicated routes for the project index, individual case studies, development packages, and About.

Project and package content lives in `frontend/src/data/`. Public contact methods are managed in `frontend/src/data/contact.ts`. The contact form validates locally and opens an email draft. Package quote links prefill the subject and project type.

FixFlow uses a screenshot of its live public site, Websy Resume uses the supplied original WebP, and Afield uses a labeled concept mockup. Add verified repository and live URLs to `frontend/src/data/projects.ts` when available. The project grid and case studies show those links automatically.

The hero uses Jerahmeel's background-removed photograph at `frontend/src/assets/portrait.webp`. The CV is a one-page summary drawn from the supplied brief, and its editable source is `frontend/docs/cv.html`.

Light mode is the default. The navigation toggle saves the selected theme under `websy-theme` and restores it before the app loads. The technology section uses two accessible CSS-driven marquees with locally bundled brand marks; they pause offscreen, on hover, on request, and when the tab is hidden.

Engineering notes are clearly labeled draft ideas. Milestones have no invented dates or credentials. Typed interfaces for future projects, articles, certifications, content and contact live in `frontend/src/types/portfolio.ts` and `frontend/src/services/portfolio.ts`. No backend is connected yet.
