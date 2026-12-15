// Build-time SEO and AEO: writes crawlable meta tags, JSON-LD structured data and a static HTML copy
// of the page's key content, all generated from src/content.js so the markup never drifts from the page.
import content from './src/content.js';

const BASE = 'https://mohit-singh4180.github.io/Mohit';
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const text = (s = '') => String(s).replace(/<[^>]+>/g, '');

export default function seoPlugin(slug) {
  return {
    name: 'portfolio-seo',
    transformIndexHtml(html) {
      const c = content;
      const url = `${BASE}/${slug}/`;
      const { person, seo } = c;
      const faq = seo.faq || [];
      const sameAs = [person.linkedin, person.github].filter(Boolean);

      const personLd = {
        '@type': 'Person',
        '@id': `${url}#person`,
        name: person.name,
        jobTitle: person.role,
        description: seo.description,
        url,
        address: { '@type': 'PostalAddress', addressLocality: 'Dubai', addressCountry: 'AE' },
        knowsAbout: seo.keywords,
        hasCredential: c.certs.map((n) => ({ '@type': 'EducationalOccupationalCredential', name: n })),
        sameAs,
      };
      const graph = [
        personLd,
        { '@type': 'WebSite', '@id': `${BASE}/${slug}/#site`, url, name: seo.title, inLanguage: 'en', publisher: { '@id': `${url}#person` } },
        { '@type': 'ProfilePage', '@id': `${url}#page`, url, name: seo.title, description: seo.description, mainEntity: { '@id': `${url}#person` }, isPartOf: { '@id': `${url}#site` } },
      ];
      if (faq.length) {
        graph.push({
          '@type': 'FAQPage',
          '@id': `${url}#faq`,
          mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        });
      }

      const head = [
        `<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1" />`,
        `<meta name="keywords" content="${esc((seo.keywords || []).join(', '))}" />`,
        `<meta name="author" content="${esc(person.name)}" />`,
        `<link rel="canonical" href="${url}" />`,
        `<meta property="og:type" content="profile" />`,
        `<meta property="og:site_name" content="${esc(person.name)}" />`,
        `<meta property="og:title" content="${esc(seo.title)}" />`,
        `<meta property="og:description" content="${esc(seo.description)}" />`,
        `<meta property="og:url" content="${url}" />`,
        `<meta property="og:locale" content="en_AE" />`,
        `<meta name="twitter:card" content="summary" />`,
        `<meta name="twitter:title" content="${esc(seo.title)}" />`,
        `<meta name="twitter:description" content="${esc(seo.description)}" />`,
        `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>`,
      ].join('\n    ');

      // Static copy of the real page content for crawlers and AI answer engines that do not run JavaScript.
      // It is the same text users see once the app loads (no hidden or different content).
      const li = (a) => a.map((x) => `<li>${x}</li>`).join('');
      const body = `
      <main id="static-content">
        <h1>${esc(person.name)}: ${esc(person.role)} in Dubai</h1>
        <p>${esc(text(c.hero.sub))}</p>
        <ul>${li(c.hero.stats.map((s) => `<strong>${esc(s.value)}</strong> ${esc(s.label)}`))}</ul>
        <h2>Case studies</h2>
        <ul>${li((c.work || []).map((w) => `<strong>${esc(w.title)}</strong> ${esc(w.card)}`))}</ul>
        <h2>Skills</h2>
        ${(c.skills?.groups || []).map((g) => `<h3>${esc(g.name)}</h3><p>${esc(g.items.map((i) => i.name).join(', '))}</p>`).join('')}
        <h2>Experience</h2>
        <ul>${li((c.timeline || []).map((t) => `<strong>${esc(t.org)}</strong>, ${esc(t.role)} (${esc(t.when)}). ${esc(t.body)}`))}</ul>
        <h2>Certifications</h2>
        <p>${esc(c.certs.join(', '))}</p>
        ${faq.length ? `<h2>Frequently asked questions</h2>${faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}` : ''}
      </main>`;

      return html
        .replace('<html lang="en">', '<html lang="en">')
        .replace(/<title>[^<]*<\/title>/, `<title>${esc(seo.title)}</title>`)
        .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(seo.description)}" />`)
        .replace('</head>', `    ${head}\n  </head>`)
        .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
    },
  };
}
