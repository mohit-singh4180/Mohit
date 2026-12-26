// Shared figure primitives. Every size is computed from the data passed in.
// Compare bars are drawn to scale and only ever take real numbers.
import { motion } from 'motion/react';
import { AnimatedNumber, ease, item, Stagger } from './Motion.jsx';

export function Flow({ steps, horizontal = false }) {
  return (
    <Stagger className={`flow${horizontal ? ' h' : ''}`} gap={0.08}>
      {steps.map((s, i) => (
        <motion.div className="flow-step" key={s.label} variants={item}>
          <i>{String(i + 1).padStart(2, '0')}</i>
          <div>
            <b>{s.label}</b>
            {s.sub && <span>{s.sub}</span>}
          </div>
        </motion.div>
      ))}
    </Stagger>
  );
}

/** rows: [{label, value, display}] — first row is drawn as the "before" state. Bars scale to the largest value. */
export function Compare({ title, rows, note, plain = false }) {
  const max = Math.max(...rows.map((r) => r.value)) || 1;
  return (
    <div className="cmp">
      <div className="cmp-t">{title}</div>
      {rows.map((r, i) => {
        const pct = Math.max((r.value / max) * 100, r.value > 0 ? 1.5 : 0);
        return (
          <div className={`cmp-row${i === 0 && rows.length > 1 && !plain ? ' before' : ''}`} key={r.label}>
            <span>{r.label}</span>
            <i>
              <motion.u initial={{ width: 0 }} whileInView={{ width: `${pct}%` }} viewport={{ once: true }}
                transition={{ duration: 0.9, ease, delay: i * 0.15 }} />
            </i>
            <b>{r.display ?? r.value}</b>
          </div>
        );
      })}
      {note && <div className="cmp-note">{note}</div>}
    </div>
  );
}

export function Kpis({ items, className = 'kgrid' }) {
  return (
    <Stagger className={className}>
      {items.map((k) => (
        <motion.div key={k.l} variants={item}>
          <b><AnimatedNumber value={k.v} /></b>
          <span>{k.l}</span>
        </motion.div>
      ))}
    </Stagger>
  );
}
