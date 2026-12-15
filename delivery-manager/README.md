# Mohit Singh · Technical Project & Delivery Manager portfolio

A standalone React (Vite) site. All text is in `src/content.js`. Read `CONFIRM.md` before publishing.

## Run locally

```bash
npm install
```

```bash
npm run dev
```

## Publish on its own URL (GitHub Pages)

1. Create an empty GitHub repository for this site, for example `delivery-manager-portfolio`.
2. Push this folder to its `main` branch.
3. In the repository, open Settings → Pages and set Source to **GitHub Actions**.

The included workflow (`.github/workflows/deploy.yml`) builds and publishes on every push.
The site uses relative paths and hash routing, so it also works unchanged on Netlify, Vercel
or any static host, at any path or custom domain.

## Structure

- `src/content.js`: every word, number, case study, playbook and skill rating
- `src/pages`: Home, CaseStudy, Teardown (playbooks), Skills, NotFound
- `src/components`: Layout, Figures, SequenceDiagram, Motion (animation primitives)
- `public/resume.pdf`: the résumé linked from the site
