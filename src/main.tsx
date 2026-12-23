import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { initReferralTracking } from './lib/referralTracking';
import './index.css';

initReferralTracking();

const rootElement = document.getElementById('root');

if (rootElement) {
  const app = (
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );

  // Prerendered routes ship real markup inside #root, so hydrate it instead of
  // throwing it away. Anything without markup (e.g. the static 404 page) gets a
  // normal client render.
  if (rootElement.hasChildNodes()) {
    ReactDOM.hydrateRoot(rootElement, app);
  } else {
    ReactDOM.createRoot(rootElement).render(app);
  }
}
