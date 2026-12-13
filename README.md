# Sanil Patwa — Portfolio

Single-page portfolio built with **React + Vite + TypeScript**, **Tailwind CSS v4**, **Framer Motion** and **Lenis** smooth scrolling.

## Run it

```bash
npm install
npm run dev       # local dev server
npm run build     # type-check + production build into /dist
npm run preview   # serve the production build locally
```

## Edit your content

Everything you'd want to change lives in **`src/data.ts`**: name, links, about text, skills, projects, experience, education and certifications. Search for `TODO` to find what still needs your real value.

- **Photos**: replace `public/profile.webp` (hero, square, ~720px) and `public/profile-desk.webp` (about, 16:9).
- **Resume**: put your PDF at `public/Sanil_Patwa_Resume.pdf`.
- **Accent colour**: change `--color-accent` in `src/index.css` (also update `#a78bfa` in `public/favicon.svg`).
- **Skill logos**: map a skill name to an icon in `src/lib/icons.ts`.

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
portfolio/
├── index.html              SEO + Open Graph meta tags
├── public/                 static files served as-is
│   ├── profile.webp        hero photo
│   ├── profile-desk.webp   about photo
│   ├── og-image.jpg        link-preview image (1200×630)
│   ├── favicon.svg, robots.txt, sitemap.xml
├── src/
│   ├── data.ts             ← ALL your content
│   ├── App.tsx             page layout + Lenis smooth scroll
│   ├── main.tsx            entry point, fonts
│   ├── index.css           theme tokens + CSS animations
│   ├── lib/icons.ts        skill name → logo
│   ├── components/         reusable pieces
│   │   ├── Preloader.tsx       "SP" draw-in intro
│   │   ├── Navbar.tsx          sticky glass nav, active section
│   │   ├── CustomCursor.tsx    dot + ring cursor
│   │   ├── Magnetic.tsx        magnetic button wrapper
│   │   ├── TiltCard.tsx        3D tilt + spotlight card
│   │   ├── ProfilePhoto.tsx    ring-framed photo with tilt
│   │   ├── Typewriter.tsx      typing role text
│   │   ├── Reveal.tsx          scroll-triggered reveals
│   │   ├── ScrollProgress.tsx  top progress bar
│   │   ├── Background.tsx      hero gradient blobs
│   │   └── SectionHeading.tsx
│   └── sections/           one file per page section
│       Hero, About, Skills, Projects, Experience, Education, Contact, Footer
```

## Performance notes (why some animations look the way they do)

Lighthouse testing showed that **infinite `transform` / `opacity` loops** near the top of the page (spinning ring, moving background blobs, pulsing dot) made Chrome split the page into many GPU layers. That dropped mobile performance from about 90 to about 57. So:

- the photo ring animates its gradient **angle** (CSS `@property`) instead of rotating
- the "available" dot pulses with `box-shadow`
- the moving blobs load only on desktop, after the page is idle; phones get a static glow
- everything respects `prefers-reduced-motion`

If you add a new looping animation, re-run Lighthouse to check it.
