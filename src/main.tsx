import { StrictMode, lazy, Suspense, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { ComicHero } from './components/comic/ComicHero';

const classicApp = lazy(() => import('./App'));
const classic = new URLSearchParams(window.location.search).get('view') === 'classic';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {classic ? <Suspense fallback={null}>{createElement(classicApp)}</Suspense> : <ComicHero />}
  </StrictMode>,
);
