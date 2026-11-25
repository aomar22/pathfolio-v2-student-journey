# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

PathFolio ("Document • Reflect • Grow") is a student portfolio and reflection prototype, first built as a DEN502 (Seneca Polytechnic) academic project. Students record projects, write guided reflections, track skills and analytics, and build a career portfolio. The original release was front-end only and deployed to GitHub Pages (https://aomar22.github.io/PathFolio/). Much of the data is simulated.

The current branch (`backend-ai-guide`) adds a backend for the AI Reflection Guide. `backend/` is still empty. `.gitignore` already excludes `node_modules/` and `.env`, which points to a Node backend.

## Running

The frontend has no build step, package manager, linter, or tests. It is plain HTML, CSS, and JS. To run it, open `frontend/index.html` in a browser or serve the folder statically:

```
npx serve frontend        # or: python -m http.server -d frontend
```

## Frontend architecture (`frontend/`)

- **Multi-page app with one page per feature.** Each feature has `<page>.html`, a matching `<page>.js`, and a `<page>-ext.css` (for example `projects.html` / `projects.js` / `projects-ext.css`). `index.html` is the dashboard and uses only the shared files.
- **Shared files loaded on every page, in this order:** `styles.css` (design tokens and base components), then the page's `-ext.css`. Scripts load at the end of `<body>`: Lucide icons from unpkg, then `script.js`, then the page script.
- **`script.js` is the shared runtime.** It handles the theme (`data-theme="light"|"dark"` on `<html>`, saved in `localStorage.theme`, defaulting to `prefers-color-scheme`), calls `lucide.createIcons()`, and animates `.progress-fill` bars from their `--value` custom property. Page scripts run after it, so `lucide` and the theme are ready. Markup a page script injects later that uses `data-lucide` icons needs `lucide.createIcons()` called again.
- **Theming:** `styles.css` holds the dark palette on `:root` and overrides it under `[data-theme="light"]`. Each `-ext.css` file adds its own `[data-theme="light"] .selector` overrides at the bottom. Any new component needs a light-mode rule there too.
- **Data is hardcoded in each page script** as JS arrays (for example `stepModel` and `reflectionProjects` in `ai-guide.js`). Pages don't share a data layer. Only the reflections log saves data, to `localStorage` under `pathfolio-reflections-log`. The AI guide's responses are simulated on the client. That is what the backend will replace.
- **Shared layout is copied, not templated.** The sidebar nav and top bar are duplicated in every HTML file, so a nav change has to be made in each page.
- **Skills page is unfinished.** `skills.js` and `skills-ext.css` exist, but there is no `skills.html`, and its nav link is commented out in the pages.
- Page scripts work by grabbing DOM elements by `id` at the top, then re-rendering sections through `innerHTML`. Toasts use a `#toastWrap` container on each page.
