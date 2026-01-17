<!-- Copilot / AI agent instructions tailored to the `sony` Vite+React template -->
# Copilot instructions for this repo

Purpose
- Help contributors and AI agents make small, correct changes quickly in this Vite + React app.

Big picture
- This is a minimal React + Vite single-page app scaffold (see `vite.config.js` for plugin usage).
- Source files live under `src/`. UI is composed of simple function components in `src/components/` using `.jsx` extensions.
- Styling is lightweight via `src/index.css` and `src/App.css`; static assets live under `public/` and `src/assets/`.

Key files and what they mean
- `package.json` — project scripts: `npm run dev` (Vite dev server), `npm run build`, `npm run preview`, `npm run lint`.
- `vite.config.js` — uses `@vitejs/plugin-react`; preferred entry points are `src/main.jsx` -> `src/App.jsx`.
- `eslint.config.js` — ESLint configuration for `.js`/`.jsx` files (includes react-hooks and vite refresh rules). Follow existing ESLint rules when changing code.
- `src/components/` — small presentational function components that `export default` (see `Navbar.jsx`, `Footer.jsx`). Keep component filenames with `.jsx`.

Patterns and conventions to follow
- Components: use default-exported function components (e.g., `function Navbar() { return (...) } export default Navbar`).
- File extensions: JSX files use `.jsx` (keep consistent). Avoid converting files to `.tsx` unless the project is migrated to TypeScript.
- Imports: use relative imports from `src/` (e.g., `import Navbar from './components/Navbar.jsx'`).
- No test harness present: do not add tests unless you also add CI and test scripts.

Build / dev / debug workflows
- Local dev (hot reload): `npm run dev` — Vite starts dev server with HMR.
- Production build: `npm run build` then `npm run preview` to serve the built app locally.
- Linting: `npm run lint` uses the repo `eslint.config.js`. Run lint before shipping changes.

Integration points & dependencies
- React Router is installed (`react-router-dom`) but not wired up in the current scaffold — check `src/main.jsx` / `src/App.jsx` before introducing routes.
- `@vitejs/plugin-react` is enabled in `vite.config.js` — keep changes compatible with Vite dev/build pipeline.

What agents should do when editing code
- Start by running `npm run lint` and, when possible, `npm run dev` to test behaviour locally.
- Make minimal, focused edits. Preserve file naming, default exports, and `.jsx` usage.
- When adding new top-level features (routing, state management), add a brief note in the PR describing which files changed and why.

Examples
- To add a new component: create `src/components/MyWidget.jsx`, export default a function, import it in `src/App.jsx` and update the JSX tree.
- To add routes: install and wire `react-router-dom` in `src/main.jsx` and `src/App.jsx` — search for existing `react-router-dom` usage before adding duplicates.

Limitations and things not to do
- Do not assume TypeScript or tests exist — this repo is plain JS/JSX.
- Avoid changing lint rules or build plugins without updating `package.json` and `vite.config.js` and documenting the rationale.

If anything's unclear
- Ask for the intended user-visible behaviour, or request permission before introducing major toolchain changes (TypeScript, testing, CI).

---
Please review and tell me if you want more examples, CI guidance, or routing/state-management notes added.
