// Case-study building blocks: highlighted metrics, a "decision" table and a sticky section nav.
import { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';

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

/** Adds `on` once the element has scrolled into view, so CSS transitions can play. */
function useReveal() {
  const ref = useRef(null);
  const on = useInView(ref, { once: true, margin: '0px 0px -40px 0px' });
  return [ref, on];
}

/** A step's input -> action -> output flow, drawn inside the step it explains. */
export function StepDiagram({ d, title }) {
  const [ref, on] = useReveal();
  if (d.delta) return <DeltaDiagram d={d.delta} />;
  return (
    <div className={`sd${on ? ' on' : ''}`} ref={ref} role="img" aria-label={`${d.in.join(', ')} leads to ${title}, which produces ${d.out.join(', ')}`}>
      <div className="sd-col">{d.in.map((x, i) => <span className="sd-chip in" style={{ '--i': i }} key={x}>{x}</span>)}</div>
      <span className="sd-arr" aria-hidden="true" />
      <div className="sd-node">{title}</div>
      <span className="sd-arr b" aria-hidden="true" />
      <div className="sd-col">{d.out.map((x, i) => <span className="sd-chip out" style={{ '--i': i + d.in.length }} key={x}>{x}</span>)}</div>
    </div>
  );
}

/** Before -> after for one measure, with bars to scale and the change computed from the numbers. */
export function DeltaDiagram({ d }) {
  const [ref, on] = useReveal();
  const max = Math.max(d.from.v, d.to.v) || 1;
  const pct = Math.round(((d.to.v - d.from.v) / d.from.v) * 100);
  return (
    <div className={`dd${on ? ' on' : ''}`} ref={ref} role="img" aria-label={`${d.label}: ${d.from.d} to ${d.to.d}`}>
      <div className="dd-h"><span className="mono">{d.label}</span><b className={pct < 0 ? 'down' : 'up'}>{pct > 0 ? '+' : ''}{pct}%</b></div>
      <div className="dd-row"><span>before</span><i><u style={{ width: `${(d.from.v / max) * 100}%` }} /></i><b>{d.from.d}</b></div>
      <div className="dd-row after"><span>after</span><i><u style={{ width: `${Math.max((d.to.v / max) * 100, 2)}%` }} /></i><b>{d.to.d}</b></div>
    </div>
  );
}

/** The decision as a path: what was at stake, the options, the one chosen, and what it produced. */
export function DecisionFlow({ d }) {
  const [ref, on] = useReveal();
  const chosen = (d.options || []).find((o) => o.chosen);
  const first = (d.stake || '').split(/(?<=[.!?])\s/)[0];
  return (
    <div className={`df${on ? ' on' : ''}`} ref={ref} role="img" aria-label="Decision path: stake, options, chosen option and result">
      <div className="df-box stake"><span className="mono">at stake</span><p>{first}</p></div>
      <span className="df-arr" aria-hidden="true" />
      <div className="df-opts">
        {(d.options || []).map((o) => (
          <div className={`df-box opt${o.chosen ? ' chosen' : ''}`} key={o.t}>
            {o.chosen && <span className="mono">chosen</span>}
            <p><Emph text={o.t} /></p>
          </div>
        ))}
      </div>
      <span className="df-arr b" aria-hidden="true" />
      <div className="df-box result"><span className="mono">result</span><p><Emph text={chosen?.why || d.call} /></p></div>
    </div>
  );
}

/** Who and what was in play, taken from the workflow's actors. The risk sat in the hand-offs between them. */
export function ActorMap({ actors, hops }) {
  const [ref, on] = useReveal();
  return (
    <div className={`am${on ? ' on' : ''}`} ref={ref} role="img" aria-label={`In play: ${actors.map((a) => a.label).join(', ')}`}>
      <div className="am-row" style={{ '--n': actors.length }}>
        {actors.map((a, i) => (
          <div className="am-a" style={{ '--i': i }} key={a.id}>
            <b>{a.label}</b>{a.sub && <span>{a.sub}</span>}
            {i < actors.length - 1 && <em aria-hidden="true" />}
          </div>
        ))}
      </div>
      <p className="mono am-cap">{actors.length} parties · {hops} hand-offs · the risk sits in the hand-offs</p>
    </div>
  );
}

/** Pulls "from X to Y" or "X to Y" changes out of a result line so they read at a glance. */
export function ResultLine({ text }) {
  const UNIT = '(?:K|M|%|×|min(?:utes?)?|hours?|weeks?|months?|days?|seconds?|pts|points?)';
  const m = String(text).match(new RegExp(`(?:from )?(\\$?\\d[\\d,.]*\\s?${UNIT}?)\\s+to\\s+(\\$?\\d[\\d,.]*\\s?${UNIT}?)(?![\\w%])`, 'i'));
  let a, z;
  if (m) {
    a = m[1].trim().replace(/[.,]$/, '');
    z = m[2].trim().replace(/[.,]$/, '');
    const unit = a.match(/[A-Za-z%×]+$/);
    if (unit && !/[A-Za-z%×]$/.test(z)) z = `${z} ${unit[0]}`;
  }
  return (
    <>
      <Emph text={text} />
      {m && <span className="chg" aria-hidden="true"><i>{a}</i> → <b>{z}</b></span>}
    </>
  );
}
