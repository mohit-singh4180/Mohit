import { Link, useParams } from 'react-router-dom';
import content from '../content.js';
import { Compare, Kpis } from '../components/Figures.jsx';
import PipelineFigure from '../components/PipelineFigure.jsx';
import SequenceDiagram from '../components/SequenceDiagram.jsx';
import { ActorMap, DecisionFlow, DecisionTable, Emph, ResultLine, SectionNav, StepDiagram } from '../components/CaseParts.jsx';
import stepDiagrams from '../stepDiagrams.js';
import { Reveal } from '../components/Motion.jsx';
import NotFound from './NotFound.jsx';
import caseFaq from '../caseFaq.js';

function Body({ id, title, children }) {
  return (
    <Reveal as="section" className="body" id={id}>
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
  const faq = caseFaq(w);
  const navItems = [
    { id: 'figs', label: 'Figures' },
    { id: 'problem', label: 'Problem' },
    w.decisionTable && { id: 'decision', label: 'Decision' },
    { id: 'ran', label: 'How it ran' },
    w.sequence && { id: 'workflow', label: 'Workflow' },
    { id: 'results', label: 'Results' },
    faq.length > 0 && { id: 'faq', label: 'Quick answers' },
  ].filter(Boolean);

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

      <SectionNav items={navItems} />

      <div className="wrap wide article">
        <div id="figs" className="fig-block">
          <PipelineFigure steps={w.flow} caption="Fig. 1 · The delivery path, in the order it ran" />
          {hasCompare && (
            <Reveal className="cmps cmps-row">
              {w.compare.map((cm) => <Compare key={cm.title} {...cm} />)}
            </Reveal>
          )}
        </div>

        <Body id="problem" title="The problem">
          {w.sequence && <ActorMap actors={w.sequence.actors} hops={w.sequence.steps.filter((s) => s.kind !== 'note').length} />}
          {w.problem.map((p) => <p key={p}><Emph text={p} /></p>)}
          {w.pull && <p className="pull">{w.pull}</p>}
        </Body>

        {w.decisionTable && (
          <Body id="decision" title="The decision">
            <DecisionFlow d={w.decisionTable} />
            <DecisionTable d={w.decisionTable} />
          </Body>
        )}

        <Body id="ran" title="How I ran it">
          <div className="steps">
            {w.approach.map((a, i) => (
              <div key={a.title}>
                <div>
                  <h3>{a.title}</h3>
                  <p><Emph text={a.body} /></p>
                  {stepDiagrams[w.slug]?.[i] && <StepDiagram d={stepDiagrams[w.slug][i]} title={a.title} />}
                </div>
              </div>
            ))}
          </div>
        </Body>

        {w.sequence && (
          <div id="workflow" className="seq-wrap">
            <SequenceDiagram seq={w.sequence} caption={`Fig. ${hasCompare ? 3 : 2} · Who did what, in order, and what it produced`} />
          </div>
        )}

        <Body id="methods" title="Methods and tools">
          <div className="methods">{w.methods.map((m) => <span className="chip" key={m}>{m}</span>)}</div>
        </Body>

        <Body id="results" title="Results">
          <ul className="results">{w.results.map((r) => <li key={r}><ResultLine text={r} /></li>)}</ul>
          {w.source && <p className="source">{w.source}</p>}
        </Body>

        {faq.length > 0 && (
          <Body id="faq" title="Quick answers">
            <div className="qa">
              {faq.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p><Emph text={f.a} /></p>
                </details>
              ))}
            </div>
          </Body>
        )}

        {w.next && <Body id="next" title="What I’d do next"><p><Emph text={w.next} /></p></Body>}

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
