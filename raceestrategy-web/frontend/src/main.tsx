import React, { Suspense, lazy } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CrashBoundary } from './components/CrashBoundary';
import { LoadingScreen } from './components/LoadingScreen';
import './styles.css';

const AuthPage = lazy(() => import('./pages/AuthPage'));
const ResetPasswordPage = lazy(() => import('./pages/ResetPasswordPage'));
const AuthCallbackPage = lazy(() => import('./pages/AuthCallbackPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const ActivitiesPage = lazy(() => import('./pages/ActivitiesPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const MLPage = lazy(() => import('./pages/MLPage'));
const RoutesPage = lazy(() => import('./pages/RoutesPage'));
const MyRoutesPage = lazy(() => import('./pages/MyRoutesPage'));
const StravaExportGuidePage = lazy(() => import('./pages/StravaExportGuidePage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));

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
        <Suspense fallback={<LoadingScreen />}>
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
        </Suspense>
      </BrowserRouter>
    </CrashBoundary>
  </React.StrictMode>
);
