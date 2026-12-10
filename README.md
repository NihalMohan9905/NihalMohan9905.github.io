<div align="center">

# Nihal Mohan Kasturi – Portfolio

**Personal portfolio website built with React and AI tools.**

[![Live site](https://img.shields.io/badge/Live%20site-nihalmohan9905.github.io-38bdf8?style=for-the-badge&labelColor=0d1117)](https://nihalmohan9905.github.io/)

![React](https://img.shields.io/badge/React-18-0d1117?style=flat-square&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-ES%20modules-0d1117?style=flat-square&logo=javascript&logoColor=F7DF1E)
![CSS](https://img.shields.io/badge/CSS-custom%20properties-0d1117?style=flat-square&logo=css3&logoColor=1572B6)
![GitHub Pages](https://img.shields.io/badge/Hosted%20on-GitHub%20Pages-0d1117?style=flat-square&logo=github)

</div>

---

## Screenshots

<p align="center">
  <img src="https://github.com/user-attachments/assets/21d0e130-009e-442f-bb3c-6a0b642f362f" alt="Portfolio hero section in dark theme" width="100%" />
</p>
<p align="center">
  <img src="https://github.com/user-attachments/assets/dad3f23d-213b-4493-b450-4f8e3f8a7021" alt="Portfolio projects section with filters and project cards" width="100%" />
</p>

## Features

- **Dark and light themes** with a toggle that remembers your choice
- **Typing animation** in the hero section
- **Scroll reveal** animations using `IntersectionObserver`
- **Project filter** (All, Web, AI, Desktop)
- **Interactive project cards** that tilt and glow with the mouse
- **Responsive layout** with a mobile menu
- **Accessible:** keyboard friendly, and respects "reduce motion" settings

## Tech Stack

| Area | Technology |
|---|---|
| UI | React 18 (function components and hooks) |
| Templates | [htm](https://github.com/developit/htm) – JSX-like syntax without a build step |
| Styling | Plain CSS with custom properties for theming |
| Hosting | GitHub Pages |

There is no build step. React is loaded from a CDN, so the site runs straight from the files in this repo.

## Project Structure

```
├── index.html        # Page shell, loads React and the app
├── css/
│   └── styles.css    # All styles and both colour themes
└── js/
    ├── data.js       # Profile, skills, experience and project content
    └── app.js        # React components
```

To change the content, edit `js/data.js`. You don't need to touch the components.

## Run Locally

Because the app uses ES modules, open it through a local server rather than double-clicking the file:

```bash
# any static server works, for example:
npx serve .
# or
python -m http.server 8000
```

Then open `http://localhost:8000`.

## How AI Tools Were Used

This site was planned, designed and built with the help of AI tools. You can see every change in the commit history.

---

<div align="center">
<a href="https://github.com/NihalMohan9905">GitHub</a> · <a href="https://www.linkedin.com/in/nihalkasturi">LinkedIn</a>
</div>
