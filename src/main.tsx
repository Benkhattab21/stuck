import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';
import colors from './tokens/colors.json';

function applyPalette(mode: MediaQueryList) {
  const palette = mode.matches ? colors.dark : colors.semantic;
  for (const [group, values] of Object.entries(palette)) {
    for (const [role, token] of Object.entries(values)) {
      document.documentElement.style.setProperty('--' + group + '-' + role, token.$value);
    }
  }
}
const scheme = window.matchMedia('(prefers-color-scheme: dark)');
applyPalette(scheme);
scheme.addEventListener('change', () => applyPalette(scheme));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
