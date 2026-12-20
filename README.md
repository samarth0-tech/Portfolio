# Samarth Patil — Developer Portfolio

Interactive, light-theme 3D developer portfolio built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **Three.js / React Three Fiber**, **Motion**, and **Lucide React**.

- **Live Portfolio:** https://samarth-patil-portfolio-xcfe.netlify.app/
- **GitHub Repository:** https://github.com/samarth0-tech/Portfolio

## Features

- **Floating Glassmorphism Navigation**: Smooth scrolling, active section tracking via `IntersectionObserver`, and an accessible mobile navigation menu.
- **Interactive 3D Hero Core**: Lazy-loaded Three.js / React Three Fiber centerpiece with pointer tracking, subtle rotation, mobile DPR scaling, WebGL error boundary fallback, and `prefers-reduced-motion` support.
- **Featured Project — CodeMentor AI**: Showcases **CodeMentor AI**, an AI-powered coding interview preparation and Online Assessment (OA) simulation platform, with an interactive 3D-tilt card and direct GitHub repository link.
- **Zero-Backend Contact**: Direct Gmail compose link, one-click Copy Email with live-region feedback, and GitHub / LinkedIn profile links.

## Project Structure

```text
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── AboutSkills.tsx
│   │   ├── Contact.tsx
│   │   ├── CustomCursor.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── HeroScene.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectCard.tsx
│   │   └── Projects.tsx
│   ├── data/
│   │   └── portfolioData.ts
│   ├── hooks/
│   │   └── useReducedMotion.ts
│   ├── test/
│   │   ├── App.test.tsx
│   │   └── setup.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

## Local Development

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

## Testing & Production Build

Run unit and component tests:

```bash
npm test
```

Type-check and build the production bundle:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deployment

This is a static Vite SPA (`dist/`). You can deploy it to **GitHub Pages**, **Vercel**, or **Netlify**:

- **Vercel / Netlify**: Connect the GitHub repository, set Build Command to `npm run build`, and Output Directory to `dist`.
- **GitHub Pages**: Build `dist/` and publish via GitHub Actions (`actions/upload-pages-artifact` + `actions/deploy-pages`), setting `base` in `vite.config.ts` if hosted at `/<repo-name>/`.
