import '@/00-shared/05-components/styles/variablesColor.css';
import '@/00-shared/05-components/styles/variablesFont.css';
import '@/00-shared/05-components/styles/variablesSpace.css';
import '@/00-shared/05-components/styles/variablesRadius.css';
import '@/00-shared/05-components/styles/variablesShadow.css';
import '@/00-shared/05-components/styles/materials.css';
import '@/00-shared/05-components/styles/basics.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '@/99-app/07-screens/App.tsx';

const elementOfApp = document.getElementById('app');

if (elementOfApp !== null) {
  createRoot(elementOfApp).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
