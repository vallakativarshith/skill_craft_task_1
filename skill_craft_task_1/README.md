SkillCraft Technology — Responsive Landing

Files created:
- `index.html` — landing page
- `css/style.css` — styles for responsive, fixed nav
- `js/script.js` — scroll and hover interactivity
- `package.json`, `main.js`, `preload.js` — Electron scaffold to run the site as a desktop app

How to try locally

Prerequisites: Install Node.js (which includes `npm`) from https://nodejs.org/

1) Open PowerShell and install dependencies:

```powershell
cd C:\tasks
npm install
```

2) Run the Electron app:

```powershell
npm start
```

This will launch a small desktop window that loads `index.html` and behaves like a simple browser shell.

Notes
- If you get warnings about `electron` version, you can adjust the version in `package.json`.
- To disable devtools opening, ensure `main.js` doesn't call `openDevTools()`.
- If you prefer not to use Node/Electron, I can provide a Python-based webview alternative instead.

If you want, I can:
- Add a second page that reuses the same nav template.
- Improve accessibility (ARIA, focus management) or add more browser-like features (back/forward buttons).
