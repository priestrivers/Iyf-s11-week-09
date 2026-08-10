# CommunityHub

A neighborhood notice board built with React, React Router, and Tailwind — the Week 9 mini-project (Lessons 17–18: effects, data fetching, routing, custom hooks, styling, accessibility).

## Design concept

The corkboard metaphor is literal: posts are "notices" styled as pinned index
cards (`pinned` class in `index.css`), set against a warm sand background with
a dotted board texture. Palette: deep teal-black (`ink`), burnt orange
(`rust`) for actions, muted gold (`gold`) for the pin, sage green for
metadata. Type pairs a serif display face (Fraunces) for headings with Inter
for body text and JetBrains Mono for small meta labels ("Notice #4").

## Run it

```bash
npm install
npm run dev       # start dev server
npm run build      # production build
npm run preview    # preview the production build
```

## Project structure

```
src/
├── components/
│   ├── Layout/Layout.jsx        # header nav, <Outlet />, footer
│   ├── Post/PostCard.jsx        # pinned-note post preview
│   ├── Post/PostList.jsx        # fetch + search + grid
│   ├── shared/                  # Button, Input, Card, LoadingSpinner, ErrorMessage
│   └── challenges/               # Timer, UserSearch, Tabs (daily challenges)
├── hooks/
│   ├── useFetch.js               # generic fetch hook w/ loading, error, refetch
│   └── useLocalStorage.js        # sync state to localStorage
├── pages/
│   ├── Home.jsx
│   ├── Posts.jsx                 # full list with search
│   ├── PostDetail.jsx            # dynamic route (:postId), like toggle
│   ├── CreatePost.jsx            # validated form, saves to localStorage
│   ├── About.jsx
│   └── NotFound.jsx              # catch-all 404
├── App.jsx                       # route table
└── main.jsx                      # BrowserRouter entry point
```

## Features implemented

- **Routing:** `react-router-dom` with a shared `Layout`, nested routes, a
  dynamic `/posts/:postId` route, active-link styling via `NavLink`, and a
  wildcard 404.
- **Data fetching:** `useFetch` hook wraps JSONPlaceholder's `/posts`
  endpoint with loading, error, and retry (`refetch`) states, used on the
  Home, Posts, and PostDetail pages.
- **Custom hooks:** `useFetch`, `useLocalStorage` (also used for "liked"
  notices and locally-created notices).
- **Create Post:** client-side validated form (title required, body ≥10
  chars), saved to `localStorage` — no backend yet, per the assignment scope.
- **Loading/error states:** dedicated `LoadingSpinner` and `ErrorMessage`
  (with retry) components, reused everywhere data is fetched.
- **Component library:** `Button` (variants/sizes/loading), `Input`
  (label/error wired to `aria-invalid`/`aria-describedby`), `Card` (the
  pinned-note signature style).
- **Stretch:** search/filter on the Posts page, per-notice "like" toggle
  persisted to `localStorage`.

## Daily challenges

- `components/challenges/Timer.jsx` — Day 1: start/stop/reset elapsed timer,
  interval cleaned up in `useEffect`.
- `components/challenges/UserSearch.jsx` — Day 2: fetches JSONPlaceholder
  users, debounces the filter input (400ms).
- `components/challenges/Tabs.jsx` — Day 3: reusable, prop-driven tabs with
  proper `role="tablist"`/`role="tab"`/`role="tabpanel"` wiring.

Day 4 (protected routes) and Day 5 (full profile page) are natural next
additions once the backend (Phase 4) exists to back real auth — flagged here
rather than faked with placeholder state.

## Accessibility

Applied throughout, not bolted on after:
- Every interactive element is a real `<button>` or `<a>`/`<Link>`, so Tab
  and Enter work by default.
- All form inputs (`Input` component) have a `<label htmlFor>` and wire up
  `aria-invalid` / `aria-describedby` on error.
- Links say what they do ("Read notice →", "Back to all notices"), never
  "click here".
- Visible focus ring (`:focus-visible`) defined globally in `index.css`.
- `prefers-reduced-motion` respected globally.
- A "Skip to content" link is the first focusable element on every page.

**Lighthouse accessibility score:** run `npm run build && npm run preview`,
open the preview URL in Chrome, and record your before/after score here —
this repo's structure should score well out of the box, but real numbers
depend on your environment (fonts loading, etc.), so measure it yourself
before submitting.

## Notes on data

Read data comes from `https://jsonplaceholder.typicode.com` (fake but real
REST API, per the assignment). Notices you create are stored in
`localStorage` only — Phase 4 (Node/Express backend) is where these become
real, persisted, shared posts.
