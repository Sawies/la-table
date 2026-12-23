import '@/00_shared/05_components/styles/variablesColor.css';
import '@/00_shared/05_components/styles/variablesFont.css';
import '@/00_shared/05_components/styles/variablesSpace.css';
import '@/00_shared/05_components/styles/variablesRadius.css';
import '@/00_shared/05_components/styles/variablesShadow.css';
import '@/00_shared/05_components/styles/materials.css';
import '@/00_shared/05_components/styles/layout.css';
import '@/00_shared/05_components/styles/basics.css';
import '@/00_shared/05_components/styles/transitions.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '@/99_app/07_screens/App.tsx';

const elementOfApp = document.getElementById('app');

if (elementOfApp !== null) {
  createRoot(elementOfApp).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
