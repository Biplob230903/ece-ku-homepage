# ECE Discipline, Khulna University — Website (Routing + Global Layout)

Current scope: **React Router DOM routing with a shared global Layout**
(Navbar + `<Outlet />` + Footer) wrapping all 9 public pages. Page content
itself is still just a title + subtitle placeholder per page — no homepage
content (Hero, etc.) has been reconnected yet; that's intentionally the next
task, not this one.

## Tech Stack
- React 18 + Vite 5
- React Router DOM 6 (`createBrowserRouter` / `RouterProvider`)
- Tailwind CSS 3.4
- Framer Motion
- Swiper.js (used by the standalone `Hero` component — not currently routed to)
- Lucide Icons

## Getting Started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (default `http://localhost:5173`) and visit:

| Route | Page |
|---|---|
| `/` | Home |
| `/about` | About |
| `/faculty` | Faculty |
| `/academic` | Academic |
| `/research` | Research |
| `/laboratories` | Laboratories |
| `/gallery` | Gallery |
| `/notice` | Notice |
| `/contact` | Contact |
| any other path | Not Found (wildcard fallback) |

Every one of the above renders inside the shared `Layout` — Navbar at the
top, Footer at the bottom, page content in between.

Production build:

```bash
npm run build
npm run preview
```

> **Note:** This project is authored in a network-restricted sandbox, so
> `npm install` could not be run here to produce a verified build. All
> source files were hand-written and manually checked (syntax/bracket-
> balance, import paths, React Router v6 API usage). Please run
> `npm install` locally as the first step.

## Folder Structure

```
src/
├── assets/
│   ├── images/hero/          # Real ECE Discipline photos (used by the standalone Hero component)
│   ├── icons/                 # (scaffolded, empty for now)
│   └── logos/                 # (scaffolded — drop real KU/ECE logo files here)
├── components/
│   ├── common/                 # Reusable primitives (Button, PageHeader)
│   ├── layout/                 # Navbar.jsx, Footer.jsx, Layout.jsx, SearchModal.jsx
│   ├── home/                    # Hero (built, not yet routed in)
│   ├── faculty/ research/ laboratory/ gallery/ notice/ contact/   # (scaffolded, empty)
├── pages/                        # One component per route — title + subtitle only
│   ├── Home.jsx  About.jsx  Faculty.jsx  Academic.jsx  Research.jsx
│   ├── Laboratory.jsx  Gallery.jsx  Notice.jsx  Contact.jsx  NotFound.jsx
├── routes/
│   └── index.jsx               # Central route table — all pages nested under Layout
├── hooks/                        # useScrolled (drives Navbar's transparent→white switch and Footer's Back to Top button)
├── constants/                     # Static config (nav links — now real route paths)
├── data/                           # Content data (hero slide copy/images)
├── styles/                         # Tailwind entry + hand-written CSS
├── utils/                          # (scaffolded, empty)
├── App.jsx                          # Renders <RouterProvider router={router} />
└── main.jsx
```

## Implementation Notes

- **Routing**: `createBrowserRouter` + `RouterProvider`. All 9 public pages
  are nested as `children` of a single `{ element: <Layout /> }` parent
  route in `src/routes/index.jsx`, so Navbar/Footer wrap every page
  automatically via `<Outlet />` — no per-page boilerplate.
- **Admin pages (future)**: must NOT be added under the `Layout` parent —
  give them their own top-level sibling route (own layout, or none), as
  called out in a comment in `routes/index.jsx`.
- **Navbar**: `position: fixed` (not CSS `position: sticky`) — this is the
  standard technique for a navbar that both stays pinned while scrolling
  *and* can overlay page content transparently at the very top (needed once
  Home's fullscreen Hero is reconnected). It starts transparent with white
  text/logos and a dark gradient scrim for guaranteed contrast, then
  switches to a solid `white/95` + blur background past 80px of scroll.
  Nav links now use React Router's `NavLink`, with an animated underline
  that also reflects the current route via `isActive`. Mobile nav is a
  slide-in drawer with staggered link entrance; search opens a
  command-palette-style modal. Dark mode toggle persists via `localStorage`.
- **Footer**: dark navy band with four columns — About, Quick Links
  (reuses the same `NAV_LINKS` as the Navbar), Contact, and Social Media —
  plus a copyright bar and a floating **Back to Top** button that fades in
  after 400px of scroll and smooth-scrolls to top (respects
  `prefers-reduced-motion`).
- **Known contrast caveat, flagged rather than silently "fixed":** the
  transparent-navbar-over-white-background combination on the 8 plain
  content pages (everything except a future Hero-bearing Home) means the
  navbar's white text/logo is low-contrast against the white page for the
  first ~80px of scroll on those pages. This is expected/by-design for a
  page *with* a hero image behind it (dark overlay guarantees contrast),
  but not yet resolved for hero-less pages — typically solved later with a
  colored/dark header band per interior page. Out of scope for this Layout
  task; worth addressing before this styling ships to real content pages.
- **`PageHeader`** now includes top padding (`pt-[136px]`) so its title
  clears the fixed Navbar instead of being hidden underneath it.
- **`Hero.jsx`'s two CTA buttons** still point at the old in-page anchors
  (`#academic`, `#contact`) from before routing existed — harmless while
  Hero isn't wired into any route, but will need updating to real route
  paths (`/academic`, `/contact`) whenever Home's Hero is reconnected.

## What's Next

1. Reconnect real content to the pages — starting with restoring `Home` to
   render `Hero` (and updating its CTA links to real routes).
2. Resolve the transparent-navbar contrast caveat above for hero-less pages.
3. Build out the remaining scaffolded page-specific component folders
   (`faculty/`, `research/`, `laboratory/`, `gallery/`, `notice/`, `contact/`).

## Logos

No official University/ECE logo files were provided yet, so the navbar and
footer render simple typographic marks ("KU" / "ECE") as a stand-in — see
the comments in `components/layout/Navbar.jsx` and `Footer.jsx`.
