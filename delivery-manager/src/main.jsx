import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import App from './App.jsx';
import content from './content.js';
import './styles.css';

const root = document.documentElement;
root.style.setProperty('--acc', content.theme.accent);
root.style.setProperty('--pale', content.theme.pale);
root.style.setProperty('--pale-ink', content.theme.paleInk);
document.title = content.seo.title;
document.querySelector('meta[name="description"]')?.setAttribute('content', content.seo.description);

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <HashRouter>
        <App />
      </HashRouter>
    </MotionConfig>
  </React.StrictMode>
);
