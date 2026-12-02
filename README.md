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

The end-to-end suite runs against the production build in Google Chrome. For Vercel, set the project root to `frontend` and use the Vite preset. The included rewrite supports direct links to React Router pages.

Project content lives in `src/data/` and is exposed through typed interfaces in `src/services/`. The contact form validates locally and opens an email draft. Connect a real contact service before enabling direct submissions.

FixFlow and Afield use labeled illustrative mockups. The remaining project images are from the original portfolio. The CV is a one-page summary drawn from the supplied brief, and its editable source is `frontend/docs/cv.html`.
