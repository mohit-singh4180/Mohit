import { Link, useParams } from 'react-router-dom';
import content from '../content.js';
import NotFound from './NotFound.jsx';
import { Reveal } from '../components/Motion.jsx';

// Playbook sections are typed blocks, so content.js can describe any method without new components.
function Block({ b }) {
  switch (b.type) {
    case 'text':
      return b.body.map((p) => <p key={p}>{p}</p>);
    case 'code':
      return <pre className="code">{b.body}</pre>;
    case 'list':
      return <ul>{b.items.map((x) => <li key={x}>{x}</li>)}</ul>;
    case 'steps':
      return (
        <div className="steps">
          {b.items.map((s) => <div key={s.title}><div><h3>{s.title}</h3><p>{s.body}</p></div></div>)}
        </div>
      );
    case 'table':
      return (
        <div style={{ overflowX: 'auto' }}>
          <table className="tbl">
            <thead><tr>{b.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>{b.rows.map((r) => <tr key={r[0]}>{r.map((cell, i) => <td key={i}>{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
      );
    case 'broke':
      return (
        <div className="broke">
          {b.items.map((x) => <div key={x.title}><b>{x.title}.</b> {x.body}</div>)}
        </div>
      );
    case 'note':
      return <p className="note">{b.body}</p>;
    default:
      return null;
  }
}

export default function Teardown() {
  const { slug } = useParams();
  const p = content.playbooks.find((x) => x.slug === slug);
  if (!p) return <NotFound />;
  const cs = content.work.find((w) => w.slug === p.caseStudy);
  const others = content.playbooks.filter((x) => x.slug !== slug);
  return (
    <article>
      <div className="art-top">
        <div className="wrap wide">
          <Reveal className="art-h">
            <span className="eyebrow">Playbook · {p.tag}</span>
            <h1>{p.title}</h1>
            <p className="lede">{p.lede}</p>
          </Reveal>
        </div>
      </div>
      <div className="wrap wide article">
        {p.sections.map((s) => (
          <Reveal as="section" className="body" key={s.title}>
            <h2>{s.title}</h2>
            <div className="prose">{s.blocks.map((b, i) => <Block b={b} key={i} />)}</div>
          </Reveal>
        ))}
        <nav className="keep" aria-label="More">
          <h4>Keep reading</h4>
          {cs && <Link className="btn line" to={`/work/${cs.slug}`}>Case study: {cs.title}</Link>}
          {others.map((o) => <Link className="btn line" key={o.slug} to={`/playbook/${o.slug}`}>{o.title}</Link>)}
          <Link className="btn line" to="/#playbooks">All playbooks</Link>
        </nav>
      </div>
    </article>
  );
}
