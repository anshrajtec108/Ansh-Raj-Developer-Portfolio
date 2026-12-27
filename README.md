# Ansh Raj Developer Portfolio

A responsive portfolio built with React, TypeScript, Vite, and Tailwind CSS. The site presents my background, linked technical skills, selected systems projects, earlier full-stack work, engineering notes, and certification.

Portfolio content is maintained in code and published by redeploying:

- Main profile, skills, featured projects, certifications, proofs, and engineering notes: `src/data/seed.ts`
- Earlier text-first project cards: `src/data/earlierProjects.ts`
- Page sections and shared components: `src/components/`

## Features

- Dark mode by default, with a light/dark toggle
- Responsive hero with an interactive 3D profile roadmap card
- Skills linked to the projects where they were used
- Full case studies for the Distributed Delayed-Execution Engine and APEXMATCH
- Five-slide architecture and proof carousel with an image lightbox
- Text-first cards for four earlier 2024 projects
- Engineering notes, proofs, and certification details
- Responsive layouts for mobile and desktop

## Tech Stack

- React and TypeScript
- Vite
- Tailwind CSS
- Wouter routing
- Framer Motion
- Radix UI primitives
- Lucide icons

## Local Setup

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Type-check and build:

```bash
npm run typecheck
npm run build
```

Preview the production build:

```bash
npm run serve
```

## Deployment

The project is configured for Vercel SPA routing:

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist/public`

Update the relevant source data and redeploy to publish portfolio content changes.
