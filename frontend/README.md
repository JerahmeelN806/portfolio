# JERAHMEEL NJOKU Portfolio

A single-page personal portfolio website built with React, TypeScript, Vite, and Tailwind CSS. It presents an introduction, biography, technical skills, and a visual summary of frontend-development services.

## Technology stack

| Tool | Role in the project |
| --- | --- |
| React 19 | Builds the UI from small, reusable components. |
| TypeScript | Adds types and compile-time checking to the React source. |
| Vite 8 | Runs the development server, enables hot module replacement, and creates the production bundle. |
| Tailwind CSS 4 | Supplies the utility classes used for responsive layout, colour, spacing, borders, and animation styling. |
| Lucide React | Provides the braces and arrow icons used in the interface. |
| Oxlint | Lints the source code. |

## How the application is organised

```
frontend/
├── index.html                 # Browser entry document and #root mount point
├── vite.config.ts             # Enables React and Tailwind Vite plugins
├── src/
│   ├── main.tsx               # Starts React and renders <App /> in Strict Mode
│   ├── App.tsx                # Composes the page sections in display order
│   ├── index.css              # Global styles, base font, page background, smooth scrolling
│   ├── data/portfolio.ts      # Profile, biography, highlights, links, and skill data
│   └── sections/              # Reusable page sections and interactions
│       ├── CursorGlow.tsx
│       ├── Navbar.tsx
│       ├── Hero.tsx
│       ├── About.tsx
│       ├── Skills.tsx
│       └── Features.tsx
└── public/                    # Static files served without processing
```

The repository root has convenience scripts that forward `dev`, `build`, and `lint` commands to this `frontend` application.

## Page construction and data flow

The browser loads `index.html`, which contains a `div` with the `root` ID. `src/main.tsx` finds that element and mounts the React application inside it. React Strict Mode is enabled during development to help reveal unsafe component behaviour.

`App.tsx` is the page composer. It renders the sections in this order:

1. `CursorGlow` adds a desktop-only cursor ring and glowing dot.
2. `Navbar` adds the fixed desktop navigation and its mobile menu.
3. `Hero` shows the name, role, social links, starfield, and call-to-action.
4. `About` shows the biography, resume link, and three highlight cards.
5. `Skills` renders two continuously scrolling skill rows.
6. `Features` renders a responsive bento-style services grid.

Content that is likely to change is separated from presentation in `src/data/portfolio.ts`. The `profile` object drives the name, role, GitHub and LinkedIn buttons; `about` drives the biography, resume link, and cards; and the `skills` array drives both marquee rows. Updating that file changes the displayed content without needing to edit the components.

## Component behaviour

### Navigation

`Navbar.tsx` uses React state (`open`) to control the mobile dropdown. On screens at the `sm` breakpoint or wider, it displays a centred glass-style navigation pill. On smaller screens, it displays a menu button whose three lines animate into a close icon. Selecting a mobile link closes the menu. The links use hash anchors for smooth in-page navigation.

### Hero

`Hero.tsx` creates a starfield from a fixed array of 70 randomly configured stars. Each star is styled in place and uses a local `twinkle` keyframe animation. The section injects the Playfair Display font stylesheet when mounted, displays information from `profile`, and opens social links safely in a new tab with `noopener noreferrer`.

### About and skills

`About.tsx` maps `about.highlights` into cards, rather than hard-coding the card contents. `Skills.tsx` passes the skill data into a `MarqueeRow` component twice. Each row duplicates its items so a CSS translation can loop without a visible gap, moving in opposite directions. Its reduced-motion rule disables the marquee animation for visitors who request reduced motion.

### Cursor effect

`CursorGlow.tsx` listens for mouse movement only on fine-pointer devices. The dot follows the pointer directly, while an animation-frame loop moves the ring toward it gradually. The effect is hidden below the `md` breakpoint and cleans up its event listener and animation frame when React unmounts the component.

### Responsive visual design

Tailwind utility classes provide the visual system: a dark background, cyan accent colour, translucent borders, rounded cards, and breakpoint-specific layouts. Examples include the three-column About card grid at `sm`, the four-column Features grid at `md`, and mobile/desktop-specific navigation. `index.css` applies global defaults, page gradient, text rendering, selection colour, and smooth scrolling.

## Running the project

From the repository root:

```bash
npm install
npm run dev
```

Vite prints a local address, normally `http://localhost:5173`, to open in a browser.

Other available commands:

```bash
npm run build  # Builds the frontend into frontend/dist
npm run lint   # Runs Oxlint against the frontend
```

To preview the production build locally:

```bash
cd frontend
npm run preview
```

## Production build process

`npm run build` calls Vite's production build. Vite begins at `index.html`, follows the module import to `src/main.tsx`, then traces imported React components, CSS, icons, and assets. It transforms TypeScript and JSX into browser JavaScript, processes Tailwind classes through the Tailwind Vite plugin, bundles and minifies the results, and writes the deployable static site to `frontend/dist`.

Because this project has no API routes, database, authentication, or server-side rendering, the generated `dist` directory can be deployed to any static host.

## Customising the portfolio

- Edit `src/data/portfolio.ts` for name, job title, social URLs, biography, resume link, highlight cards, and skills.
- Edit `src/sections/Features.tsx` to replace the current service-card copy with real project or service details.
- Edit `src/sections/*.tsx` for page structure and interactions.
- Edit `src/index.css` for global styling and `index.html` for the page title, favicon, and metadata.

Before publishing, replace the example social URLs and `resumeUrl: "#"` with actual destinations. Also update the generic HTML title (`frontend`) to the portfolio owner's name or brand.
