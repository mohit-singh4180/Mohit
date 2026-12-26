# Before you publish: checks for Mohit

All three sites are built only from your résumés. A few things need your decision before
you set `draft: false` in each site's `src/content.js`, which removes the yellow draft bar.

## 1. Numbers that differ between your résumés

A hiring manager who reads your résumé and your portfolio side by side will notice these.
Pick one version of each and use it everywhere: résumés, LinkedIn and these sites.

| Fact | Version A | Version B | Used on the sites |
|---|---|---|---|
| OSN partner onboarding | 6 months → 3 weeks (TPM, Program, Field AI PM) | 9 → 3 months, 67% (Systems Delivery, Sr Technical Manager IT, OSN STB) | 6 months → 3 weeks |
| Recommendation engine revenue | AED 14.8M (TPM, Field AI PM) | $15M incremental (OSN STB, Systems Delivery, AI CS PM) | $15M (Product site only) |
| OSN team size | 21-person team across 3 countries | 35-person distributed team (Dubai · India · Hungary) | 21 people, 3 countries |
| Switch TV architecture | 12 microservices (TPM, OSN STB) | 50+ microservices (Systems Delivery, Sr Technical Manager IT) | "Microservices", no count |
| OSN scope changes | 14 (Program, IT Service Delivery) | 25+ (OSN STB) | 14 |
| Revenue headline | $12M+ ARR (white-label SaaS) | $86M B2B2C telco revenue (OSN STB) | $12M+ ARR |
| LinkedIn URL | linkedin.com/in/2026mohitsingh | linkedin.com/in/mohit-singh-15288167 (OSN STB) | 2026mohitsingh |
| GitHub | github.com/mohit-singh4180 | github.com/mohitsingh4180 | mohit-singh4180 |

## 2. Things only you can add

- **Quotes.** Two or three short, specific quotes from a sponsor, a partner and an engineering
  lead. This is the most persuasive section a portfolio can have. Add them to `quotes: []` in each
  `content.js`. The section appears automatically once it has entries.
- **Photo.** Put `headshot.jpg` in each site's `public/` folder and set `photo: './headshot.jpg'`.
- **Skill ratings.** On each Skills page, the ratings are my reading of the evidence in your
  résumés. Adjust any `level` (1–5) you disagree with.
- **"The hard call" paragraphs.** Each comes from a résumé bullet (the 2-week recommendation
  hold, the 6-week early escalation, the 2-hour rollback, the CDN incident). A few add one
  sentence of framing. Read each case study once and adjust wording you wouldn't say in an interview.
- **Email on a public page.** Your Gmail address is shown on the sites, as on your résumés.
  Change `person.email` if you prefer a different address publicly.

## 3. Which résumé each site links to

| Site | `public/resume.pdf` is |
|---|---|
| delivery-manager | Mohit_Singh_Resume_Project_Manager.pdf |
| product-manager | Mohit_Singh_Resume_Technical_Product_Manager.pdf |
| program-manager | Mohit_Singh_Resume_Program_Project_Manager.pdf |

Replace a file whenever you update that résumé.

## 4. Case-study "decision" tables

Each case study now has a "The decision" table (what was at stake, options I weighed, the call I made,
how I scoped it, who I brought along). The "call I made" rows reuse the hard calls from your résumés. The
**"options I weighed" rows are inferred** from what each project's text implies, so read each one and edit the
option you actually considered in `decisionTable.options` in `src/content.js`. Delete any row you can't stand behind.

## 5. New case studies and AI sections (added in the latest update)

New case studies (MyOSN and the consumer apps, subscription lifecycle, Android STB for telco B2B2C and B2C, and the AI CMS
and recommendation engine as delivery stories) are written **only from facts already in your résumés**. Please check:

- **MyOSN:** the résumé mentions MyOSN retail as part of the roadmap you shaped. The release and uptime figures shown are
  platform-wide. Tell me which apply to MyOSN specifically, and what you delivered there.
- **Subscription lifecycle:** the 60% order-processing cut, 4-market carrier billing and Evergent / ICC CRM facts come from
  the résumés. The "call I made" and "options weighed" rows are inferred.
- **AI CMS "workflow and scheduler":** the résumé says "curation workflow". The scheduler is as you described it.
- **"AI in every phase":** every tool named (Claude Code, Vertex AI, Whisper, KB Studio, ADB agents) is from your résumés.

## 6. AI Lab (pet projects)

Everything in the AI Lab comes from the projects' own READMEs and notes. Check these before sharing widely:

- **Asha:** shown as "in development". The AI engine is built and unit-tested, the mobile app and backend are scaffolded, and the web check flow is still simulated. It handles photos of children, so confirm you are comfortable with it being public.
- **Omega Tools:** the product has no AI feature. The page says so, and lists Claude Code and SEO instead.
- **Bookaroundyou:** details come only from the earlier site text, since I found no repository for it.
- **Mondroid and the OCR crawler:** shown without any link. The crawler is described as reading "listing pages" and does not name any third-party site.
- **Private repositories:** no repository links are shown. Program Board's notes contain a seeded admin password. It isn't on the sites, but rotate it.
