# Portfolio Website — Implementation Plan

## 1. Portfolio Configuration Summary

- **Owner**: Samarth Patil (`SP`), Integrated M.Tech in Software Engineering at VIT Vellore (`Jul 2024 – Jul 2029`, CGPA: `8.5`, Location: `Vellore, India`).
- **Contact & Profiles**:
  - Email: `samarthvpatil2005@gmail.com` (direct Gmail compose URL + one-click Copy Email).
  - GitHub: `https://github.com/samarth0-tech`
  - LinkedIn: `https://www.linkedin.com/in/samarthvpatil`
- **Featured Project (`https://github.com/samarth0-tech/codementor_ai`)**:
  - **CodeMentor AI**: AI-Powered Coding Interview Preparation and Online Assessment Platform built with Next.js, React, TypeScript, Tailwind CSS, Node.js, Express, PostgreSQL (Neon), Prisma ORM, Groq API, OnlineCompiler.io, Google OAuth 2.0, JWT, and Render.

## 2. Architecture

- **Stack**: React 19 + Vite + TypeScript + Tailwind CSS v4 + Three.js + `@react-three/fiber` + `@react-three/drei` + `motion` (`motion/react`) + `lucide-react`.
- **Single-Page Responsive Architecture**:
  - `src/components/Navbar.tsx`: Floating glassmorphism navbar (`Home`, `About`, `Skills`, `Projects`, `Contact`) with active section highlighting via `IntersectionObserver`, smooth scrolling, and accessible mobile menu drawer (resume links conditionally omitted when `PROFILE.resumeUrl` is empty).
  - `src/components/Hero.tsx` + `src/components/HeroScene.tsx` (lazy-loaded): Light-theme hero for **Samarth Patil** (`Software Engineering Student & AI/ML Enthusiast`), Explore Projects CTA, GitHub/LinkedIn links, and an interactive 3D geometric tech core (Three.js / R3F) with cursor tracking, subtle rotation, float, and `prefers-reduced-motion` + mobile DPR optimization.
  - `src/components/AboutSkills.tsx`: VIT Vellore Integrated M.Tech summary (`CGPA: 8.5`, `Vellore, India`) and 6 categorized skill groups (`Programming Languages`, `Frontend Development`, `Backend Development`, `Artificial Intelligence & ML`, `Databases`, `Developer Tools`).
  - `src/components/Projects.tsx` + `src/components/ProjectCard.tsx`: Centered 3D-tilt featured project card for `CodeMentor AI`, showcasing its 5 key features, technology stack, and GitHub repository link.
  - `src/components/Contact.tsx`: Direct Gmail compose button (`samarthvpatil2005@gmail.com`), Copy Email button with accessible live feedback, GitHub, and LinkedIn links.
  - `src/components/Footer.tsx`: Minimal light-theme footer with quick section links and copyright.
  - `src/components/CustomCursor.tsx`: Fine-pointer custom cursor with inner dot, trailing ring, magnetic pull, click ripples, and reduced-motion support.
  - `src/data/portfolioData.ts`: Single source of truth for profile, skills, projects, and contact info.
- **Assets & Metadata**:
  - `public/favicon.svg`: Custom `SP` geometric SVG favicon with blue-to-violet gradient.
  - `index.html`: SEO metadata, Open Graph tags, Twitter tags, Inter & Space Grotesk Google Fonts.

## 3. Verification Plan

- Type-check (`tsc -b`), unit/component tests (`vitest` + `@testing-library/react`), and production build (`vite build`).
