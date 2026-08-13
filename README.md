# Muhammadu Ilham — Portfolio

A dark-first, glassmorphic portfolio with a holographic ID card, a drag-to-swing
lanyard badge, scroll-driven animations, light/dark themes and an MDX-free
markdown blog.

Built with **Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion**.

---

## Deploying to Vercel

You need a GitHub account and a Vercel account (free tier is fine).

### 1. Push to GitHub

Create a new **empty** repository on GitHub called `portfolio`
(https://github.com/new — don't add a README or .gitignore).

Then, from inside this folder:

```bash
git init
git add .
git commit -m "feat: portfolio site"
git branch -M main
git remote add origin https://github.com/IlhamAzaab/portfolio.git
git push -u origin main
```

> If the repo already has commits, use `git push -u origin main --force` the first time.

### 2. Import into Vercel

1. Go to https://vercel.com/new
2. Click **Import** next to the `portfolio` repository
   (authorise Vercel to read your GitHub if it asks)
3. Leave every setting at its default — Vercel detects Next.js automatically:
   - Framework Preset: **Next.js**
   - Build Command: `next build`
   - Output Directory: `.next`
   - Install Command: `npm install`
4. Click **Deploy**

The first build takes about a minute. You'll get a URL like
`https://portfolio-ilhamazaab.vercel.app`.

### 3. Custom domain (optional)

In the Vercel project → **Settings → Domains**, add your domain
(e.g. `ilham.meezo.lk` or a new one) and follow the DNS instructions.

After adding a domain, update `siteUrl` in `src/app/layout.tsx` so the
Open Graph metadata points at the right address.

Every push to `main` from now on redeploys automatically.

---

## Running locally

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build    # production build
npm start        # serve the production build
npx eslint .     # lint
```

---

## Where to edit things

| What | File |
|---|---|
| Name, contact details, bio, links | `src/lib/data.ts` → `profile` |
| Headline stats (users, orders, CGPA) | `src/lib/data.ts` → `stats` |
| Projects & case studies | `src/lib/data.ts` → `projects` |
| Publication | `src/lib/data.ts` → `publication` |
| Tech stack grid | `src/lib/data.ts` → `tools` |
| Skills, experience, education, leadership | `src/lib/data.ts` |
| Nav items | `src/lib/data.ts` → `navLinks` |
| Colours, glow, glass, animations | `src/app/globals.css` |
| Your CV PDF | `public/Muhammadu-Ilham-CV.pdf` |
| Your photo | `public/portrait-cutout.png` |

### Adding a blog post

Drop a new `.md` file into `content/blog/`:

```markdown
---
title: "Your title"
description: "One or two sentences shown in the listing and the meta tags."
date: "2026-08-20"
tags: ["PostgreSQL", "Performance"]
---

Your post body in normal markdown.
```

It appears automatically on `/blog` and gets its own page at
`/blog/<filename-without-extension>`. Posts sort newest-first, and the three
newest also show on the home page.

### Replacing the CV

Replace `public/Muhammadu-Ilham-CV.pdf` with your new export, keeping the same
filename — or change `profile.cv` in `src/lib/data.ts` to the new name.

---

## Notable implementation details

- **Holographic ID card** (`src/components/holo-card.tsx`) — CSS 3D transform
  tracking the cursor, with an animated rainbow foil border and a sheen that
  sweeps across the surface. No WebGL, so it's a few kilobytes rather than a
  few hundred.
- **Lanyard badge** (`src/components/lanyard.tsx`) — a real angular spring
  pendulum driven by pointer events. Drag it and let go; the cord re-draws as
  two quadratic curves that follow the clip. Works with touch.
- **Project previews** (`src/components/project-preview.tsx`) — every project
  card's artwork is generated SVG/CSS rather than a screenshot, so they scale
  crisply, animate on scroll, and cost nothing to load.
- **Themes** — `next-themes` with class strategy over CSS custom properties.
  Every colour resolves through a variable, so the whole site retints without
  duplicated Tailwind classes.
- **Fonts** are self-hosted via `@fontsource-variable`, so there's no runtime
  request to Google Fonts (faster, and better for privacy).
- **Accessibility** — full `prefers-reduced-motion` support, semantic landmarks,
  keyboard-dismissable modals, and labelled controls throughout.
