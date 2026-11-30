import { ArrowLeft, Heart, ShieldCheck, MapPin, Cpu, CloudSun } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Brand } from '../components/Brand';

export default function PrivacyPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', color: '#1e293b', padding: '40px 20px', fontFamily: 'inherit' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', background: '#ffffff', borderRadius: '16px', padding: '40px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', borderBottom: '1px solid #e2e8f0', paddingBottom: '20px' }}>
          <Brand />
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#2b6b55', fontWeight: 600, textDecoration: 'none', fontSize: '14px' }}>
            <ArrowLeft size={16} /> Volver al inicio
          </Link>
        </div>

        <h1 style={{ fontSize: '28px', fontWeight: 800, marginBottom: '8px', color: '#0f172a' }}>Política de Privacidad</h1>
        <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '32px' }}>Última actualización: Noviembre 2026</p>

        <section style={{ marginBottom: '28px', lineHeight: '1.7', fontSize: '15px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#1b4d3e', marginBottom: '12px' }}>1. Responsable del Tratamiento</h2>
          <p>
            RaceEstrategy es una plataforma deportiva personal y gratuita desarrollada con fines de análisis y entrenamiento.
            No realizamos actividad comercial ni vendemos datos a terceros ni mostramos anuncios publicitarios.
          </p>
        </section>

        <section style={{ marginBottom: '28px', lineHeight: '1.7', fontSize: '15px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#1b4d3e', marginBottom: '12px' }}>2. Datos que Recopilamos</h2>
          <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li><strong>Datos de cuenta:</strong> Nombre, dirección de correo electrónico y contraseña (almacenada mediante hash criptográfico irreversible).</li>
            <li><strong>Ubicación y Rutas GPS:</strong> Coordenadas geográficas, puntos de salida y llegada, trazados de ruta, distancias y desniveles acumulados contenidos en tus archivos GPX/FIT o importaciones.</li>
            <li><strong>Datos biométricos y de salud (Frecuencia cardíaca):</strong> Pulsaciones medias, máximas o series temporales de ritmo cardíaco registradas en tus actividades deportivas.</li>
          </ul>
        </section>

        <section style={{ marginBottom: '28px', lineHeight: '1.7', fontSize: '15px', background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '12px', padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#166534', fontWeight: 700, fontSize: '17px', marginBottom: '10px' }}>
            <Heart size={20} color="#16a34a" /> 3. Consentimiento Especial para Datos de Salud (Art. 9 RGPD)
          </div>
          <p style={{ color: '#166534' }}>
            Los registros de frecuencia cardíaca (pulsaciones) se consideran datos de categorías especiales según el Artículo 9 del RGPD.
            RaceEstrategy únicamente procesa estos datos bajo tu consentimiento explícito para calcular tus zonas de entrenamiento, carga aeróbica y rendimiento.
            Puedes revocar este consentimiento o eliminar tus archivos en cualquier momento desde tu Perfil.
          </p>
        </section>

        <section style={{ marginBottom: '28px', lineHeight: '1.7', fontSize: '15px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#1b4d3e', marginBottom: '12px' }}>4. Proveedores y Terceros Encargados de Servicio</h2>
          <p>Para prestar los servicios de la plataforma, interactuamos de forma técnica y estrictamente necesaria con los siguientes proveedores:</p>
          <div style={{ display: 'grid', gap: '12px', marginTop: '12px' }}>
            <div style={{ padding: '12px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
              <strong><MapPin size={16} style={{ verticalAlign: 'text-bottom', marginRight: '6px' }} /> OpenStreetMap / Nominatim:</strong> Geocodificación inversa y visualización de mapas públicos.
            </div>
            <div style={{ padding: '12px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
              <strong><CloudSun size={16} style={{ verticalAlign: 'text-bottom', marginRight: '6px' }} /> Open-Meteo:</strong> Consulta de pronóstico meteorológico puntual en los puntos de salida de tus rutas (sin datos identificativos personales).
            </div>
            <div style={{ padding: '12px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
              <strong><Cpu size={16} style={{ verticalAlign: 'text-bottom', marginRight: '6px' }} /> Google Gemini (IA):</strong> Generación de planes de ruta a partir de parámetros objetivos introducidos por el usuario y actividades manuales. <em>Nunca se transmiten datos de la API de Strava a modelos de IA</em>.
            </div>
            <div style={{ padding: '12px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
              <strong><ShieldCheck size={16} style={{ verticalAlign: 'text-bottom', marginRight: '6px' }} /> Strava API:</strong> Sincronización de actividades autorizada explícitamente por el usuario bajo el protocolo OAuth.
            </div>
          </div>
        </section>

        <section style={{ marginBottom: '28px', lineHeight: '1.7', fontSize: '15px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#1b4d3e', marginBottom: '12px' }}>5. Tus Derechos y Supresión de Cuenta</h2>
          <p>
            Tienes derecho a acceder, rectificar y suprimir tus datos personales en cualquier momento.
            Desde la sección de <strong>Perfil</strong> dispones de la opción de borrado completo e inmediato de tu cuenta y de todas las actividades, rutas y registros de pulsaciones almacenados.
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
