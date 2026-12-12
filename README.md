# Meet Pandit Portfolio

A dark, responsive portfolio built with React and Vite.

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

The production files are created in `dist/`.

## Project structure

```
public/
  Meet-Pandit-Resume.pdf     Resume used by the Download buttons
src/
  main.jsx                   App entry point
  App.jsx                    Page layout (section order)
  components/                One component + CSS file per section
  data/                      All content (edit these files to change text)
    profile.js               Name, summary, contact, stats
    skills.js                Tech stack groups
    projects.js              Project cards
    experience.js            Work history
    navigation.js            Navbar links
  styles/global.css          Theme colors, base styles, buttons
```

## Editing content

You never need to touch the components to change text. Edit the files in
`src/data/`, and replace `public/Meet-Pandit-Resume.pdf` with your latest resume.

## Deploy

Upload the `dist/` folder to Netlify, Vercel or GitHub Pages
(for GitHub Pages, set `base` in `vite.config.js` to your repo name).
