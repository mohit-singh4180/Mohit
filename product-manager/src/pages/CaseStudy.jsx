import { Link, useParams } from 'react-router-dom';
import content from '../content.js';
import { Compare, Flow, Kpis } from '../components/Figures.jsx';
import SequenceDiagram from '../components/SequenceDiagram.jsx';
import { Reveal } from '../components/Motion.jsx';
import NotFound from './NotFound.jsx';

function Body({ title, children }) {
  return (
    <Reveal as="section" className="body">
      <h2>{title}</h2>
      <div className="prose">{children}</div>
    </Reveal>
  );
}

export default function CaseStudy() {
  const { slug } = useParams();
  const w = content.work.find((x) => x.slug === slug);
  if (!w) return <NotFound />;
  const others = content.work.filter((x) => x.slug !== slug);
  const pb = content.playbooks.find((p) => p.slug === w.playbook);
  const hasCompare = w.compare?.length > 0;

  return (
    <article>
      <div className="art-top">
        <div className="wrap wide">
          <Reveal className="art-h">
            <span className="eyebrow">{w.code} · Case study · {w.tags.join(' · ')}</span>
            <h1>{w.title}</h1>
            <p className="lede">{w.lede}</p>
          </Reveal>

          <p className="short-h">The short version</p>
          <Reveal className="short" delay={0.1}>
            <div><h4>Before</h4><p>{w.short.before}</p></div>
            <div><h4>What I did</h4><p>{w.short.did}</p></div>
            <div><h4>Why it matters</h4><p>{w.short.why}</p></div>
          </Reveal>

          <Kpis items={w.kpis} className="kband" />
        </div>
      </div>

      <div className="wrap wide article">
        <div className={`figs${hasCompare ? '' : ' one'}`}>
          <Reveal as="figure" className="fig">
            <Flow steps={w.flow} />
            <figcaption><span>Fig. 1 · The delivery path, in the order it ran</span><span>Schematic</span></figcaption>
          </Reveal>
          {hasCompare && (
            <Reveal as="figure" className="fig" delay={0.1}>
              <div className="cmps">{w.compare.map((cm) => <Compare key={cm.title} {...cm} />)}</div>
              <figcaption><span>Fig. 2 · Before and after</span><span>Drawn to scale</span></figcaption>
            </Reveal>
          )}
        </div>

        {w.sequence && (
          <div className="seq-wrap">
            <SequenceDiagram seq={w.sequence} caption={`Fig. ${hasCompare ? 3 : 2} · Who did what, in order, and what it produced`} />
          </div>
        )}

        <Body title="The problem">
          {w.problem.map((p) => <p key={p}>{p}</p>)}
          {w.pull && <p className="pull">{w.pull}</p>}
        </Body>

        <Body title="How I ran it">
          <div className="steps">
            {w.approach.map((a) => (
              <div key={a.title}><div><h3>{a.title}</h3><p>{a.body}</p></div></div>
            ))}
          </div>
        </Body>

        <Body title="Methods and tools">
          <div className="methods">{w.methods.map((m) => <span className="chip" key={m}>{m}</span>)}</div>
          {w.decision && (
            <>
              <h3 style={{ fontSize: 22, marginTop: 14 }}>The hard call</h3>
              <p>{w.decision}</p>
            </>
          )}
        </Body>

        <Body title="Results">
          <ul>{w.results.map((r) => <li key={r}>{r}</li>)}</ul>
          {w.source && <p className="source">{w.source}</p>}
        </Body>

        {w.next && <Body title="What I’d do next"><p>{w.next}</p></Body>}

        <nav className="keep" aria-label="More">
          <h4>Keep reading</h4>
          {pb && <Link className="btn line" to={`/playbook/${pb.slug}`}>Playbook: {pb.title}</Link>}
          {others.map((o) => <Link className="btn line" key={o.slug} to={`/work/${o.slug}`}>{o.title}</Link>)}
          <Link className="btn line" to="/#work">All work</Link>
        </nav>
      </div>
    </article>
  );
}
