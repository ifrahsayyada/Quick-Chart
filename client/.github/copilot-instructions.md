<!-- .github/copilot-instructions.md - Guidance for AI coding agents working on this React + Vite chat UI -->

Summary
- Minimal React + Vite single-page chat UI. Entry: `src/main.jsx` -> `App.jsx`.
- Routes in `App.jsx` render `pages/*` (HomePage, Login, ProfilePage). Main UI pieces live in `src/components` (notably `Sidebar.jsx`, `ChatContainer.jsx`).

What to modify safely
- UI-only changes: update JSX, CSS classes, or static assets under `src/assets` and `public`.
- Small interactive behavior (local state, file select handling) lives in `src/components`. Avoid changing routing or build scripts unless necessary.

Build & dev commands
- Run locally with: `npm run dev` (uses Vite). Build for production: `npm run build`. Preview a production build: `npm run preview`.
- Linting: `npm run lint` runs ESLint across the `client` package.

Project conventions & patterns
- CSS: Tailwind classes are used inline in JSX (no CSS modules). Look for utility classes in components rather than separate CSS files.
- Routing: react-router-dom v7; `App.jsx` defines routes using `<Routes>` and `<Route path=... element=... />`.
- Assets: `src/assets/assets.js` exports image paths and small dummy data (user/message fixtures). Components import assets like `import assets from '../assets/assets'`.
- Dummy data: `userDummyData` and `messagesDummyData` are used throughout for local UI rendering — search `assets` to locate them.

Data flow and component responsibilities
- `Sidebar.jsx`: lists users (click sets selected user via prop `setsSelectedUser`); uses `userDummyData` for rendering. Hides on small screens when no user selected.
- `ChatContainer.jsx`: renders messages from `messagesDummyData` and provides a file input (`<input type="file" />`) with `handleFileSelect` for future upload wiring. Scrolling uses a `ref` to keep view pinned to the end.
- Parent pages (likely `HomePage.jsx`) compose `Sidebar`, `ChatContainer`, and `RightSidebar` — search `pages` to confirm composition and where `selectedUser` state is declared.

Integration & external dependencies
- No backend integration is present: sample data is local. When integrating a real API, replace dummy data in `src/assets/assets.js` and wire network calls in parent/container components.
- Key external libs: React 19, react-router-dom 7.x, Vite, Tailwind. Dev-time ESLint configuration exists in `eslint.config.js`.

Common tasks and where to start
- Fix layout bugs: check `src/components/*` and Tailwind classes in JSX.
- Add message send/upload behavior: implement API calls in `ChatContainer.jsx` and replace `messagesDummyData` with state populated from server.
- Add authentication flow: inspect `pages/Login.jsx` and `pages/ProfilePage.jsx` for current placeholders.

Files to inspect first (examples)
- `src/main.jsx` — app entry and router wrapper
- `src/App.jsx` — route definitions
- `src/assets/assets.js` — exported assets and dummy data (users/messages)
- `src/components/Sidebar.jsx` — user list and selection logic
- `src/components/ChatContainer.jsx` — message rendering, file input flow

Agent rules for edits
- Keep changes minimal and localized. UI experiments are fine. For cross-cutting changes (routing, build scripts), include tests or a short manual verification note.
- Preserve existing className/Tailwind usage; prefer small incremental refactors.
- When adding network calls, avoid committing secrets. Use an injectable base URL (e.g., via environment variables) and document it in code comments.

Examples to copy/paste
- Safe: modify `handleFileSelect` in `ChatContainer.jsx` to call an upload helper and then update local state with the uploaded image URL.
- Avoid: changing `package.json` tools or replacing the Vite dev server unless you also update `README.md` and confirm `npm run dev` still works.

If you need clarification
- Ask where global app state (selectedUser) should be lifted — it’s currently passed via props between pages/components.

End of file
