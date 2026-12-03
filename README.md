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

The end-to-end suite runs against the production build in Google Chrome. For Vercel, set the project root to `frontend` and use the Vite preset. The public portfolio is one page at `/`; navigation uses section hashes, and legacy page URLs redirect to `/`.

Project content lives in `src/data/` and is exposed through typed interfaces in `src/services/`. The contact form validates locally and opens an email draft. Connect a real contact service before enabling direct submissions.

FixFlow and Afield use labeled illustrative mockups. The remaining project images are from the original portfolio. Add verified project repository/live URLs to `frontend/src/data/projects.ts` when available; the detail overlay will show those links automatically.

The hero currently shows an abstract Websy placeholder. Place Jerahmeel's real portrait at `frontend/src/assets/portrait.webp` (PNG/JPEG also supported) and rebuild to show it. The CV is a one-page summary drawn from the supplied brief, and its editable source is `frontend/docs/cv.html`.

Engineering notes are clearly labeled draft ideas. Milestones have no invented dates or credentials. Typed interfaces for future projects, articles, certifications, content and contact live in `frontend/src/types/portfolio.ts` and `frontend/src/services/portfolio.ts`. No backend is connected yet.
