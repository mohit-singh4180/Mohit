import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="art-top" style={{ minHeight: '60vh' }}>
      <div className="wrap art-h">
        <span className="eyebrow">404</span>
        <h1>This page isn’t part of the plan.</h1>
        <p className="lede" style={{ marginBottom: 32 }}>The link may be out of date. Everything that exists is on the home page.</p>
        <div className="btns center"><Link className="btn" to="/">Back to home</Link></div>
      </div>
    </section>
  );
}
