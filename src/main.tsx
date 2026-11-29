import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/base.css';
import './styles/shell.css';
import './styles/controls.css';
import './styles/reader.css';
import './styles/views.css';
import { App } from './App';

const rootEl = document.getElementById('root');
if (!rootEl) {
  throw new Error('Missing #root container element.');
}

createRoot(rootEl).render(
  <StrictMode>
    <App />
  </StrictMode>
);
