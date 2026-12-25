import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'katex/dist/katex.min.css';
import './styles/global.css';
import App from './App';
import { watchKeyboardInset } from './utils/keyboardInset';
import { applyTextZoom } from './utils/textZoom';

applyTextZoom();
watchKeyboardInset();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
