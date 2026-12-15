// Data-driven, animated sequence diagram. Layout is computed from the data, nothing is positioned by hand.
// seq = { actors:[{id,label,sub}], steps:[{from,to,label,when,kind:'call'|'reply'|'note'}], outcome:{v,l} }
import { useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { ease } from './Motion.jsx';

const COL = 172;   // width per actor
const GUT = 78;    // left gutter for the "when" column
const HEAD = 64;   // actor header height
const ROW = 50;    // height per step
const OUT = 64;    // outcome band height

export default function SequenceDiagram({ seq, caption }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -80px 0px' });
  const reduce = useReducedMotion();
  const [run, setRun] = useState(0);
  const [hover, setHover] = useState(null);

  const idx = Object.fromEntries(seq.actors.map((a, i) => [a.id, i]));
  const cx = (id) => GUT + idx[id] * COL + COL / 2;
  const W = GUT + seq.actors.length * COL;
  const top = HEAD + 26;
  const H = top + seq.steps.length * ROW + (seq.outcome ? OUT + 18 : 10);
  const lifeEnd = top + seq.steps.length * ROW;
  const per = Math.min(0.32, 2.6 / seq.steps.length);  // whole diagram plays in ~3s regardless of length
  const play = inView && !reduce;
  const t = (i) => (reduce ? 0 : 0.25 + i * per);

  return (
    <figure className="fig seq" style={{ margin: 0 }} ref={ref}>
      <div className="seq-scroll">
        <svg key={run} viewBox={`0 0 ${W} ${H}`} style={{ minWidth: Math.min(W, 640) }} role="img"
          aria-label={`sequence diagram: ${seq.steps.map((s) => s.label).join(', then ')}`}>
          <defs>
            <linearGradient id="seq-g" x1="0" x2="1"><stop offset="0" stopColor="#0071e3" /><stop offset="1" stopColor="#7a5cff" /></linearGradient>
            <marker id="seq-a" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0L8 4L0 8z" fill="var(--acc)" />
            </marker>
            <marker id="seq-r" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0L8 4L0 8" fill="none" stroke="var(--mute)" strokeWidth="1.3" />
            </marker>
          </defs>

          {/* actors + lifelines */}
          {seq.actors.map((a, i) => {
            const x = GUT + i * COL + 8;
            return (
              <motion.g key={a.id} initial={{ opacity: 0, y: -8 }} animate={play || reduce ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, ease, delay: reduce ? 0 : i * 0.06 }}>
                <rect x={x} y="4" width={COL - 16} height={HEAD - 8} rx="14" fill="var(--bg)" />
                <text x={x + (COL - 16) / 2} y={a.sub ? 29 : 37} textAnchor="middle" fontFamily="var(--display)" fontWeight="600" fontSize="15" fill="var(--ink)">{a.label}</text>
                {a.sub && <text x={x + (COL - 16) / 2} y="46" textAnchor="middle" fontFamily="var(--text)" fontSize="11" fill="var(--mute)">{a.sub}</text>}
                <line x1={cx(a.id)} x2={cx(a.id)} y1={HEAD} y2={lifeEnd} stroke="var(--line)" strokeDasharray="2 5" strokeLinecap="round" />
              </motion.g>
            );
          })}

          {/* steps */}
          {seq.steps.map((s, i) => {
            const y = top + i * ROW + ROW / 2;
            const x1 = cx(s.from), x2 = cx(s.to);
            const self = s.from === s.to;
            const reply = s.kind === 'reply';
            const note = s.kind === 'note';
            const hot = hover === i;
            const d = self
              ? `M${x1} ${y - 8} h44 v16 h-44`
              : `M${x1 + (x2 > x1 ? 4 : -4)} ${y} L${x2 + (x2 > x1 ? -6 : 6)} ${y}`;
            const lx = self ? x1 + 52 : (x1 + x2) / 2;
            return (
              <g key={i} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} style={{ cursor: 'default' }}>
                <rect x="0" y={y - ROW / 2} width={W} height={ROW} fill={hot ? 'var(--pale)' : 'transparent'} opacity=".55" />
                {s.when && (
                  <motion.text x="6" y={y + 4} fontFamily="var(--text)" fontWeight="600" fontSize="11" fill="var(--mute-2)"
                    initial={{ opacity: 0 }} animate={play || reduce ? { opacity: 1 } : {}} transition={{ delay: t(i) }}>
                    {s.when}
                  </motion.text>
                )}
                {note ? (
                  <motion.g initial={{ opacity: 0, scale: 0.96 }} animate={play || reduce ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: t(i), duration: 0.4, ease }} style={{ transformOrigin: `${(x1 + x2) / 2}px ${y}px` }}>
                    <rect x={Math.min(x1, x2) - 70} y={y - 16} width={Math.abs(x2 - x1) + 140} height="32" rx="16"
                      fill="var(--pale)" />
                    <text x={(x1 + x2) / 2} y={y + 4.5} textAnchor="middle" fontFamily="var(--text)" fontSize="12.5" fontWeight="500" fill="var(--pale-ink)">{s.label}</text>
                  </motion.g>
                ) : (
                  <>
                    <motion.path d={d} fill="none" stroke={reply ? 'var(--mute)' : 'var(--acc)'} strokeWidth={hot ? 2.2 : 1.6}
                      strokeDasharray={reply ? '5 4' : undefined} markerEnd={`url(#${reply ? 'seq-r' : 'seq-a'})`}
                      initial={{ pathLength: 0, opacity: 0 }} animate={play || reduce ? { pathLength: 1, opacity: 1 } : {}}
                      transition={{ delay: t(i), duration: reduce ? 0 : 0.45, ease }} />
                    <motion.text x={lx} y={y - 8} textAnchor={self ? 'start' : 'middle'} fontFamily="var(--text)" fontSize="12.5"
                      fontWeight={hot ? 600 : 500} fill={reply ? 'var(--mute)' : 'var(--ink)'}
                      initial={{ opacity: 0, y: 4 }} animate={play || reduce ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: t(i) + 0.15, duration: 0.35 }}>
                      {s.label}
                    </motion.text>
                  </>
                )}
              </g>
            );
          })}

          {/* outcome band */}
          {seq.outcome && (
            <motion.g initial={{ opacity: 0, y: 10 }} animate={play || reduce ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: t(seq.steps.length), duration: 0.5, ease }}>
              <rect x={GUT} y={lifeEnd + 14} width={W - GUT - 8} height={OUT - 10} rx="16" fill="url(#seq-g)" />
              <text x={GUT + 20} y={lifeEnd + 14 + (OUT - 10) / 2 + 8} fontFamily="var(--display)" fontWeight="700" fontSize="24" fill="#fff">{seq.outcome.v}</text>
              <text x={GUT + 20 + seq.outcome.v.length * 14 + 14} y={lifeEnd + 14 + (OUT - 10) / 2 + 5} fontFamily="var(--text)" fontSize="13.5" fill="#fff" opacity=".92">{seq.outcome.l}</text>
              <text x="6" y={lifeEnd + 14 + (OUT - 10) / 2 + 4} fontFamily="var(--text)" fontWeight="600" fontSize="11" fill="var(--acc)">Result</text>
            </motion.g>
          )}
        </svg>
      </div>
      <figcaption>
        <span>{caption}</span>
        <span>
          {!reduce && <button className="linkbtn" onClick={() => setRun((r) => r + 1)}>↻ Replay</button>}
          {' '}· Hover a step
        </span>
      </figcaption>
    </figure>
  );
}
