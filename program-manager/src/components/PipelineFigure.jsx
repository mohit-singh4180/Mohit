// Horizontal build pipeline: numbered nodes on a rail that lights up in order when it scrolls into view.
// Data-driven from a case study's `flow` steps. On narrow screens the rail turns vertical (CSS only).
import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

const pad = (n) => String(n).padStart(2, '0');

export default function PipelineFigure({ steps, caption, tag = 'Schematic' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -60px 0px' });
  const reduce = useReducedMotion();
  const [on, setOn] = useState(reduce ? steps.length - 1 : -1);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return undefined;
    let i = 0;
    setOn(-1);
    const tick = () => { setOn(i); i += 1; };
    const first = setTimeout(tick, 200);
    const id = setInterval(() => { if (i >= steps.length) { clearInterval(id); return; } tick(); }, 560);
    return () => { clearTimeout(first); clearInterval(id); };
  }, [inView, run, reduce, steps.length]);

  return (
    <figure className="fig pipeline" ref={ref} style={{ '--n': steps.length }}>
      <ol className="pipe" aria-label="Delivery path, in order">
        {steps.map((s, i) => (
          <li key={s.label} className={`pipe-step${i <= on ? ' on' : ''}${i === on ? ' now' : ''}${i === steps.length - 1 ? ' last' : ''}`}>
            <span className="pipe-n">{pad(i + 1)}</span>
            <i className="pipe-node" aria-hidden="true" />
            {i < steps.length - 1 && <u className={`pipe-line${i < on ? ' fill' : ''}`} aria-hidden="true" />}
            <b>{s.label}</b>
            {s.sub && <span className="pipe-sub">{s.sub}</span>}
          </li>
        ))}
      </ol>
      <figcaption>
        <span>{caption}</span>
        <span>
          {!reduce && <button type="button" className="linkbtn" onClick={() => setRun((r) => r + 1)}>↻ Replay</button>}
          {' '}· {tag}
        </span>
      </figcaption>
    </figure>
  );
}
