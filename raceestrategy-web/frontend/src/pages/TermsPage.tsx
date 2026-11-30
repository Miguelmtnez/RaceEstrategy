import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Brand } from '../components/Brand';

export default function TermsPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', color: '#1e293b', padding: '40px 20px', fontFamily: 'inherit' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', background: '#ffffff', borderRadius: '16px', padding: '40px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', borderBottom: '1px solid #e2e8f0', paddingBottom: '20px' }}>
          <Brand />
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#2b6b55', fontWeight: 600, textDecoration: 'none', fontSize: '14px' }}>
            <ArrowLeft size={16} /> Volver al inicio
          </Link>
        </div>

        <h1 style={{ fontSize: '28px', fontWeight: 800, marginBottom: '8px', color: '#0f172a' }}>Términos y Condiciones de Uso</h1>
        <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '32px' }}>Última actualización: Noviembre 2026</p>

        <section style={{ marginBottom: '28px', lineHeight: '1.7', fontSize: '15px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#1b4d3e', marginBottom: '12px' }}>1. Uso del Servicio</h2>
          <p>
            RaceEstrategy es una herramienta de asistencia y análisis de actividades deportivas. El acceso a la plataforma es libre y personal.
            El usuario se compromete a hacer un uso lícito y responsable del servicio y de las herramientas proporcionadas.
          </p>
        </section>

        <section style={{ marginBottom: '28px', lineHeight: '1.7', fontSize: '15px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#1b4d3e', marginBottom: '12px' }}>2. Exención de Responsabilidad Deportiva y de Salud</h2>
          <p>
            Las sugerencias de rutas, estimaciones de tiempo, zonas de pulsaciones y recomendaciones generadas por algoritmos o modelos de IA son meramente orientativas.
            La práctica deportiva al aire libre conlleva riesgos intrínsecos. El deportista es el único responsable de evaluar su capacidad física,
            el estado de los caminos o carreteras y las condiciones meteorológicas antes de realizar cualquier actividad física.
          </p>
        </section>

        <section style={{ marginBottom: '28px', lineHeight: '1.7', fontSize: '15px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#1b4d3e', marginBottom: '12px' }}>3. Integración con Servicios de Terceros</h2>
          <p>
            RaceEstrategy interactúa con la API de Strava, OpenStreetMap, Open-Meteo y Google Gemini. La disponibilidad de estas funciones depende
            de la continuidad operativa de los proveedores externos. El uso de la integración de Strava está sujeto a las directrices de la API de Strava.
          </p>
        </section>

        <section style={{ marginBottom: '28px', lineHeight: '1.7', fontSize: '15px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#1b4d3e', marginBottom: '12px' }}>4. Modificaciones del Servicio</h2>
          <p>
            Nos reservamos el derecho de actualizar, modificar o discontinuar funcionalidades en cualquier momento con el fin de optimizar el rendimiento, la seguridad o el cumplimiento normativo.
          </p>
        </section>

        <div style={{ textAlign: 'center', marginTop: '40px', paddingTop: '20px', borderTop: '1px solid #e2e8f0' }}>
          <Link to="/" style={{ color: '#2b6b55', fontWeight: 600, textDecoration: 'none' }}>
            ← Volver a RaceEstrategy
          </Link>
        </div>
      </div>
    </div>
  );
}
