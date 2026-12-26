import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import content from '../content.js';
import PipelineFigure from '../components/PipelineFigure.jsx';
import SequenceDiagram from '../components/SequenceDiagram.jsx';
import { SectionNav } from '../components/CaseParts.jsx';
import { item, Reveal, Stagger } from '../components/Motion.jsx';
import NotFound from './NotFound.jsx';

const lab = content.aiLab;

/** The AI Lab index: every pet project, with its problem, AI technology and status. */
export default function AiLab() {
  return (
    <>
      <section className="art-top">
        <div className="wrap wide">
          <Reveal className="art-h">
            <span className="eyebrow">AI Lab · {lab.projects.length} projects · {lab.lens}</span>
            <h1>{lab.title}</h1>
            <p className="lede">{lab.intro}</p>
          </Reveal>
        </div>
      </section>
      <div className="wrap wide article">
        <Stagger className="labgrid" gap={0.06}>
          {lab.projects.map((p, i) => (
            <motion.article className="labcard" key={p.slug} variants={item}>
              <div className="labcard-top"><span className="mono">L/{String(i + 1).padStart(2, '0')}</span><span className="labtag mono">{p.tag}</span></div>
              <h2>{p.name}</h2>
              <p className="labcard-head">{p.headline}</p>
              <p className="labcard-body"><b>Problem.</b> {p.problem}</p>
              <div className="chips">{p.tech.slice(0, 3).map((x) => <span className="chip" key={x}>{x.replace(/ \(.*$/, '')}</span>)}</div>
              <div className="labcard-foot">
                <span className="labstatus mono">{p.status}</span>
                <Link className="chev" to={`/ai-lab/${p.slug}`}>Read the story</Link>
              </div>
            </motion.article>
          ))}
        </Stagger>
      </div>
    </>
  );
}

/** One project: problem, resolution, AI technology, features and sub-features, workflow and a playable sequence. */
export function AiLabProject() {
  const { slug } = useParams();
  const p = lab.projects.find((x) => x.slug === slug);
  if (!p) return <NotFound />;
  const others = lab.projects.filter((x) => x.slug !== slug);
  const nav = [
    { id: 'story', label: lab.lens },
    { id: 'problem', label: 'Problem' },
    { id: 'resolution', label: 'Resolution' },
    { id: 'ai', label: 'AI technology' },
    { id: 'features', label: 'Features' },
    { id: 'workflow', label: 'Workflow' },
  ];
  return (
    <article>
      <div className="art-top">
        <div className="wrap wide">
          <Reveal className="art-h">
            <span className="eyebrow">AI Lab · {p.tag} · {p.status}</span>
            <h1>{p.name}</h1>
            <p className="lede">{p.headline}</p>
            {p.url && <p style={{ marginTop: 18 }}><a className="btn" href={p.url} target="_blank" rel="noreferrer">{p.urlLabel} ↗</a></p>}
          </Reveal>
        </div>
      </div>

      <SectionNav items={nav} />

      <div className="wrap wide article">
        <Reveal as="section" className="body labstory" id="story">
          <h2>{lab.lens}</h2>
          <div className="prose"><p className="pull">{p.story}</p></div>
        </Reveal>

        <Reveal as="section" className="body" id="problem">
          <h2>The problem</h2>
          <div className="prose"><p>{p.problem}</p></div>
        </Reveal>

        <Reveal as="section" className="body" id="resolution">
          <h2>The resolution</h2>
          <div className="prose"><p>{p.resolution}</p></div>
        </Reveal>

        <Reveal as="section" className="body" id="ai">
          <h2>AI technology used</h2>
          <div className="prose">
            <ul className="aitech">{p.tech.map((x) => <li key={x}>{x}</li>)}</ul>
            <p className="mono mute" style={{ fontSize: 12.5 }}>Stack</p>
            <div className="methods">{p.stack.map((x) => <span className="chip" key={x}>{x}</span>)}</div>
          </div>
        </Reveal>

        <Reveal as="section" className="body" id="features">
          <h2>Features and sub-features</h2>
          <div className="prose">
            <div className="feat">
              {p.features.map((g) => (
                <div key={g.name}>
                  <h3>{g.name}</h3>
                  <ul>{g.items.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div id="workflow" className="fig-block" style={{ marginTop: 20 }}>
          <PipelineFigure steps={p.flow} caption="Fig. 1 · How it works, in order" />
          <SequenceDiagram seq={p.sequence} caption="Fig. 2 · Who does what, in order" />
        </div>

        <nav className="keep" aria-label="More">
          <h4>More from the AI Lab</h4>
          {others.map((o) => <Link className="btn line" key={o.slug} to={`/ai-lab/${o.slug}`}>{o.name}</Link>)}
          <Link className="btn line" to="/ai-lab">All AI Lab projects</Link>
        </nav>
      </div>
    </article>
  );
}
