# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

PathFolio ("Document • Reflect • Grow") is a student portfolio and reflection app. Students record projects, write guided reflections, track skills and analytics, and build a career portfolio. It began as a college group project prototype; v2 is an independent continuation, in active development. Much of the data is still simulated in the browser.

v2 work in progress: a Node.js backend for the AI Reflection Guide. `backend/` is not built yet. `.gitignore` already excludes `node_modules/` and `.env`.

## Running

The frontend has no build step, package manager, linter, or tests. It is plain HTML, CSS, and JS. Do not run `npm` in `frontend/`; there is no `package.json` there. To run it, serve the folder statically:

```
npx serve frontend        # or: python -m http.server -d frontend
```

In VS Code, Live Server on `frontend/index.html` also works.

## Frontend architecture (`frontend/`)

```
frontend/
├── *.html                 # one page per feature, all at the top level
├── css/styles.css         # shared design tokens and base components
├── css/pages/<page>-ext.css
├── js/script.js           # shared runtime
├── js/pages/<page>.js
├── components/sidebar.js  # shared nav, not yet wired into the pages
└── assets/images/         # logo.png, generic-avatar.svg
```

- **Multi-page app with one page per feature.** Each feature has `<page>.html`, `js/pages/<page>.js` and `css/pages/<page>-ext.css` (for example `projects.html` / `js/pages/projects.js` / `css/pages/projects-ext.css`). `index.html` is the dashboard and uses only the shared files.
- **HTML files stay at the top level of `frontend/`** so GitHub Pages URLs keep working. All asset paths are relative to the HTML file (`css/...`, `js/...`, `assets/images/...`). Links between pages are plain file names (`projects.html`).
- **Load order on every page:** `css/styles.css`, then the page's `css/pages/<page>-ext.css`. Scripts load at the end of `<body>`: Lucide icons from unpkg, then `js/script.js`, then the page script.
- **`js/script.js` is the shared runtime.** It handles the theme (`data-theme="light"|"dark"` on `<html>`, saved in `localStorage.theme`, defaulting to `prefers-color-scheme`), calls `lucide.createIcons()`, and animates `.progress-fill` bars from their `--value` custom property. Page scripts run after it, so `lucide` and the theme are ready. Markup a page script injects later that uses `data-lucide` icons needs `lucide.createIcons()` called again.
- **Theming:** `css/styles.css` holds the dark palette on `:root` and overrides it under `[data-theme="light"]`. Each `-ext.css` file adds its own `[data-theme="light"] .selector` overrides at the bottom. Any new component needs a light-mode rule there too.
- **Data is hardcoded in each page script** as JS arrays (for example `stepModel` and `reflectionProjects` in `js/pages/ai-guide.js`). Pages don't share a data layer. Only the reflections log saves data, to `localStorage` under `pathfolio-reflections-log`. The AI guide's responses are simulated on the client. That is what the backend will replace.
- **Shared layout is still copied into each page.** The sidebar nav and top bar are duplicated in every HTML file, so a nav change must be made in each page until `components/sidebar.js` is wired in.
- **Skills page is unfinished.** `js/pages/skills.js` and `css/pages/skills-ext.css` exist, but there is no `skills.html`, and its nav link is commented out in the pages.
- Page scripts grab DOM elements by `id` at the top, then re-render sections through `innerHTML`. Toasts use a `#toastWrap` container on each page.

## Working style

The developer is learning: explain changes step by step, keep commits small, and work on a branch, not `main`.