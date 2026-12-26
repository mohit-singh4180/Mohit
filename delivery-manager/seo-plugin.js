// Build-time SEO and AEO, generated from src/content.js so the markup never drifts from the page:
// meta tags, JSON-LD (Person, ProfilePage, ItemList, Article, FAQPage, BreadcrumbList), a crawlable static copy of
// the content, one pre-rendered HTML file per route, a sitemap, and an llms-full.txt for AI assistants.
import fs from 'node:fs';
import path from 'node:path';
import content from './src/content.js';
import caseFaq from './src/caseFaq.js';

const ORIGIN = 'https://mohit-singh4180.github.io';
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const plain = (s = '') => String(s).replace(/<[^>]+>/g, '');
const clip = (s, n) => (s.length <= n ? s : `${s.slice(0, n - 1).replace(/\s+\S*$/, '')}…`);
// The static copy is for crawlers and no-JS readers. Hide it while the app loads so there is no unstyled flash.
const HIDE = '<style>#static-content{visibility:hidden}</style><noscript><style>#static-content{visibility:visible}</style></noscript>';
const li = (a) => a.map((x) => `<li>${x}</li>`).join('');

export default function seoPlugin(slug) {
  const c = content;
  const { person, seo } = c;
  const home = `${ORIGIN}/Mohit/${slug}/`;
  const faq = seo.faq || [];
  const titles = person.titles?.length ? person.titles : [person.role];
  const atsList = (c.atsSkills?.groups || []).flatMap((g) => g.items);
  const headTitles = titles.slice(0, 2).join(' and ');
  const today = new Date().toISOString().slice(0, 10);
  let outDir;

  // ── structured data ──────────────────────────────────────────────────────────
  const personLd = {
    '@type': 'Person', '@id': `${home}#person`, name: person.name,
    alternateName: [...titles.map((x) => `${person.name} ${x}`), `${person.name} Dubai`, `${person.name} OSN`],
    telephone: person.phone, image: `${home}headshot.jpg`, jobTitle: titles[0], description: seo.description, url: home,
    address: { '@type': 'PostalAddress', addressLocality: 'Dubai', addressCountry: 'AE' },
    worksFor: { '@type': 'Organization', name: 'OSN (Orbit Showtime Network)' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'GGSIP University' },
    hasOccupation: titles.map((x) => ({ '@type': 'Occupation', name: x, occupationLocation: { '@type': 'City', name: 'Dubai' }, skills: atsList.join(', ') })),
    knowsAbout: [...new Set([...(seo.keywords || []), ...atsList])],
    hasCredential: c.certs.map((n) => ({ '@type': 'EducationalOccupationalCredential', name: n })),
    sameAs: [person.linkedin, person.github, person.githubOrg].filter(Boolean),
  };

  const homeGraph = () => {
    const g = [personLd,
      { '@type': 'WebSite', '@id': `${home}#site`, url: home, name: seo.title, inLanguage: 'en', publisher: { '@id': `${home}#person` } },
      { '@type': 'ProfilePage', '@id': `${home}#page`, url: home, name: seo.title, description: seo.description, dateModified: today,
        mainEntity: { '@id': `${home}#person` }, isPartOf: { '@id': `${home}#site` },
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.sub'] } },
      { '@type': 'ItemList', '@id': `${home}#work`, name: `${person.name}: case studies`,
        itemListElement: (c.work || []).map((w, i) => ({ '@type': 'ListItem', position: i + 1, name: plain(w.title), url: `${home}work/${w.slug}/` })) }];
    if (faq.length) g.push({ '@type': 'FAQPage', '@id': `${home}#faq`, mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
    return g;
  };

  // ── routes: one pre-rendered page per case study, playbook and the skills page ──
  const routes = [];
  for (const w of c.work || []) {
    const qa = caseFaq(w);
    const d = w.decisionTable;
    routes.push({
      path: `work/${w.slug}/`, type: 'case', headline: plain(w.title), keywords: [...(seo.keywords || []), ...(w.tags || [])], faq: qa,
      title: `${plain(w.title)} | ${person.name}`,
      description: clip(`${w.short?.why || w.card} ${w.short?.did || ''}`.trim(), 300),
      body: `<main id="static-content"><p><a href="${home}">${esc(person.name)}, ${esc(person.role)}</a></p><h1>${esc(w.title)}</h1><p>${esc(w.lede || w.card)}</p>
        ${w.short ? `<h2>The short version</h2><h3>Before</h3><p>${esc(w.short.before)}</p><h3>What I did</h3><p>${esc(w.short.did)}</p><h3>Why it matters</h3><p>${esc(w.short.why)}</p>` : ''}
        ${w.kpis ? `<h2>Key numbers</h2><ul>${li(w.kpis.map((k) => `<strong>${esc(k.v)}</strong> ${esc(k.l)}`))}</ul>` : ''}
        ${w.flow ? `<h2>How it ran</h2><ol>${li(w.flow.map((f) => `<strong>${esc(f.label)}</strong>${f.sub ? `: ${esc(f.sub)}` : ''}`))}</ol>` : ''}
        <h2>The problem</h2>${(w.problem || []).map((p) => `<p>${esc(p)}</p>`).join('')}
        ${d ? `<h2>The decision</h2><p><strong>At stake:</strong> ${esc(d.stake)}</p><ul>${li((d.options || []).map((o) => `${o.chosen ? '<strong>Chosen: </strong>' : ''}${esc(o.t)}. ${esc(o.why || '')}`))}</ul><p><strong>The call:</strong> ${esc(d.call)}</p>` : ''}
        ${w.approach ? `<h2>Approach</h2><ol>${li(w.approach.map((a) => `<strong>${esc(a.title)}</strong>: ${esc(a.body)}`))}</ol>` : ''}
        ${w.results ? `<h2>Results</h2><ul>${li(w.results.map(esc))}</ul>` : ''}
        ${qa.length ? `<h2>Quick answers</h2>${qa.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}` : ''}</main>`,
    });
  }
  for (const p of c.playbooks || []) {
    routes.push({
      path: `playbook/${p.slug}/`, type: 'playbook', headline: plain(p.title), keywords: seo.keywords,
      title: `${plain(p.title)} | ${person.name}`, description: clip(p.hook || p.lede, 300),
      body: `<main id="static-content"><p><a href="${home}">${esc(person.name)}, ${esc(person.role)}</a></p><h1>${esc(p.title)}</h1><p>${esc(p.lede || p.hook)}</p>
        ${(p.sections || []).map((s) => `<h2>${esc(s.title)}</h2>`).join('')}</main>`,
    });
  }
  if (c.skills) {
    routes.push({
      path: 'skills/', type: 'skills', headline: `Skills of ${person.name}`, keywords: seo.keywords,
      title: `Skills, rated | ${person.name}, ${person.role}`, description: clip(c.skills.intro, 300),
      items: c.skills.groups.flatMap((g) => g.items.map((i) => i.name)),
      body: `<main id="static-content"><p><a href="${home}">${esc(person.name)}, ${esc(person.role)}</a></p><h1>${esc(c.skills.title)}</h1><p>${esc(c.skills.intro)}</p>
        ${c.skills.groups.map((g) => `<h2>${esc(g.name)}</h2><ul>${li(g.items.map((i) => `<strong>${esc(i.name)}</strong> (${esc(i.years)}): ${esc(i.evidence)}`))}</ul>`).join('')}</main>`,
    });
  }

  if (c.aiLab) {
    const lab = c.aiLab;
    routes.push({
      path: 'ai-lab/', type: 'ai-lab', headline: `AI Lab of ${person.name}`, keywords: [...(seo.keywords || []), ...lab.projects.map((x) => x.name)],
      title: `AI Lab: ${lab.projects.length} AI projects | ${person.name}`, description: clip(`${lab.intro} ${lab.projects.map((x) => x.name).join(', ')}.`, 300),
      body: `<main id="static-content"><p><a href="${home}">${esc(person.name)}, ${esc(person.role)}</a></p><h1>${esc(lab.title)}</h1><p>${esc(lab.intro)}</p>
        <ul>${li(lab.projects.map((x) => `<a href="${home}ai-lab/${x.slug}/"><strong>${esc(x.name)}</strong></a> (${esc(x.tag)}): ${esc(x.headline)}`))}</ul></main>`,
    });
    for (const x of lab.projects) {
      const qa = [
        { q: `What is ${x.name}?`, a: `${x.headline} ${x.resolution}` },
        { q: `What problem does ${x.name} solve?`, a: x.problem },
        { q: `What AI technology does ${x.name} use?`, a: `${x.tech.join('; ')}.` },
      ];
      routes.push({
        path: `ai-lab/${x.slug}/`, type: 'case', headline: `${x.name}: ${x.headline}`, keywords: [...(seo.keywords || []), x.name, x.tag, ...x.stack], faq: qa,
        title: `${x.name}: ${plain(x.headline).replace(/\.$/, '')} | ${person.name}`, description: clip(`${x.headline} ${x.resolution}`, 300),
        body: `<main id="static-content"><p><a href="${home}ai-lab/">AI Lab</a> · <a href="${home}">${esc(person.name)}, ${esc(person.role)}</a></p><h1>${esc(x.name)}</h1><p>${esc(x.headline)}</p>
          <h2>${esc(lab.lens)}</h2><p>${esc(x.story)}</p><h2>The problem</h2><p>${esc(x.problem)}</p><h2>The resolution</h2><p>${esc(x.resolution)}</p>
          <h2>AI technology used</h2><ul>${li(x.tech.map(esc))}</ul><p>Stack: ${esc(x.stack.join(', '))}</p>
          <h2>Features and sub-features</h2>${x.features.map((g) => `<h3>${esc(g.name)}</h3><ul>${li(g.items.map(esc))}</ul>`).join('')}
          <h2>Workflow</h2><ol>${li(x.flow.map((f) => `<strong>${esc(f.label)}</strong>: ${esc(f.sub)}`))}</ol>
          <h2>Quick answers</h2>${qa.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}</main>`,
      });
    }
  }

  const homeBody = () => `
      <main id="static-content">
        <h1>${esc(person.name)}: ${esc(headTitles)} in Dubai</h1>
        <p>${esc(plain(c.hero.sub))}</p>
        <ul>${li(c.hero.stats.map((s) => `<strong>${esc(s.value)}</strong> ${esc(s.label)}`))}</ul>
        ${c.recruiter ? `<h2>${esc(c.recruiter.title)}</h2><ul>${li(c.recruiter.bullets.map(esc))}</ul><dl>${c.recruiter.facts.map((f) => `<dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd>`).join('')}</dl>` : ''}
        ${c.atsSkills ? `<h2>${esc(c.atsSkills.title)}</h2>${c.atsSkills.groups.map((g) => `<h3>${esc(g.name)}</h3><p>${esc(g.items.join(', '))}</p>`).join('')}` : ''}
        <h2>Case studies</h2>
        <ul>${li((c.work || []).map((w) => `<a href="${home}work/${w.slug}/"><strong>${esc(w.title)}</strong></a> ${esc(w.card)}`))}</ul>
        ${c.aiPhases ? `<h2>${esc(c.aiPhases.title)}</h2><p>${esc(c.aiPhases.intro)}</p><ul>${li(c.aiPhases.phases.map((p) => `<strong>${esc(p.phase)}</strong>: ${esc(p.body)} (${esc(p.tools.join(', '))})`))}</ul>` : ''}
        ${c.aiLab ? `<h2>${esc(c.aiLab.title)}</h2><p>${esc(c.aiLab.intro)}</p><ul>${li(c.aiLab.projects.map((x) => `<a href="${home}ai-lab/${x.slug}/"><strong>${esc(x.name)}</strong></a>: ${esc(x.headline)}`))}</ul>` : ''}
        <h2>Skills</h2>
        ${(c.skills?.groups || []).map((g) => `<h3>${esc(g.name)}</h3><p>${esc(g.items.map((i) => i.name).join(', '))}</p>`).join('')}
        <p><a href="${home}skills/">Skills and ratings</a></p>
        <h2>Experience</h2>
        <ul>${li((c.timeline || []).map((t) => `<strong>${esc(t.org)}</strong>, ${esc(t.role)} (${esc(t.when)}). ${esc(t.body)}`))}</ul>
        <h2>Certifications</h2>
        <p>${esc(c.certs.join(', '))}</p>
        ${c.education ? `<h2>Education</h2><p>${esc(c.education.join('; '))}</p>` : ''}
        ${faq.length ? `<h2>Frequently asked questions</h2>${faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}` : ''}
      </main>`;

  const ld = (graph) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>`;

  const routeGraph = (r) => {
    const url = `${home}${r.path}`;
    const g = [
      { '@type': (r.type === 'skills' || r.type === 'ai-lab') ? 'WebPage' : 'Article', '@id': `${url}#page`, url, headline: r.headline, description: r.description, inLanguage: 'en',
        dateModified: today, isAccessibleForFree: true, keywords: (r.keywords || []).join(', '),
        author: { '@type': 'Person', '@id': `${home}#person`, name: person.name, url: home },
        publisher: { '@id': `${home}#person` }, image: `${home}headshot.jpg`, isPartOf: { '@id': `${home}#site` },
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.lede'] } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: person.name, item: home },
        { '@type': 'ListItem', position: 2, name: r.headline, item: url } ] },
    ];
    if (r.type === 'skills') g.push({ '@type': 'ItemList', name: `Skills of ${person.name}`, itemListElement: (r.items || []).map((n, i) => ({ '@type': 'ListItem', position: i + 1, name: n })) });
    if (r.faq?.length) g.push({ '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: r.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
    return g;
  };

  const metaTags = (url, title, description, type, keywords) => [
    `<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" />`,
    `<meta name="keywords" content="${esc((keywords || []).join(', '))}" />`,
    `<meta name="author" content="${esc(person.name)}" />`,
    `<meta name="geo.region" content="AE-DU" />`,
    `<meta name="geo.placename" content="Dubai" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" type="text/plain" href="${home}llms-full.txt" title="Full text for AI assistants" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:site_name" content="${esc(person.name)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${home}headshot.jpg" />`,
    `<meta property="og:image:alt" content="${esc(person.name)}, ${esc(person.role)}" />`,
    `<meta property="og:locale" content="en_AE" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${home}headshot.jpg" />`,
  ].join('\n    ');

  // swap the home page's SEO head and static body for a route's own
  const retarget = (html, r) => {
    const url = `${home}${r.path}`;
    return html
      .replace(/<title>[^<]*<\/title>/, `<title>${esc(r.title)}</title>`)
      .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(r.description)}" />`)
      .replace(/<meta name="keywords"[^>]*>/, `<meta name="keywords" content="${esc((r.keywords || []).join(', '))}" />`)
      .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`)
      .replace(/<meta property="og:type"[^>]*>/, `<meta property="og:type" content="${r.type === 'skills' ? 'website' : 'article'}" />`)
      .replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(r.title)}" />`)
      .replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(r.description)}" />`)
      .replace(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`)
      .replace(/<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${esc(r.title)}" />`)
      .replace(/<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${esc(r.description)}" />`)
      .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, ld(routeGraph(r)))
      .replace(/<main id="static-content">[\s\S]*?<\/main>/, r.body.trim());
  };

  // llms-full.txt: the whole site as plain Markdown for AI assistants and answer engines
  const llmsFull = () => {
    const L = [`# ${person.name}: ${headTitles}, Dubai`, '', `Also known for: ${titles.slice(2).join(', ') || person.role}`, '', `> ${seo.description}`, '', `Site: ${home}`, `LinkedIn: ${person.linkedin}`, `GitHub: ${person.github}`, ''];
    L.push('## Summary', plain(c.hero.sub), '', ...c.hero.stats.map((s) => `- ${s.value}: ${s.label}`), '');
    L.push('## Experience', ...(c.timeline || []).map((t) => `- ${t.when}, ${t.org}, ${t.role}: ${t.body}`), '');
    L.push('## Certifications', c.certs.join(', '), '');
    if (c.education) L.push('## Education', ...c.education.map((e) => `- ${e}`), '');
    if (c.recruiter) L.push(`## ${c.recruiter.title}`, ...c.recruiter.bullets.map((b) => `- ${b}`), '', ...c.recruiter.facts.map((f) => `- ${f.k}: ${f.v}`), '');
    if (c.atsSkills) L.push('## Skills at a glance', ...c.atsSkills.groups.map((g) => `- ${g.name}: ${g.items.join(', ')}`), '');
    if (c.aiPhases) L.push(`## ${c.aiPhases.title}`, c.aiPhases.intro, ...c.aiPhases.phases.map((p) => `- ${p.phase}: ${p.body} (${p.tools.join(', ')})`), '');
    L.push('## Case studies');
    for (const w of c.work || []) {
      L.push('', `### ${plain(w.title)}`, `URL: ${home}work/${w.slug}/`, w.lede || w.card);
      if (w.short) L.push(`- Before: ${w.short.before}`, `- What I did: ${w.short.did}`, `- Why it matters: ${w.short.why}`);
      if (w.decisionTable?.call) L.push(`- The call: ${w.decisionTable.call}`);
      if (w.results) L.push('- Results:', ...w.results.map((r) => `  - ${r}`));
    }
    if (c.aiLab) { L.push('', '## AI Lab'); for (const x of c.aiLab.projects) L.push('', `### ${x.name} (${x.tag})`, `URL: ${home}ai-lab/${x.slug}/`, x.headline, `- Problem: ${x.problem}`, `- Resolution: ${x.resolution}`, `- AI technology: ${x.tech.join('; ')}`, `- Features: ${x.features.map((g) => `${g.name} (${g.items.join(', ')})`).join('; ')}`); }
    L.push('', '## Skills');
    for (const g of c.skills?.groups || []) L.push(`- ${g.name}: ${g.items.map((i) => i.name).join(', ')}`);
    L.push('', '## Frequently asked questions', ...faq.flatMap((f) => [`**${f.q}**`, f.a, '']));
    return L.join('\n');
  };

  return {
    name: 'portfolio-seo',
    configResolved(cfg) { outDir = path.resolve(cfg.root, cfg.build.outDir); },
    transformIndexHtml(html) {
      return html
        .replace(/<title>[^<]*<\/title>/, `<title>${esc(seo.title)}</title>`)
        .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(seo.description)}" />`)
        .replace('</head>', `    ${metaTags(home, seo.title, seo.description, 'profile', seo.keywords)}\n    ${ld(homeGraph())}\n    ${HIDE}\n  </head>`)
        .replace('<div id="root"></div>', `<div id="root">${homeBody()}</div>`);
    },
    closeBundle() {
      const indexPath = path.join(outDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;
      const base = fs.readFileSync(indexPath, 'utf8');
      for (const r of routes) {
        const dir = path.join(outDir, r.path);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, 'index.html'), retarget(base, r));
      }
      const urls = [home, ...routes.map((r) => `${home}${r.path}`)];
      fs.writeFileSync(path.join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
      fs.writeFileSync(path.join(outDir, 'llms-full.txt'), llmsFull());
    },
  };
}
