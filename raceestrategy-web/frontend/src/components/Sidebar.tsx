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
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    const isRunningStandalone = window.matchMedia('(display-mode: standalone)').matches 
      || (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    if (isRunningStandalone) {
      setIsStandalone(true);
      return;
    }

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
          onClick={handleInstall}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            background: 'linear-gradient(135deg, #e9f4eb, #f2f8f0)',
            border: '1px solid #cce4d1',
            borderRadius: '12px',
            padding: '12px 14px',
            color: '#1b4d3e',
            fontWeight: 700,
            fontSize: '13px',
            cursor: 'pointer',
            marginBottom: '14px',
            width: '100%',
            textAlign: 'left'
          }}
        >
          <Smartphone size={20} color="#27775f" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span>Instalar en el móvil</span>
            <small style={{ fontSize: '10px', color: '#688272', fontWeight: 500 }}>Usar sin navegador</small>
          </div>
          <ChevronRight size={15} style={{ marginLeft: 'auto', color: '#88a391' }} />
        </button>
      )}

      <div className="sidebar-callout"><CloudSun size={24}/><strong>Pasito a pasito</strong><p>Las mejores rutas empiezan con unas buenas ganas de salir.</p><span>¡Sigue en movimiento! <ArrowUpRight size={15}/></span></div>
      <div className="side-account"><span className="account-avatar">{user.name.slice(0,1).toUpperCase()}</span><span className="account-text"><strong>{user.name}</strong><small>{user.email}</small></span><button type="button" aria-label="Cerrar sesión" title="Cerrar sesión" onClick={logout}><LogOut size={19}/></button></div>
      <button className="delete-account-btn" onClick={deleteAccount} type="button">Eliminar mi cuenta</button>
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
