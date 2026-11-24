import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import GeneralInformation from './components/GeneralInformation.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GeneralInformation />
  </StrictMode>
);
