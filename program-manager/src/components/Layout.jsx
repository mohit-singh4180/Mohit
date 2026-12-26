import { Link, NavLink } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import content from '../content.js';

const { person, draft } = content;

function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch { /* storage may be blocked */ }
  }, [theme]);
  const dark = theme === 'dark';
  return (
    <button type="button" className="theme-btn" aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={() => setTheme(dark ? 'light' : 'dark')}>
      <span aria-hidden="true">{dark ? '☀' : '☾'}</span>
    </button>
  );
}

export default function Layout({ children }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });
  return (
    <>
      <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />
      <a className="skiplink" href="#main">Skip to content</a>
      {draft && (
        <div className="draft" role="note">
          <div className="wrap">
            Draft preview. Details marked CONFIRM in <code>src/content.js</code> need your check. Set <code>draft: false</code> to hide this bar.
          </div>
        </div>
      )}
      <header className="nav">
        <div className="wrap">
          <Link to="/" className="wordmark" aria-label={`${person.name}, home`}>
            {person.name}<span>.</span>
          </Link>
          <nav className="links" aria-label="Primary">
            <Link to="/#work">Work</Link>
            <Link to="/#approach" className="hide-sm">Approach</Link>
            <Link to="/#ai-phases" className="hide-sm">AI</Link>
            <Link to="/#first-90" className="hide-sm">First 90 days</Link>
            <NavLink to="/ai-lab" className="ailab-link">AI Lab</NavLink>
            <NavLink to="/skills" className="hide-sm">Skills</NavLink>
            <Link to="/#playbooks" className="hide-sm">Playbooks</Link>
            <Link to="/#background" className="hide-sm">Background</Link>
            {person.resumeUrl && <a href={person.resumeUrl} className="hide-sm" target="_blank" rel="noreferrer">Résumé</a>}
            <Link to="/#contact" className="pillnav">Contact</Link>
            <ThemeToggle />
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="foot">
        <div className="wrap">
          <span>© {new Date().getFullYear()} {person.name} · {person.role} · {person.location}</span>
          <span className="foot-links">
            <Link to="/#work">Work</Link>
            <Link to="/skills">Skills</Link>
            <Link to="/#playbooks">Playbooks</Link>
            {person.resumeUrl && <a href={person.resumeUrl}>Résumé</a>}
            {person.email && <a href={`mailto:${person.email}`}>{person.email}</a>}
            {person.phone && <a href={`tel:${person.phone.replace(/\s/g, '')}`}>{person.phone}</a>}
            {person.linkedin && <a href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            {person.github && <a href={person.github} target="_blank" rel="noreferrer">{person.github.replace('https://', '')}</a>}
            {person.githubOrg && <a href={person.githubOrg} target="_blank" rel="noreferrer">{person.githubOrg.replace('https://', '')}</a>}
          </span>
        </div>
      </footer>
    </>
  );
}
