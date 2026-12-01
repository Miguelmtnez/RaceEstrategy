import { useEffect, useState } from 'react';
import { Activity, BrainCircuit, ArrowUpRight, ChevronRight, CloudSun, Compass, Footprints, LogOut, MapPinned, Smartphone, UserRound, X, Share } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import type { User } from '../lib/api';
import { Brand } from './Brand';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

type Props = { user: User; logout: () => void; deleteAccount: () => void; open: boolean; close: () => void };
export function Sidebar({ user, logout, deleteAccount, open, close }: Props) {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showIosGuide, setShowIosGuide] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');
  const [isStandalone] = useState(() =>
    window.matchMedia('(display-mode: standalone)').matches
    || (window.navigator as unknown as { standalone?: boolean }).standalone === true
  );

  useEffect(() => {
    if (isStandalone) return;

    // Recuperar el evento si ya ocurrió antes de abrir la Sidebar
    const globalPrompt = (window as unknown as { __deferredPrompt?: BeforeInstallPromptEvent }).__deferredPrompt;
    if (globalPrompt) {
      setDeferredPrompt(globalPrompt);
    }

    const handler = (e: Event) => {
      e.preventDefault();
      const p = e as BeforeInstallPromptEvent;
      (window as unknown as { __deferredPrompt?: BeforeInstallPromptEvent }).__deferredPrompt = p;
      setDeferredPrompt(p);
    };

    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const isIos = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as unknown as { MSStream?: unknown }).MSStream;

  async function handleInstall() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      setDeferredPrompt(null);
    } else if (isIos) {
      setShowIosGuide(true);
    } else {
      alert('Para instalar la app: pulsa el menú de opciones de tu navegador (⋮) y selecciona "Instalar aplicación" o "Añadir a pantalla de inicio".');
    }
  }

  return <>
    {open && <button type="button" aria-label="Cerrar menú" className="mobile-overlay" onClick={close}/>}
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <div className="sidebar-head"><Brand/><button className="sidebar-close" onClick={close} aria-label="Cerrar menú"><X size={20}/></button></div>
      <p className="nav-heading">MI ESPACIO</p>
      <nav className="side-nav" aria-label="Navegación principal">
        <NavLink to="/dashboard" onClick={close} className={({isActive}) => `side-link ${isActive ? 'selected' : ''}`}><Activity size={20}/> Resumen <ChevronRight size={15}/></NavLink>
        <NavLink to="/actividades" onClick={close} className={({isActive}) => `side-link ${isActive ? 'selected' : ''}`}><Footprints size={20}/> Mis actividades <ChevronRight size={15}/></NavLink>
        <NavLink to="/rutas" onClick={close} className={({isActive}) => `side-link ${isActive ? 'selected' : ''}`}><Compass size={20}/> Explorar rutas <ChevronRight size={15}/></NavLink>
        <NavLink to="/mis-rutas" onClick={close} className={({isActive}) => `side-link ${isActive ? 'selected' : ''}`}><MapPinned size={20}/> Mis rutas <ChevronRight size={15}/></NavLink>
        <NavLink to="/ia" onClick={close} className={({isActive}) => `side-link ${isActive ? 'selected' : ''}`}><BrainCircuit size={20}/> Laboratorio IA <ChevronRight size={15}/></NavLink>
        <NavLink to="/perfil" onClick={close} className={({isActive}) => `side-link ${isActive ? 'selected' : ''}`}><UserRound size={20}/> Perfil deportivo <ChevronRight size={15}/></NavLink>
      </nav>
      <div className="sidebar-spacer" />
      
      {!isStandalone && (
        <button
          type="button"
          className="sidebar-install-btn"
          onClick={handleInstall}
        >
          <Smartphone size={20} color="#27775f" style={{ flexShrink: 0 }} />
          <div className="sidebar-install-text">
            <span>Instalar en el móvil</span>
            <small>Usar sin navegador</small>
          </div>
          <ChevronRight size={15} className="sidebar-install-chevron" />
        </button>
      )}

      <div className="sidebar-callout"><CloudSun size={24}/><strong>Pasito a pasito</strong><p>Las mejores rutas empiezan con unas buenas ganas de salir.</p><span>¡Sigue en movimiento! <ArrowUpRight size={15}/></span></div>
      <div className="side-account"><span className="account-avatar">{user.name.slice(0,1).toUpperCase()}</span><span className="account-text"><strong>{user.name}</strong><small>{user.email}</small></span><button type="button" aria-label="Cerrar sesión" title="Cerrar sesión" onClick={logout}><LogOut size={19}/></button></div>
      <button className="delete-account-btn" onClick={() => { setDeleteConfirmText(''); setShowDeleteModal(true); }} type="button">Eliminar mi cuenta</button>
      {showDeleteModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-account-title"
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex',
            alignItems: 'center', justifyContent: 'center', padding: '1rem'
          }}
          onClick={() => setShowDeleteModal(false)}
        >
          <div
            style={{
              background: 'var(--bg-card, #18181b)', color: 'var(--text-primary, #f4f4f5)',
              borderRadius: '12px', padding: '1.5rem', maxWidth: '420px', width: '100%',
              border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="delete-account-title" style={{ margin: '0 0 0.75rem', fontSize: '1.1rem' }}>
              Eliminar cuenta permanentemente
            </h3>
            <p style={{ margin: '0 0 1rem', fontSize: '0.9rem', lineHeight: 1.5, opacity: 0.85 }}>
              Se eliminarán permanentemente tu cuenta y todos tus datos de RaceEstrategy. Si usas Google, se eliminará la identidad de RaceEstrategy, no tu cuenta de Google. También se revocará Strava si está conectado.
            </p>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.4rem' }}>
              Escribe <strong>ELIMINAR</strong> para confirmar:
            </label>
            <input
              type="text"
              value={deleteConfirmText}
              onChange={(e) => setDeleteConfirmText(e.target.value)}
              placeholder="ELIMINAR"
              autoFocus
              style={{
                width: '100%', padding: '0.55rem 0.75rem', borderRadius: '8px',
                border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(0,0,0,0.25)',
                color: 'inherit', marginBottom: '1rem', boxSizing: 'border-box'
              }}
            />
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
              <button
                type="button"
                onClick={() => setShowDeleteModal(false)}
                style={{
                  padding: '0.5rem 1rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)',
                  background: 'transparent', color: 'inherit', cursor: 'pointer'
                }}
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled={deleteConfirmText !== 'ELIMINAR'}
                onClick={() => { setShowDeleteModal(false); deleteAccount(); }}
                style={{
                  padding: '0.5rem 1rem', borderRadius: '8px', border: 'none',
                  background: deleteConfirmText === 'ELIMINAR' ? '#dc2626' : 'rgba(220,38,38,0.35)',
                  color: '#fff', cursor: deleteConfirmText === 'ELIMINAR' ? 'pointer' : 'not-allowed'
                }}
              >
                Eliminar cuenta
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>

    {showIosGuide && (
      <div className="pwa-ios-modal" onClick={() => setShowIosGuide(false)}>
        <div className="pwa-ios-sheet" onClick={(e) => e.stopPropagation()}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <strong style={{ fontSize: '16px', color: '#164e3c' }}>Instalar en tu iPhone</strong>
            <button type="button" onClick={() => setShowIosGuide(false)} style={{ background: 'none', border: 0, padding: '4px' }}>
              <X size={20} color="#64748b" />
            </button>
          </div>
          <ol style={{ paddingLeft: '20px', margin: '0 0 16px', color: '#334155', fontSize: '14px', lineHeight: 1.8 }}>
            <li>Pulsa el botón <strong>Compartir</strong> <Share size={15} style={{ verticalAlign: 'middle', display: 'inline' }} /> en la barra inferior de Safari.</li>
            <li>Desplaza la lista y selecciona <strong>«Añadir a la pantalla de inicio»</strong>.</li>
            <li>Pulsa <strong>Añadir</strong> arriba a la derecha.</li>
          </ol>
          <button type="button" className="primary-btn" style={{ width: '100%', padding: '10px' }} onClick={() => setShowIosGuide(false)}>
            ¡Entendido!
          </button>
        </div>
      </div>
    )}
  </>;
}
