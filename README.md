# PathFolio

### Document • Reflect • Grow

![Status](https://img.shields.io/badge/Status-In%20Active%20Development-brightgreen)
![HTML](https://img.shields.io/badge/HTML5-Frontend-blue)
![CSS](https://img.shields.io/badge/CSS3-Styling-blue)
![JavaScript](https://img.shields.io/badge/JavaScript-Interactive-blue)
![Node.js](https://img.shields.io/badge/Node.js-Backend%20(planned)-lightgrey)

PathFolio helps students document their projects, write guided reflections, track their skills, and turn that record into a career-ready portfolio.

---

## 📌 About the Project

PathFolio began as my product idea for a college entrepreneurship project, where it was explored with a small team. The team collaborated on business planning and research; I designed and built the front-end prototype.

**PathFolio v2** is my independent continuation of that prototype. I am now developing it on my own: restructuring the frontend, adding shared components, and building a Node.js backend for the AI Reflection Guide.

> **Status:** In active development (v2). Some data is still simulated in the browser.

---

## ✨ Features

| Page | What it does |
| --- | --- |
| **Dashboard** | Overview of projects, reflection progress and recent activity |
| **Projects** | Browse and manage student projects |
| **AI Reflection Guide** | Step-by-step guided reflection on a project (responses currently simulated) |
| **Reflections Log** | Saved reflections, stored in the browser (`localStorage`) |
| **Portfolio Builder** | Turn projects and reflections into a portfolio |
| **Analytics** | Progress and skill trends |

Light and dark themes are supported on every page.

---

## 🗂️ Project Structure

```
frontend/
├── index.html, projects.html, ...   # one HTML file per page
├── css/
│   ├── styles.css                   # shared design tokens and components
│   └── pages/                       # page-specific styles
├── js/
│   ├── script.js                    # shared: theme, icons, progress bars
│   └── pages/                       # page-specific scripts
├── components/
│   └── sidebar.js                   # shared navigation (in progress)
└── assets/
    └── images/
backend/                             # Node.js API (in progress)
```

---

## ▶️ Running Locally

No build step is needed for the frontend.

1. Clone the repository.
2. Open the `frontend` folder in VS Code.
3. Right-click `index.html` and choose **Open with Live Server**
   (or run `npx serve frontend` from the repository root).

---

## 🗺️ Roadmap

- [x] Multi-page front-end prototype
- [x] Reorganize frontend into `css/`, `js/` and `assets/` folders
- [ ] Shared sidebar component used by every page
- [ ] Skills page
- [ ] Node.js + Express backend for the AI Reflection Guide
- [ ] Replace simulated data with real API calls

---

## 🛠️ Technologies

| Technology | Purpose |
| --- | --- |
| **HTML5** | Page structure |
| **CSS3** | Styling and responsive interface |
| **JavaScript** | Interactions and functionality |
| **Node.js / Express** | Backend API (in progress) |
| **Git & GitHub** | Version control |
| **GitHub Pages** | Deployment |

---

## 🌐 Live Demo

**[View PathFolio v1 prototype](https://aomar22.github.io/PathFolio/)**

> This link shows the original v1 prototype. Some functionality and data are simulated for demonstration purposes.

---

## 👤 Developer

**Amany Omar**
Computer Programming & Analysis graduate

**Front-End Development • Interface Design • Web Prototyping**