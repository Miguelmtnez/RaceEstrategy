import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AuthPage from './pages/AuthPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import AuthCallbackPage from './pages/AuthCallbackPage';
import DashboardPage from './pages/DashboardPage';
import ActivitiesPage from './pages/ActivitiesPage';
import ProfilePage from './pages/ProfilePage';
import MLPage from './pages/MLPage';
import RoutesPage from './pages/RoutesPage';
import MyRoutesPage from './pages/MyRoutesPage';
import StravaExportGuidePage from './pages/StravaExportGuidePage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import { CrashBoundary } from './components/CrashBoundary';
import './styles.css';

// Guardar el evento de instalación globalmente para que no se pierda al montar la Sidebar
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  (window as unknown as { __deferredPrompt?: Event }).__deferredPrompt = e;
});

// Registrar Service Worker para soporte PWA (instalable en móviles y offline básico)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((err) => {
      console.warn('[PWA] Fallo al registrar Service Worker:', err);
    });
  });
}

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('No se ha encontrado el elemento #root del frontend.');

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <CrashBoundary>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AuthPage />} />
          <Route path="/auth/callback" element={<AuthCallbackPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/actividades" element={<ActivitiesPage />} />
          <Route path="/actividades/:activityId" element={<ActivitiesPage />} />
          <Route path="/perfil" element={<ProfilePage />} />
          <Route path="/ia" element={<MLPage />} />
          <Route path="/rutas" element={<RoutesPage />} />
          <Route path="/mis-rutas" element={<MyRoutesPage />} />
          <Route path="/guia-exportar-strava" element={<StravaExportGuidePage />} />
          <Route path="/privacidad" element={<PrivacyPage />} />
          <Route path="/terminos" element={<TermsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </CrashBoundary>
  </React.StrictMode>
);
