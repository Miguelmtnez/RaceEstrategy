import { useEffect, useState } from 'react';
import { Mountain } from 'lucide-react';

type LoadingScreenProps = {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  messages?: string[];
  footer?: string;
};

const DEFAULT_MESSAGES = [
  'Conectando con tu espacio…',
  'Sincronizando tus métricas…',
  'Preparando la ruta…'
];

export function LoadingScreen({
  eyebrow = 'TU ESPACIO DEPORTIVO',
  title = 'Preparando tu espacio',
  subtitle = 'Estamos organizando tus actividades, rutas y estadísticas.',
  messages = DEFAULT_MESSAGES,
  footer = 'Un pequeño paso cada día te lleva a sitios increíbles.'
}: LoadingScreenProps) {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    if (messages.length <= 1) return;
    const timer = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % messages.length);
    }, 1700);
    return () => clearInterval(timer);
  }, [messages]);

  return (
    <main className="dashboard-loading" role="status" aria-live="polite">
      <div className="dashboard-loading-glow" aria-hidden="true" />
      <section className="dashboard-loading-card">
        <div className="dashboard-loading-brand" aria-label="RaceEstrategy">
          <span className="dashboard-loading-brand-icon">
            <Mountain size={21} strokeWidth={2.3} />
          </span>
          <span>
            race<span>estrategy</span>
            <i>.</i>
          </span>
        </div>

        <div className="dashboard-loading-art" aria-hidden="true">
          <span className="dashboard-loading-pulse" />
          <span className="dashboard-loading-pulse dashboard-loading-pulse-delay" />
          <span className="dashboard-loading-orbit dashboard-loading-orbit-outer">
            <i className="dashboard-loading-runner" />
          </span>
          <span className="dashboard-loading-orbit dashboard-loading-orbit-inner" />
          <span className="dashboard-loading-mountain">
            <Mountain size={34} strokeWidth={1.8} />
          </span>
        </div>

        <span className="dashboard-loading-eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{subtitle}</p>

        <div className="dashboard-loading-message">
          <span className="loader-bars" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span key={msgIndex} className="dashboard-loading-msg-text">
            {messages[msgIndex]}
          </span>
        </div>

        <div className="dashboard-loading-progress" aria-hidden="true">
          <span />
        </div>
      </section>
      <p className="dashboard-loading-footer">{footer}</p>
    </main>
  );
}

export function InlineLoader({ text = 'Cargando datos…' }: { text?: string }) {
  return (
    <div className="stats-loading" role="status" aria-live="polite">
      <span className="loader-bars" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
      <span>{text}</span>
    </div>
  );
}
