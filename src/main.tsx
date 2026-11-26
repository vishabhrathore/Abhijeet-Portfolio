import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './AppNew';
import './index.css';
import './premium.css';
import 'bootstrap/dist/css/bootstrap.min.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
