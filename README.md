# Mohit Singh · three portfolios

Three independent React sites, one per target role. They share no code or links at runtime:
each folder is its own app with its own `package.json`, and each is published at its own URL:

| Site | URL (after GitHub Pages is enabled) |
|---|---|
| Delivery Manager | https://mohit-singh4180.github.io/Mohit/delivery-manager/ |
| Product Manager | https://mohit-singh4180.github.io/Mohit/product-manager/ |
| Program Manager | https://mohit-singh4180.github.io/Mohit/program-manager/ |

To publish: in this repository open Settings → Pages and set Source to **GitHub Actions**. The
workflow in `.github/workflows/deploy.yml` builds and publishes all three on every push to `main`.
Each folder also contains its own workflow, so any site can be moved to a repository of its own
later (for example, to use a custom domain per role).

| Folder | Role | Case studies |
|---|---|---|
| `delivery-manager/` | Technical Project & Delivery Manager | $25M government contract · Android STB platform · release governance · Switch TV · Skywards migration |
| `product-manager/` | Technical Product Manager (AI) | $12M+ ARR white-label SaaS · AI recommendation engine · AI content workflow · Android TV product · Switch TV 0→1 |
| `program-manager/` | Technical Program Manager | B2B2C telco programme · 7-product portfolio and PMO · SAFe at scale · $25M government programme · Switch TV modernisation |

Each site has: a home page (hero, results, operating model, case studies, highlights,
principles, playbooks, toolkit, background, contact), 5 case-study pages with an animated
sequence diagram, 3 playbook pages, and a **Skills** page with ratings and evidence, including
an AI, ML and agentic AI section.

**Before publishing, read [`CONFIRM.md`](CONFIRM.md).**

## Design

Apple-inspired: `#f5f5f7` canvas, white tiles, `#1d1d1f` ink, `#0071e3` blue, pill buttons,
frosted navigation. Type uses the system stack, so it renders in SF Pro on Apple devices and
falls back to Inter elsewhere. Motion is [Motion](https://motion.dev) (MIT licence): scroll
reveals, count-up numbers, page transitions, animated sequence diagrams and rating meters.
All of it respects the visitor's reduced-motion setting.

## Run one locally

```bash
cd delivery-manager
```

```bash
npm install
```

```bash
npm run dev
```

All text lives in `src/content.js`. Edit it and the site updates. You never need to touch the components.
