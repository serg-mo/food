import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

import './index.css';

const rootEl = document.getElementById('root');

if (!rootEl) {
  throw new Error('Root element #root not found');
}

// NOTE: must work for / and /folder/, see webpack.config.js::publicPath
createRoot(rootEl).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
