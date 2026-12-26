import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import content from '../content.js';
import { Flow, Kpis } from '../components/Figures.jsx';
import { AnimatedNumber, item, Reveal, Stagger } from '../components/Motion.jsx';
import { SectionNav } from '../components/CaseParts.jsx';

const c = content;
const MLink = motion.create(Link);

function SectionHead({ title, kicker, intro }) {
  return (
    <>
      <Reveal className="sec-h">
        <h2>{title}</h2>
        {kicker && <span className="mono">{kicker}</span>}
      </Reveal>
      {intro && <Reveal as="p" className="sec-intro" delay={0.08}>{intro}</Reveal>}
    </>
  );
}

const HOME_NAV = [
  { id: 'recruiter', label: 'Skim' },
  { id: 'titles', label: 'Titles' },
  { id: 'skills-glance', label: 'Skills' },
  { id: 'work', label: 'Work' },
  { id: 'ai-phases', label: 'AI' },
  { id: 'ai-lab', label: 'AI Lab' },
  { id: 'background', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];
function HomeNav() { return <SectionNav items={HOME_NAV} />; }

function Hero() {
  const { person, hero } = c;
  return (
    <section className="hero" id="top">
      <div className="wrap wide">
        <Reveal className="hero-card">
          <div className="hero-bar mono">
            <span>{person.name.toLowerCase()}</span>
            <span>{person.role.toLowerCase()} · {person.location.toLowerCase()}</span>
          </div>
          <div className="hero-main">
            <div className="hero-copy">
              {person.titles && <div className="hero-tags">{person.titles.slice(0, 2).map((x) => <span key={x}>{x}</span>)}</div>}
              <h1 dangerouslySetInnerHTML={{ __html: hero.headline }} />
              <p className="sub">{hero.sub}</p>
            </div>
            {person.photo && (
              <figure className="hero-photo">
                <img src={person.photo} alt={`${person.name}, ${person.role}`} width="400" height="400" />
                <figcaption className="mono">fig. 1 · {person.name.toLowerCase()}</figcaption>
              </figure>
            )}
          </div>
          <div className="hero-stats">
            {hero.stats.map((s) => (
              <div key={s.label}>
                <b><AnimatedNumber value={s.value} /></b>
                <span>{s.label}</span>
                {s.link && <Link className="hero-more mono" to={`/work/${s.link}`}>see how →</Link>}
              </div>
            ))}
          </div>
          <div className="btns">
            <a className="btn solid" href="#work">See the work ↓</a>
            <a className="btn ghost" href="#contact">Let’s talk</a>
            {person.resumeUrl && <a className="btn ghost" href={person.resumeUrl} target="_blank" rel="noreferrer">Résumé (PDF) ↗</a>}
            <Link className="btn ghost" to="/skills">Skills</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Snapshot() {
  return (
    <section className="wrap wide" style={{ paddingTop: 'clamp(56px,7vw,90px)' }} aria-label="At a glance">
      <Stagger className="snap">
        {c.snapshot.map((s) => (
          <motion.div key={s.h} variants={item}><h4>{s.h}</h4><p>{s.p}</p></motion.div>
        ))}
      </Stagger>
    </section>
  );
}

function Roadmap() {
  const r = c.roadmap;
  return (
    <section className="sec" id="approach">
      <div className="wrap wide">
        <SectionHead title={r.title} kicker={r.kicker} intro={r.intro} />
        <Stagger className="road" gap={0.08}>
          {r.items.map((it, i) => (
            <motion.div className="road-item" key={it.title} variants={item}>
              <div>
                <div className="road-n">{String(i + 1).padStart(2, '0')}</div>
                <h3>{it.title}</h3>
                <p className="gap"><b>The gap</b>{it.gap}</p>
                {it.why && <p className="gap why"><b>Why it matters</b>{it.why}</p>}
              </div>
              <ul>{it.did.map((d) => <li key={d}>{d}</li>)}</ul>
              <div className="road-m">
                {it.metrics.map((m) => <div key={m.l}><b><AnimatedNumber value={m.v} /></b><span>{m.l}</span></div>)}
                {it.link && <Link className="chev" to={`/work/${it.link}`}>Read the case study</Link>}
              </div>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="sec" id="work">
      <div className="wrap wide">
        <SectionHead title={c.workTitle} kicker={`${c.work.length} case studies · ${c.workKicker}`} intro={c.workIntro} />
        <div className="work">
          {c.work.map((w) => (
            <Reveal as="article" className="wcard" key={w.slug}>
              <div className="wfig">
                <Flow steps={w.flow} />
                <p className="figlabel">fig. {Number(w.code.split('/')[1])} · how it ran</p>
              </div>
              <div className="wbody">
                <span className="eyebrow">{w.code} · {w.tags.join(' · ')}</span>
                <h3>{w.title}</h3>
                <p>{w.card}</p>
                <Kpis items={w.kpis.slice(0, 4)} />
                <Link className="more" to={`/work/${w.slug}`}>Read the case study</Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Recruiter() {
  const r = c.recruiter;
  if (!r) return null;
  return (
    <section className="sec recruiter" id={r.id}>
      <div className="wrap wide">
        <SectionHead title={r.title} kicker={r.kicker} />
        <div className="rec">
          <Reveal as="ul" className="rec-list">
            {r.bullets.map((x) => {
              const [verb, ...rest] = x.split(' ');
              return <li key={x}><b>{verb}</b> {rest.join(' ')}</li>;
            })}
          </Reveal>
          <Reveal as="dl" className="rec-facts" delay={0.1}>
            {r.facts.map((f) => <div key={f.k}><dt className="mono">{f.k}</dt><dd>{f.v}</dd></div>)}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function AtsSkills() {
  const a = c.atsSkills;
  if (!a) return null;
  return (
    <section className="sec" id={a.id}>
      <div className="wrap wide">
        <SectionHead title={a.title} kicker={a.kicker} intro={a.intro} />
        <div className="ats">
          {a.groups.map((g) => (
            <Reveal className="ats-g" key={g.name}>
              <h3 className="mono">{g.name}</h3>
              <ul>{g.items.map((x) => <li key={x}>{x}</li>)}</ul>
            </Reveal>
          ))}
        </div>
        <p style={{ textAlign: 'center', marginTop: 24 }}><Link className="chev" to="/skills">See ratings and evidence for each skill</Link></p>
      </div>
    </section>
  );
}

function Titles() {
  const t = c.titlesProof;
  if (!t) return null;
  return (
    <section className="sec" id={t.id}>
      <div className="wrap wide">
        <SectionHead title={t.title} kicker={t.kicker} intro={t.intro} />
        <Stagger className="titles" gap={0.1}>
          {t.cards.map((x) => (
            <motion.div className="titles-card" key={x.title} variants={item}>
              <span className="mono">title</span>
              <h3>{x.title}</h3>
              <p className="titles-lead">{x.lead}</p>
              <ul>{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function AiPhases() {
  const a = c.aiPhases;
  if (!a) return null;
  return (
    <section className="sec" id={a.id}>
      <div className="wrap wide">
        <SectionHead title={a.title} kicker={a.kicker} intro={a.intro} />
        <Stagger className="aiph" gap={0.07}>
          {a.phases.map((p) => (
            <motion.div className="aiph-item" key={p.n} variants={item}>
              <div className="aiph-top"><span className="mono">{p.n}</span><span className="aiph-phase mono">{p.phase}</span></div>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
              <div className="chips">{p.tools.map((x) => <span className="chip" key={x}>{x}</span>)}</div>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function AiLabTeaser() {
  const a = c.aiLab;
  if (!a) return null;
  return (
    <section className="sec" id={a.id}>
      <div className="wrap wide">
        <SectionHead title={a.title} kicker={a.kicker} intro={a.intro} />
        <Stagger className="labgrid mini" gap={0.05}>
          {a.projects.map((p, i) => (
            <motion.div key={p.slug} variants={item}>
              <Link className="labmini" to={`/ai-lab/${p.slug}`}>
                <span className="mono">L/{String(i + 1).padStart(2, '0')} · {p.tag}</span>
                <b>{p.name}</b>
                <span>{p.headline}</span>
                <em className="mono">{p.status}</em>
              </Link>
            </motion.div>
          ))}
        </Stagger>
        <p style={{ textAlign: 'center', marginTop: 28 }}><Link className="btn" to="/ai-lab">Open the AI Lab</Link></p>
      </div>
    </section>
  );
}

function Wont() {
  const w = c.wont;
  if (!w) return null;
  return (
    <section className="sec" id={w.id}>
      <div className="wrap wide">
        <SectionHead title={w.title} kicker={w.kicker} intro={w.intro} />
        <Stagger className="wont" gap={0.07}>
          {w.items.map((x) => (
            <motion.div className="wont-item" key={x.n} variants={item}>
              <span className="mono">{x.n}</span>
              <h3>{x.title}</h3>
              <p>{x.body}</p>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function First90() {
  const f = c.first90;
  if (!f) return null;
  return (
    <section className="sec" id={f.id}>
      <div className="wrap wide">
        <SectionHead title={f.title} kicker={f.kicker} intro={f.intro} />
        <Stagger className="f90" gap={0.1}>
          {f.phases.map((p, i) => (
            <motion.div className="f90-item" key={p.days} variants={item}>
              <span className="mono">{p.days}</span>
              <h3>{p.name}</h3>
              <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="f90-out"><b>You get</b>{p.out}</p>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Highlights() {
  const h = c.highlights;
  if (!h) return null;
  return (
    <section className="sec" id={h.id || 'highlights'}>
      <div className="wrap wide">
        <SectionHead title={h.title} kicker={h.kicker} intro={h.intro} />
        <Stagger className="hl">
          {h.items.map((it) => (
            <motion.div className="hl-tile" key={it.title} variants={item}>
              <b><AnimatedNumber value={it.v} /></b>
              <h3>{it.title}</h3>
              <p>{it.body}</p>
              {it.where && <span className="hl-where">{it.where}</span>}
              {it.link && <Link className="chev" to={`/work/${it.link}`}>Read the case study</Link>}
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Builds() {
  const b = c.builds;
  if (!b) return null;
  return (
    <section className="sec" id="builds">
      <div className="wrap wide">
        <SectionHead title={b.title} kicker={b.kicker} intro={b.intro} />
        <Stagger className="builds">
          {b.items.map((it) => (
            <motion.div className="build" key={it.name} variants={item}>
              <span className="tag">{it.tag}</span>
              <h3>{it.name}</h3>
              <p>{it.body}</p>
              <div className="chips">{it.stack.map((x) => <span className="chip" key={x}>{x}</span>)}</div>
              {it.url && <a className="chev" href={it.url} target="_blank" rel="noreferrer">{it.urlLabel || 'Visit'}</a>}
            </motion.div>
          ))}
        </Stagger>
        {b.github && <p style={{ textAlign: 'center', marginTop: 32 }}><a className="chev" href={b.github} target="_blank" rel="noreferrer">See the code on GitHub</a></p>}
      </div>
    </section>
  );
}

function Principles() {
  const p = c.principles;
  return (
    <section className="sec" id="principles">
      <div className="wrap wide">
        <SectionHead title={p.title} kicker={p.kicker} intro={p.intro} />
        <Stagger className="princ">
          {p.items.map((it) => (
            <motion.div key={it.title} variants={item}>
              <span className="eyebrow">{it.tag}</span>
              <h3>{it.title}</h3>
              <p>{it.body}</p>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Playbooks() {
  return (
    <section className="sec" id="playbooks">
      <div className="wrap wide">
        <SectionHead title={c.playbookTitle} kicker={`${c.playbooks.length} playbooks`} intro={c.playbookIntro} />
        <Stagger className="cards">
          {c.playbooks.map((p) => (
            <MLink className="card" to={`/playbook/${p.slug}`} key={p.slug} variants={item} whileHover={{ y: -4 }}>
              <span className="tag">{p.tag}</span>
              <h3>{p.title}</h3>
              <p>{p.hook}</p>
              <span className="more">Read the playbook</span>
            </MLink>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Quotes() {
  if (!c.quotes?.length) return null;
  return (
    <section className="sec" id="quotes">
      <div className="wrap wide">
        <SectionHead title="What people say." />
        <Stagger className="quotes">
          {c.quotes.map((q) => (
            <motion.blockquote className="quote" key={q.who} variants={item}>
              <p>“{q.text}”</p>
              <span><b>{q.who}</b> · {q.title}</span>
            </motion.blockquote>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Stack() {
  const total = c.stack.reduce((n, g) => n + g.items.length, 0);
  return (
    <section className="sec" id="toolkit">
      <div className="wrap wide">
        <SectionHead title="The toolkit." kicker={`${total} tools and frameworks · ${c.stack.length} disciplines`} />
        <p style={{ textAlign: 'center', marginTop: 8 }}><Link className="chev" to="/skills">See every skill rated, with evidence</Link></p>
        <Stagger className="stack" style={{ marginTop: 48 }}>
          {c.stack.map((g) => (
            <motion.div key={g.group} variants={item}>
              <h3><span>{g.group}</span><span>{g.items.length}</span></h3>
              <div className="chips">{g.items.map((i) => <span className="chip" key={i}>{i}</span>)}</div>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Background() {
  return (
    <section className="sec" id="background">
      <div className="wrap">
        <SectionHead title="Background." kicker={c.backgroundKicker} intro={c.backgroundIntro} />
        <Stagger className="tl">
          {c.timeline.map((t) => (
            <motion.div className="tl-row" key={t.org + t.when} variants={item}>
              <div className="mono">{t.when}</div>
              <div><h3>{t.org}</h3><div className="r">{t.role}</div><p>{t.body}</p></div>
            </motion.div>
          ))}
        </Stagger>
        <div className="certs">{c.certs.map((x) => <span className="tag" key={x}>{x}</span>)}</div>
        {c.education && <p className="edu mono">Education: {c.education.join(' · ')}</p>}
        <p style={{ textAlign: 'center', marginTop: 24 }}><Link className="chev" to="/skills">See skills and ratings</Link></p>
      </div>
    </section>
  );
}

function Faq() {
  const faq = c.seo.faq || [];
  if (!faq.length) return null;
  return (
    <section className="sec" id="faq">
      <div className="wrap">
        <SectionHead title="Questions, answered." kicker="Quick answers" />
        <div className="faq">
          {faq.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Cta() {
  const { person, cta } = c;
  return (
    <section className="cta" id="contact">
      <div className="wrap">
        <Reveal as="h2">{cta.title}</Reveal>
        <Reveal as="p" delay={0.1}>{cta.body}</Reveal>
        <div className="btns">
          {person.email && <a className="btn" href={`mailto:${person.email}`}>Email me</a>}
          {person.phone && <a className="btn line" href={`tel:${person.phone.replace(/\s/g, '')}`}>Call {person.phone}</a>}
          {person.phone && <a className="btn line" href={`https://wa.me/${person.phone.replace(/\D/g, '')}`} target="_blank" rel="noreferrer">WhatsApp</a>}
          {person.linkedin && <a className="btn line" href={person.linkedin}>LinkedIn</a>}
          {person.github && <a className="btn line" href={person.github}>GitHub</a>}
          {person.githubOrg && <a className="btn line" href={person.githubOrg}>ResolveWork AI</a>}
          {person.resumeUrl && <a className="btn line" href={person.resumeUrl}>Résumé (PDF)</a>}
        </div>
        <p className="cta-urls">
          {person.github && <a href={person.github}>{person.github.replace('https://', '')}</a>}
          {person.githubOrg && <a href={person.githubOrg}>{person.githubOrg.replace('https://', '')}</a>}
        </p>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <HomeNav />
      <Recruiter />
      <Titles />
      <AtsSkills />
      <Roadmap />
      <Work />
      <AiPhases />
      <AiLabTeaser />
      <Wont />
      <First90 />
      <Highlights />
      <Principles />
      <Builds />
      <Playbooks />
      <Quotes />
      <Stack />
      <Background />
      <Faq />
      <Cta />
    </>
  );
}
