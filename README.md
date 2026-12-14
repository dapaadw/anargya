# Daffa Dwika Anargya — Portfolio

Personal developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**, featuring a monochrome Swiss design system with dark/light theme support, interactive canvas & scroll animations, and static project case-study pages.

## Highlights

- **Interactive Hero:** Editorial typography paired with a custom `MagneticDotField` HTML5 canvas supporting pointer repulsion, ambient harmonic drift, and click ripple waves.
- **Scroll-Driven Profile:** Scroll-scrubbed 3D card flip (`IT Undergraduate` typographic front → full-color portrait) with a simplified bio reveal across desktop and mobile.
- **Projects & Case Studies:** Visual alternating showcase with expandable project list and static `/projects/[slug]` routes (`BEM FH Universitas Andalas`, `SIPAS-Malang`, `PelitaDesa AI`, and `Debian Linux Homelab`).
- **Experience Carousel:** Centered side-peek carousel with drag/swipe gestures, keyboard navigation, and manual controls.
- **Floating Skills Constellation:** Interactive zero-gravity skill space with official brand logos, cursor parallax, and project-linked orbit clustering.
- **Resume & Polish:** Integrated `/cv.pdf` download, top-integrated → floating pill navbar morphing, and subtle cursor spotlight.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Verification

```bash
npm run lint
npm run typecheck
npm run build
```

## Deployment

### Vercel (Recommended)
1. Push the repository to GitHub.
2. Import the project in Vercel and deploy (`vercel.json` configures security headers, and `metadataBase` resolves automatically from `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL`).

### Docker (Self-Hosted)
```bash
docker build -t portfolio .
docker run --rm -p 3000:3000 portfolio
```
