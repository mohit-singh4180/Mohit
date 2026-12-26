import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { AnimatePresence } from 'motion/react';
import { Page } from './components/Motion.jsx';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import CaseStudy from './pages/CaseStudy.jsx';
import Teardown from './pages/Teardown.jsx';
import NotFound from './pages/NotFound.jsx';
import Skills from './pages/Skills.jsx';
import AiLab, { AiLabProject } from './pages/AiLab.jsx';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  const lastPath = useRef(pathname);
  useEffect(() => {
    const samePage = lastPath.current === pathname;
    lastPath.current = pathname;
    if (!hash) { window.scrollTo(0, 0); return; }
    // the outgoing page fades first (AnimatePresence mode="wait"), so wait for the target to exist,
    // jump instantly when arriving from another page, then correct once the new page has laid out
    let tries = 0, timer;
    const go = () => {
      const el = document.getElementById(hash.slice(1));
      if (!el) { if (tries++ < 30) timer = setTimeout(go, 50); return; }
      el.scrollIntoView({ behavior: samePage ? 'smooth' : 'auto' });
      if (!samePage) timer = setTimeout(() => el.scrollIntoView({ behavior: 'auto' }), 450);
    };
    go();
    return () => clearTimeout(timer);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const location = useLocation();
  return (
    <Layout>
      <ScrollManager />
      <AnimatePresence mode="wait" initial={false}>
      <Page key={location.pathname}>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/work/:slug" element={<CaseStudy />} />
        <Route path="/playbook/:slug" element={<Teardown />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/ai-lab" element={<AiLab />} />
        <Route path="/ai-lab/:slug" element={<AiLabProject />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </Page>
      </AnimatePresence>
    </Layout>
  );
}
