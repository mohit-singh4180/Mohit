// Interactive sequence diagram. Layout is computed from the data; nothing is positioned by hand.
// seq = { actors:[{id,label,sub}], steps:[{from,to,label,when,kind:'call'|'reply'|'note'}], outcome:{v,l} }
// It plays itself once when scrolled into view, and can be paused, stepped forwards and back, or jumped
// to any step by clicking it. A live readout under the diagram says what the current step does.
import { useEffect, useRef, useState } from 'react';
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
  const n = seq.steps.length;
  const [active, setActive] = useState(reduce ? n : 0);   // how many steps are drawn
  const [playing, setPlaying] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    if (inView && !started.current && !reduce) { started.current = true; setPlaying(true); }
  }, [inView, reduce]);

  useEffect(() => {
    if (!playing) return undefined;
    if (active >= n) { setPlaying(false); return undefined; }
    const id = setTimeout(() => setActive((a) => a + 1), active === 0 ? 350 : 1050);
    return () => clearTimeout(id);
  }, [playing, active, n]);

  const idx = Object.fromEntries(seq.actors.map((a, i) => [a.id, i]));
  const label = Object.fromEntries(seq.actors.map((a) => [a.id, a.label]));
  const cx = (id) => GUT + idx[id] * COL + COL / 2;
  const W = GUT + seq.actors.length * COL;
  const top = HEAD + 26;
  const H = top + n * ROW + (seq.outcome ? OUT + 18 : 10);
  const lifeEnd = top + n * ROW;
  const cur = active - 1;
  const curStep = cur >= 0 ? seq.steps[cur] : null;

  const restart = () => { setActive(0); setPlaying(true); };
  const prev = () => { setPlaying(false); setActive((a) => Math.max(0, a - 1)); };
  const next = () => { setPlaying(false); setActive((a) => Math.min(n, a + 1)); };
  const toggle = () => { if (active >= n) restart(); else setPlaying((p) => !p); };
  const jump = (i) => { setPlaying(false); setActive(i + 1); };

  return (
    <figure className="fig seq" style={{ margin: 0 }} ref={ref}>
      <div className="seq-scroll">
        <svg viewBox={`0 0 ${W} ${H}`} style={{ minWidth: Math.min(W, 640), '--seq-w': `${W}px` }} role="img"
          aria-label={`sequence diagram: ${seq.steps.map((s) => s.label).join(', then ')}`}>
          <defs>
            <linearGradient id="seq-g" x1="0" x2="1"><stop offset="0" stopColor="#1238e0" /><stop offset="1" stopColor="#5b82ff" /></linearGradient>
            <marker id="seq-a" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0L8 4L0 8z" fill="var(--acc)" />
            </marker>
            <marker id="seq-r" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0L8 4L0 8" fill="none" stroke="var(--mute)" strokeWidth="1.3" />
            </marker>
          </defs>

          {/* actors + lifelines; the two actors in the current step are outlined */}
          {seq.actors.map((a, i) => {
            const x = GUT + i * COL + 8;
            const involved = curStep && (curStep.from === a.id || curStep.to === a.id);
            return (
              <g key={a.id}>
                <rect x={x} y="4" width={COL - 16} height={HEAD - 8} rx="14" fill="var(--bg)"
                  stroke={involved ? 'var(--acc)' : 'transparent'} strokeWidth="1.6" style={{ transition: 'stroke .25s' }} />
                <text x={x + (COL - 16) / 2} y={a.sub ? 29 : 37} textAnchor="middle" fontFamily="var(--display)" fontWeight="600" fontSize="15" fill="var(--ink)">{a.label}</text>
                {a.sub && <text x={x + (COL - 16) / 2} y="46" textAnchor="middle" fontFamily="var(--text)" fontSize="11" fill="var(--mute)">{a.sub}</text>}
                <line x1={cx(a.id)} x2={cx(a.id)} y1={HEAD} y2={lifeEnd} stroke="var(--line)" strokeDasharray="2 5" strokeLinecap="round" />
              </g>
            );
          })}

          {/* steps */}
          {seq.steps.map((s, i) => {
            const y = top + i * ROW + ROW / 2;
            const x1 = cx(s.from), x2 = cx(s.to);
            const self = s.from === s.to;
            const reply = s.kind === 'reply';
            const note = s.kind === 'note';
            const shown = i < active;
            const hot = i === cur;
            const d = self
              ? `M${x1} ${y - 8} h44 v16 h-44`
              : `M${x1 + (x2 > x1 ? 4 : -4)} ${y} L${x2 + (x2 > x1 ? -6 : 6)} ${y}`;
            const lx = self ? x1 + 52 : (x1 + x2) / 2;
            return (
              <g key={i} onClick={() => jump(i)} style={{ cursor: 'pointer' }}>
                <rect x="0" y={y - ROW / 2} width={W} height={ROW} fill={hot ? 'var(--pale)' : 'transparent'} opacity=".7" />
                {s.when && (
                  <text x="6" y={y + 4} fontFamily="var(--mono)" fontWeight="500" fontSize="10.5" fill={shown ? 'var(--mute)' : 'var(--line)'}>{s.when}</text>
                )}
                {note ? (
                  <motion.g animate={shown ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }} transition={{ duration: 0.35, ease }}
                    style={{ transformOrigin: `${(x1 + x2) / 2}px ${y}px` }}>
                    <rect x={Math.min(x1, x2) - 70} y={y - 16} width={Math.abs(x2 - x1) + 140} height="32" rx="16" fill="var(--pale)" />
                    <text x={(x1 + x2) / 2} y={y + 4.5} textAnchor="middle" fontFamily="var(--text)" fontSize="12.5" fontWeight="500" fill="var(--pale-ink)">{s.label}</text>
                  </motion.g>
                ) : (
                  <>
                    <motion.path d={d} fill="none" stroke={reply ? 'var(--mute)' : 'var(--acc)'} strokeWidth={hot ? 2.4 : 1.6}
                      strokeDasharray={reply ? '5 4' : undefined} markerEnd={`url(#${reply ? 'seq-r' : 'seq-a'})`}
                      animate={shown ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }} transition={{ duration: reduce ? 0 : 0.45, ease }} />
                    <motion.text x={lx} y={y - 8} textAnchor={self ? 'start' : 'middle'} fontFamily="var(--text)" fontSize="12.5"
                      fontWeight={hot ? 600 : 500} fill={reply ? 'var(--mute)' : 'var(--ink)'}
                      animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 4 }} transition={{ duration: 0.35, delay: shown ? 0.12 : 0 }}>
                      {s.label}
                    </motion.text>
                    {/* a dot travels along the arrow for the step that just ran */}
                    {hot && !self && !reduce && (
                      <motion.circle key={`dot-${active}`} r="4.5" cy={y} fill={reply ? 'var(--mute)' : 'var(--acc)'}
                        initial={{ cx: x1, opacity: 1 }} animate={{ cx: x2, opacity: [1, 1, 0] }} transition={{ duration: 0.6, ease }} />
                    )}
                  </>
                )}
              </g>
            );
          })}

          {/* outcome band */}
          {seq.outcome && (
            <motion.g animate={active >= n ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }} transition={{ duration: 0.5, ease }}>
              <rect x={GUT} y={lifeEnd + 14} width={W - GUT - 8} height={OUT - 10} rx="16" fill="url(#seq-g)" />
              <text x={GUT + 20} y={lifeEnd + 14 + (OUT - 10) / 2 + 8} fontFamily="var(--display)" fontWeight="700" fontSize="24" fill="#fff">{seq.outcome.v}</text>
              <text x={GUT + 20 + seq.outcome.v.length * 14 + 14} y={lifeEnd + 14 + (OUT - 10) / 2 + 5} fontFamily="var(--text)" fontSize="13.5" fill="#fff" opacity=".92">{seq.outcome.l}</text>
              <text x="6" y={lifeEnd + 14 + (OUT - 10) / 2 + 4} fontFamily="var(--mono)" fontWeight="500" fontSize="10.5" fill="var(--acc)">result</text>
            </motion.g>
          )}
        </svg>
      </div>

      <div className="seq-ctl">
        <div className="seq-btns" role="group" aria-label="Sequence controls">
          <button type="button" onClick={restart} aria-label="Restart from the first step">⏮</button>
          <button type="button" onClick={prev} disabled={active === 0} aria-label="Previous step">◀</button>
          <button type="button" className="play" onClick={toggle} aria-label={playing ? 'Pause' : active >= n ? 'Replay' : 'Play'}>{playing ? '❚❚' : active >= n ? '↻' : '▶'}</button>
          <button type="button" onClick={next} disabled={active >= n} aria-label="Next step">▶▏</button>
        </div>
        <p className="seq-now" aria-live="polite">
          {curStep ? (
            <>
              <span className="mono">step {active} / {n}</span>
              {curStep.when && <b>{curStep.when}</b>}
              {curStep.kind === 'note' ? curStep.label : <>{label[curStep.from]}{curStep.from === curStep.to ? '' : ` → ${label[curStep.to]}`}: {curStep.label}</>}
            </>
          ) : (
            <span className="mono">press play, or step through it</span>
          )}
        </p>
      </div>

      <figcaption>
        <span>{caption}</span>
        <span><span className="hide-sm-i">Click any step to jump to it</span><span className="show-sm-i">Swipe sideways for every actor · tap a step to jump</span></span>
      </figcaption>
    </figure>
  );
}
