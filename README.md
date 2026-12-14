# Daffa Dwika Anargya — Developer Portfolio Starter

Minimal, recruiter-focused developer portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, featuring static project case-study routes, theme-aware SVG architecture diagrams, a multi-stage `Dockerfile`, and GitHub Actions CI.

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

## Customization Roadmap

1. **Add Live & Repo Links (`src/data/projects.ts`):**
   - Fill in `liveUrl` and `repoUrl` for `bem-fh-unand`, `pelitadesa-ai`, and `debian-homelab`.
2. **Write Your Engineering Decisions (`src/data/projects.ts`):**
   - Replace the `TODO:` entries in each project's `tradeoffs` array with real technical decisions, debugging lessons, and measurable outcomes you can explain in interviews.
3. **Optional ATS CV Download:**
   - Copy `Daffa_Dwika_Anargya_CV_ATS.pdf` into `public/cv.pdf` and add a download button in `src/app/page.tsx` when you want one-click CV downloads directly from the hero.
4. **Update OpenGraph & Domain Metadata (`src/app/layout.tsx`):**
   - Add `metadataBase: new URL("https://your-domain.vercel.app")` once deployed.

## Deployment

### Vercel (Recommended)
1. Push this `portfolio/` directory to a GitHub repository.
2. Import the repository in Vercel and deploy (zero extra config required—`DOCKER_BUILD` is unset so Next.js uses Vercel's native build output).

### Docker (Self-Hosted / Debian Homelab)
```bash
docker build -t portfolio .
docker run --rm -p 3000:3000 portfolio
```
