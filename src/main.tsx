import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const resetToTop = () => {
  // Old section URLs should open the portfolio, not jump to a section.
  if (window.location.href.includes('#')) {
    const url = new URL(window.location.href);
    url.hash = '';
    window.history.replaceState(window.history.state, '', url);
  }
  window.scrollTo({top: 0, left: 0, behavior: 'instant'});
};

window.history.scrollRestoration = 'manual';
resetToTop();
window.addEventListener('hashchange', () => {
  resetToTop();
  // A same-page fragment navigation can finish its native scroll after this event.
  requestAnimationFrame(() => window.scrollTo({top: 0, left: 0, behavior: 'instant'}));
});
window.addEventListener('pageshow', event => {
  if (event.persisted) resetToTop();
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
