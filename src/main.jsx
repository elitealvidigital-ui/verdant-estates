import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, MemoryRouter } from 'react-router-dom';
import App from './App';
import { UIProvider } from './context/UIContext';
import './index.css';

// VITE_ROUTER=memory is used for the single-file preview build (sandboxed viewer, no URL routing).
const Router = import.meta.env.VITE_ROUTER === 'memory' ? MemoryRouter : BrowserRouter;

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Router basename={Router === BrowserRouter ? import.meta.env.BASE_URL.replace(/\/$/, '') || '/' : undefined}>
      <UIProvider>
        <App />
      </UIProvider>
    </Router>
  </React.StrictMode>,
);
