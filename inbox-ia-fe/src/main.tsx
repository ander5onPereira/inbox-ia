import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/index.css';
import App from './pages/App.tsx';
import { ToastContainer } from 'react-toastify';
import { ErrorBoundary } from './components/errorBoundary.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <ToastContainer theme='colored' />
      <App />
    </ErrorBoundary>
  </StrictMode>
);
