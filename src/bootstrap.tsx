import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { initializeI18n } from '@/i18n';
import { msalInstance } from '@/config/msal';
import '@/styles/global.css';

await initializeI18n();
await msalInstance.initialize();
const root = document.getElementById('root');
if (!root) throw new Error('Missing application root');
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
