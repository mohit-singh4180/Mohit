# SEO and AEO methodology for the three portfolios

Goal: when someone searches **"Mohit Singh"**, or a designation such as **"Senior Technical Delivery Manager Dubai"**,
**"Technical Product Manager Dubai"** or **"Senior Technical Program Manager UAE"**, these pages are a strong match and
get quoted by AI assistants. Everything here is white-hat. Black-hat tricks (hidden keyword text, cloaking, fake
reviews, link schemes, keyword stuffing) are deliberately not used: they get a site removed from search and would put
claims in front of employers that you cannot back up.

## What every page already has (built automatically from `src/content.js`)

| Technique | Where | Why it helps |
|---|---|---|
| Name-first title | `<title>` on every page | Matches name searches. Home: "Mohit Singh · <designation>" |
| Unique description (impact first) | `<meta description>` | Wins the click. Case pages lead with the result |
| Canonical URL | every page | One address per page, no duplicates |
| Real, crawlable URLs | `/work/<slug>/`, `/playbook/<slug>/`, `/skills/` | Each case study can rank on its own |
| Static HTML copy of the content | inside `#root` | Crawlers and AI that don't run JavaScript still read it |
| Person schema (JSON-LD) | home | Name, alternate names, job title, employer, school, credentials, skills, profile links |
| ProfilePage + ItemList | home | Tells engines this is a profile and lists the case studies |
| Article schema | case studies, playbooks | Headline, description, author, keywords, date modified |
| FAQPage schema + visible FAQ | home and every case study | Eligible for rich answers. The answers are visible on the page |
| BreadcrumbList | every sub-page | Clear site structure |
| Speakable | home and sub-pages | Marks the text suited to voice assistants |
| Open Graph + Twitter tags, headshot image | every page | Good link previews on LinkedIn and messaging apps |
| Geo tags (Dubai, AE-DU) | every page | Local relevance |
| `sitemap.xml` per site + a root index | `/Mohit/sitemap.xml` | Lists every page for crawlers |
| `llms.txt` + `llms-full.txt` per site | `/Mohit/llms.txt` | A clean Markdown copy of each site for AI assistants and answer engines |
| Semantic HTML, one `h1` per page, alt text, mobile layout | all pages | Accessibility and ranking signals |

## AI Lab pages (`/ai-lab/` and `/ai-lab/<project>/`)

The AI Lab has its own index page and one page per project (Devta, Asha, Program Board, KB Studio, Bookaroundyou,
Omega Tools, the OCR data builder and Mondroid). Each is built and optimised like a case study.

| Technique | How it is applied |
|---|---|
| Title | `<Project>: <one-line headline> | Mohit Singh`. Project and name first, so name and project searches both match |
| Description | The headline, then the resolution. Leads with what it does |
| Canonical URL and sitemap | Every project page has its own address and is listed in each site's `sitemap.xml` |
| Keywords | Site keywords plus the project name, its tag (for example "Agentic RAG") and its stack |
| Schema | `WebPage` for the index, `Article` for projects, plus `BreadcrumbList` and `FAQPage` |
| Quick answers (AEO) | Three questions per project: "What is X?", "What problem does X solve?", "What AI technology does X use?" |
| Crawlable copy | Problem, resolution, AI technology, stack, features and sub-features, and the workflow steps in plain HTML |
| AI assistants | Every project is also in `llms-full.txt`, with its problem, resolution, AI technology and features |
| Internal links | Home teaser, the menu link "AI Lab", and "More from the AI Lab" on every project |
| Role-specific story | The same project is told once per designation, so each site ranks for its own role and avoids duplicate text across sites |

Query phrases these pages are written to match: "AI spec-driven development", "agentic RAG knowledge base",
"AI meeting minutes tool", "face recognition missing children app", "AI venue booking assistant",
"RFQ platform for industrial tools", "OCR business data crawler" and "autonomous set-top box test agents".

Accuracy rules for these pages: only facts from each project's own notes, honest status ("in development" for Asha, "no AI
feature in the product" for Omega Tools), no links to private repositories, and no secrets.

## Recruiter and ATS layer (home page)

| Element | What it does |
|---|---|
| "Skim in 30 seconds" | Six result bullets that each start with a strong action verb and carry a number, plus a facts card: target roles, location, experience, certifications, education, contact |
| "Skills at a glance" | 50 to 60 skills in the exact terms employers type (for example "Stakeholder management", "Release management", "SAFe", "ServiceNow", "Backlog prioritisation"), grouped by method, tool, platform, AI and compliance |
| Section bar | A sticky "on this page" bar (Skim, Titles, Skills, Work, AI, AI Lab, First 90 days, Experience, Contact) so a skimmer can jump |
| Standard headings | Experience, Certifications and Education use the headings applicant tracking systems look for |
| Structured data | The skills list feeds `knowsAbout` and the Occupation `skills` in the Person schema, and the static copy and `llms-full.txt` |
| Verb standard | Every bullet opens with a strong verb (led, delivered, shipped, cut, drove, escalated, secured). Weak verbs (helped, worked on, supported, handled, was responsible for) are replaced |

Only skills that a project on the site backs up are listed. Certifications you do not hold (for example PRINCE2) are not claimed.

## Keyword plan per site

| Site | Primary phrases | Secondary phrases |
|---|---|---|
| Delivery | AI Delivery Manager Dubai, Senior Technical Delivery Manager Dubai, Technical Project Manager Dubai | subscription lifecycle management, Android STB delivery, B2B2C telco delivery, MyOSN app delivery, AI CMS delivery, multi-country vendor management, SOW management, AWS to Azure migration |
| Product | Forward Deployed AI Product Manager Dubai, Technical Product Manager Dubai, AI Product Manager UAE | subscription lifecycle management, Android TV product manager, AI CMS product manager, recommendation engine product manager, vendor and partner management |
| Program | AI Delivery Manager Dubai, Senior Technical Program Manager Dubai, Programme Manager UAE | subscription lifecycle programme, Android STB programme, B2B2C telco programme, multi-country vendor management |

Name variants (`Mohit Singh`, `Mohit Singh Dubai`, `Mohit Singh <designation>`) are in every site's `seo.keywords`
and the Person schema's `alternateName`.

## Answer-engine (AEO) rules used

1. Put the answer first. Every page opens with the result, then the story.
2. Write questions the way people ask them ("What has Mohit Singh delivered for telco partners?") with a 1 to 3 sentence answer.
3. Use numbers. Specific figures get quoted.
4. Keep one fact in one place, and keep it identical across all three sites and your résumé (see `CONFIRM.md`).
5. Give AI assistants a clean file: `llms-full.txt` holds the whole site as Markdown.

## Off-page steps (these move rankings most)

1. Verify each site in Google Search Console and Bing Webmaster Tools and submit `https://mohit-singh4180.github.io/Mohit/sitemap.xml`.
2. Use the same designation phrases in your LinkedIn headline, About, Featured and Experience, and link to the matching portfolio.
3. Link all three sites from your GitHub profile and the ResolveWork AI organisation.
4. Add the matching portfolio link to each Indeed profile and job application.
5. Buy a custom domain such as `mohitsingh.me`. A GitHub Pages address starts with little authority. I can switch the sites over.
6. Get a few real recommendations on LinkedIn and add them as `quotes` in `content.js`.
7. Publish one short article or post per case study on LinkedIn that links back to it.

No one can promise a number-one ranking. Rankings depend on competition, domain age and links. These steps make the
pages as easy as possible for search engines and AI assistants to find, read and quote.
