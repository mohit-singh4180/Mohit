// Case-study building blocks: highlighted metrics, a "decision" table and a sticky section nav.
import { useEffect, useState } from 'react';

const METRIC = /(?<![\w.])(\$?\d[\d,.]*(?:\s?(?:[KMB](?![a-z])|%|×))?(?:\s?\/\s?10)?(?:-[a-z]+)?(?:\s(?:weeks?|minutes?|min|hours?|months?|days?|seconds?|ms|markets?|countries|years?|people|devices|users|vendors?|workstreams?|experiments?|releases?|integrations?)(?![a-z]))?)/g;

/** Wraps every number in a string so metrics stand out when scanning. */
export function Emph({ text }) {
  const parts = String(text).split(METRIC);
  return parts.map((p, i) => (i % 2 ? <strong className="m" key={i}>{p}</strong> : p));
}

/** rows: what was at stake · options weighed (chosen one marked) · the call · how it was scoped · who was brought along */
export function DecisionTable({ d }) {
  const rows = [
    d.stake && ['what was at stake', <p><Emph text={d.stake} /></p>],
    d.options?.length && ['options I weighed', (
      <ul className="opts">
        {d.options.map((o) => (
          <li key={o.t} className={o.chosen ? 'chosen' : ''}>
            {o.chosen && <em className="mono">chosen</em>}
            <span><b><Emph text={o.t} /></b>{o.why && <> {' '}<Emph text={o.why} /></>}</span>
          </li>
        ))}
      </ul>
    )],
    d.call && ['the call I made', <p><Emph text={d.call} /></p>],
    d.scope && ['how I scoped it', <p><Emph text={d.scope} /></p>],
    d.brought && ['who I brought along', <p><Emph text={d.brought} /></p>],
  ].filter(Boolean);
  return (
    <dl className="dtable">
      {rows.map(([k, v]) => (
        <div key={k}><dt className="mono">{k}</dt><dd>{v}</dd></div>
      ))}
    </dl>
  );
}

/** Sticky "on this page" bar. Highlights the section in view and scrolls smoothly on click. */
export function SectionNav({ items }) {
  const [cur, setCur] = useState(items[0]?.id);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean);
    if (!els.length || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver((entries) => {
      const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (vis[0]) setCur(vis[0].target.id);
    }, { rootMargin: '-110px 0px -60% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);
  const go = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  };
  return (
    <nav className="secnav" aria-label="On this page">
      <div className="wrap wide">
        <span className="mono">on this page</span>
        {items.map((i) => (
          <a key={i.id} href={`#${i.id}`} className={cur === i.id ? 'on' : ''} onClick={(e) => go(e, i.id)}>{i.label}</a>
        ))}
      </div>
    </nav>
  );
}
