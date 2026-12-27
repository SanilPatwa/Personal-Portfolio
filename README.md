# Sanil Patwa — Portfolio

Single-page portfolio built with **React + Vite + TypeScript**, **Tailwind CSS v4** and **Framer Motion**.

The design comes from an electronics bench. The hero is a working breadboard: three jumper wires connect the frontend, backend and database, and pulling one out breaks the LED sign the way it would break a real app. Work history is a timing diagram, and skills are the pinout of a 28-pin chip. A jumper wire follows you down the page and lights up the contact sign when it plugs in.

## Run it

```bash
npm install
npm run dev       # local dev server
npm run build     # type-check + production build into /dist
npm run preview   # serve the production build locally
```

## Edit your content

Everything you'd want to change lives in **`src/data.ts`**: name, links, about text, skills, projects, experience, education and certifications. The LED text is set in `message()` in `src/lib/board.ts`.

- **Photos**: replace `public/profile.webp` (contact, square) and `public/profile-desk.webp` (about, 4:3).
- **Project screenshots**: `public/project-*.webp`, 1200 px wide. The frame is 16:10, and a taller picture scrolls inside it. Set the real width and height in `src/data.ts`.
- **Resume**: put your PDF at `public/Sanil_Patwa_Resume.pdf`.
- **Colours**: change the tokens at the top of `src/index.css`. Wire colours are in `LAYERS` in `src/lib/board.ts`.
- **Skill pins**: a project lights up a pin when its `stack` or `hosting` uses the same name as the skill.

## Contact form (EmailJS)

1. Create a free account at emailjs.com, then add an email service and a template that uses `{{name}}`, `{{email}}` and `{{message}}`.
2. Copy `.env.example` to `.env` and fill in the three keys.
3. On Vercel, add the same keys under *Settings → Environment Variables*.

Until the keys are set, the form opens the visitor's email app instead.

## Deploy to Vercel

This repo is connected to Vercel: every push to `main` deploys automatically to
https://personal-portfolio-theta-indol-43.vercel.app (build: `npm run build`, output: `dist`).
If you add a custom domain, update the URL in `index.html`, `public/robots.txt` and `public/sitemap.xml`.

## Folder structure

```
src/
├── data.ts             ← your content
├── index.css           colours, type and shared styles
├── lib/
│   ├── board.ts        draws the hero breadboard and runs its wires
│   ├── rope.ts         wire physics
│   ├── led.ts          dot-matrix letters and LED fades
│   ├── route.ts        path and timing of the wire down the page
│   └── useArrive.ts    tells CSS when something scrolls into view
├── components/
│   ├── Breadboard.tsx  hero board: dragging, tapping, keyboard
│   ├── LeadSorter.tsx  spreadsheet → CRM demo
│   ├── LedStrip.tsx    LED sign above the contact form
│   ├── Wire.tsx        the wire that runs down the page
│   ├── SmoothScroll.tsx  mouse-wheel smoothing (Lenis)
│   ├── StretchHeading.tsx  headings that widen as they arrive
│   ├── Screenshot.tsx  project screenshots that scroll in their frame
│   └── Navbar.tsx
└── sections/           Hero, Projects, Timeline, Skills, About, Contact
```

The board only animates while something is moving, then stops. With `prefers-reduced-motion` everything skips straight to the finished state.

Scroll animations live at the bottom of `src/index.css`. They follow the browser's own scroll position and only move things, never redraw them, so phones stay smooth. Browsers without CSS scroll timelines show the finished state.
