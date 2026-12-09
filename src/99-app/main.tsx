import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '@/99-app/App.tsx';

const elementOfApp = document.getElementById('app');

if (elementOfApp !== null) {
  createRoot(elementOfApp).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
