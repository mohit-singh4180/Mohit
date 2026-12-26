import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import App from './App.jsx';
import content from './content.js';
import './styles.css';

// content.js keeps './file' paths so Node can read it; make them absolute for nested routes
const abs = (u) => (u && u.startsWith('./') ? import.meta.env.BASE_URL + u.slice(2) : u);
content.person.resumeUrl = abs(content.person.resumeUrl);
content.person.photo = abs(content.person.photo);

const root = document.documentElement;
// user accent only drives the light theme; the dark theme keeps its own lighter tokens
root.style.setProperty('--acc-user', content.theme.accent);
root.style.setProperty('--pale-user', content.theme.pale);
root.style.setProperty('--pale-ink-user', content.theme.paleInk);

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <App />
      </BrowserRouter>
    </MotionConfig>
  </React.StrictMode>
);
