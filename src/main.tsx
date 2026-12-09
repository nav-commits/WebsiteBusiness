import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import './index.css';
import { HelmetProvider } from "react-helmet-async";
import { BlogSnapshotContext, type BlogSnapshot } from './data/blogPrerender';

const snapshotElement = document.getElementById('blog-snapshot');
const blogSnapshot: BlogSnapshot = snapshotElement ? JSON.parse(snapshotElement.textContent || '{}') : {};

const rootElement = document.getElementById('root')!;
const app = (
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <BlogSnapshotContext.Provider value={blogSnapshot}><App /></BlogSnapshotContext.Provider>
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
);

if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
