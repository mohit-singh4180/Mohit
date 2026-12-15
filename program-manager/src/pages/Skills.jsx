import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useInView } from 'motion/react';
import content from '../content.js';
import { ease, item, Reveal, Stagger, AnimatedNumber } from '../components/Motion.jsx';

const S = content.skills;
const MAX = S.scale.length;

/** Five-segment rating meter. Segments fill in sequence when the row scrolls into view. */
function Meter({ level }) {
  // visibility is observed on the whole meter: a zero-width segment can't be observed reliably on its own
  const ref = useRef(null);
  const seen = useInView(ref, { once: true });
  return (
    <span ref={ref} className="meter" role="img" aria-label={`${level} out of ${MAX}: ${S.scale[MAX - level]?.label}`}>
      {Array.from({ length: MAX }, (_, i) => (
        <span className="meter-seg" key={i}>
          {i < level && (
            <motion.i initial={{ scaleX: 0 }} animate={{ scaleX: seen ? 1 : 0 }}
              transition={{ duration: 0.35, ease, delay: 0.08 * i }} />
          )}
        </span>
      ))}
    </span>
  );
}

function SkillRow({ s }) {
  const [open, setOpen] = useState(false);
  const work = s.link && content.work.find((w) => w.slug === s.link);
  return (
    <motion.div layout="position" className={`skill${open ? ' open' : ''}`}>
      <button type="button" className="skill-h" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="skill-name">{s.name}</span>
        <span className="skill-years">{s.years}</span>
        <Meter level={s.level} />
        <span className="skill-level">{S.scale[MAX - s.level]?.label}</span>
        <span className="skill-chev" aria-hidden="true">{open ? '−' : '+'}</span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div className="skill-body" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease }}>
            <p>{s.evidence}</p>
            {work && <Link className="chev" to={`/work/${work.slug}`}>See it in: {work.title}</Link>}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Skills() {
  const [tab, setTab] = useState('All');
  const groups = tab === 'All' ? S.groups : S.groups.filter((g) => g.name === tab);
  const all = useMemo(() => S.groups.flatMap((g) => g.items), []);
  const expert = all.filter((s) => s.level === MAX).length;
  const avg = all.reduce((n, s) => n + s.level, 0) / all.length;

  return (
    <article>
      <div className="art-top">
        <div className="wrap wide">
          <Reveal className="art-h">
            <span className="eyebrow">Skills · {content.person.role}</span>
            <h1>{S.title}</h1>
            <p className="lede">{S.intro}</p>
          </Reveal>
          <Stagger className="kband" gap={0.08}>
            <motion.div variants={item}><b><AnimatedNumber value={all.length} /></b><span>skills rated</span></motion.div>
            <motion.div variants={item}><b><AnimatedNumber value={expert} /></b><span>at expert level</span></motion.div>
            <motion.div variants={item}><b><AnimatedNumber value={avg} format={(n) => n.toFixed(1)} /></b><span>average rating out of {MAX}</span></motion.div>
            <motion.div variants={item}><b>{S.years}</b><span>years in technology</span></motion.div>
          </Stagger>
          <div className="legend">
            {S.scale.map((x, i) => (
              <span key={x.label}><Meter level={MAX - i} /> <b>{x.label}</b> {x.desc}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap wide article">
        <div className="seg" role="tablist" aria-label="Skill groups">
          {[{ name: 'All', short: 'All' }, ...S.groups].map((g) => (
            <button key={g.name} role="tab" aria-selected={tab === g.name} className={tab === g.name ? 'on' : ''} onClick={() => setTab(g.name)}>
              {tab === g.name && <motion.span layoutId="seg-pill" className="seg-pill" transition={{ type: 'spring', stiffness: 500, damping: 38 }} />}
              <span className="seg-t">{g.short || g.name}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="popLayout">
          {groups.map((g) => {
            const gAvg = g.items.reduce((n, s) => n + s.level, 0) / g.items.length;
            return (
              <motion.section key={g.name} className={`skill-group${g.highlight ? ' hi' : ''}`} layout
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35, ease }}>
                <div className="skill-group-h">
                  <div>
                    {g.highlight && <span className="tag">{g.highlight}</span>}
                    <h2>{g.name}</h2>
                    <p>{g.summary}</p>
                  </div>
                  <div className="skill-avg"><b>{gAvg.toFixed(1)}</b><span>group average</span></div>
                </div>
                <div className="skill-list">
                  {[...g.items].sort((a, b) => b.level - a.level).map((s) => <SkillRow s={s} key={s.name} />)}
                </div>
              </motion.section>
            );
          })}
        </AnimatePresence>

        <p className="note" style={{ marginTop: 24 }}>{S.note}</p>

        <nav className="keep" aria-label="More">
          <h4>Keep reading</h4>
          <Link className="btn line" to="/#work">See the work</Link>
          <Link className="btn line" to="/#background">Background and certifications</Link>
          {content.person.resumeUrl && <a className="btn line" href={content.person.resumeUrl}>Download résumé</a>}
        </nav>
      </div>
    </article>
  );
}
