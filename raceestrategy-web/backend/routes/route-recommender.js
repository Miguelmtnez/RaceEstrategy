import { GoogleGenAI } from '@google/genai';

/**
 * Modelos disponibles probados para la clave activa por orden de latencia y disponibilidad.
 * Ponemos primero gemini-3.5-flash-lite por su rapidez y estabilidad,
 * evitando cuellos de botella y timeouts (504).
 */
const ACTIVE_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-3.1-flash-lite',
  'gemini-3.5-flash',
  'gemini-3.8-flash',
  'gemini-3-flash-preview'
];

/**
 * Genera una recomendación de ruta usando Gemini basándose en las últimas 10 actividades
 * y los parámetros seleccionados por el deportista.
 */
export async function recommendRouteWithAI({ recentActivities = [], targetParams }) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY no está configurada en el servidor (revisa backend/.env).');
  }

  const ai = new GoogleGenAI({ apiKey });

  // 1. Extraemos las últimas 10 actividades y resumimos sus métricas
  const last10 = recentActivities.slice(0, 10);
  const activitiesSummary = last10.map((a, idx) => {
    // a puede ser formato crudo de BD o un objeto toActivity
    const rawDist = a.distance !== undefined ? a.distance : (a.distanceKm ? a.distanceKm * 1000 : 0);
    const distKm = a.distanceKm !== undefined && a.distanceKm !== null
      ? a.distanceKm.toFixed(1)
      : Number.isFinite(Number(rawDist)) && Number(rawDist) > 0
      ? (Number(rawDist) / 1000).toFixed(1)
      : null;

    const rawElev = a.elevationM !== undefined ? a.elevationM : (a.elevation_gain || a.total_elevation_gain || 0);
    const elev = Number.isFinite(Number(rawElev)) ? Math.round(Number(rawElev)) : null;

    const rawSecs = a.movingSeconds !== undefined ? a.movingSeconds : a.moving_time;
    const mins = Number.isFinite(Number(rawSecs)) && Number(rawSecs) > 0 ? Math.round(Number(rawSecs) / 60) : null;

    const sport = a.sport || a.sportType || a.sport_type || a.type || 'Actividad';

    if (!distKm && !mins) {
      return `${idx + 1}. ${sport} (${a.name || 'Sin título'})`;
    }
    return `${idx + 1}. ${sport} - ${distKm || '?'} km, ${elev !== null ? `${elev} m desnivel` : 'desnivel no reg.'} en ${mins || '?'} min (${a.name || 'Sin título'})`;
  }).join('\n');

  const isHiking = targetParams.sport === 'Senderismo';
  const isRunning = targetParams.sport === 'Running';
  const isMtb = targetParams.sport === 'MTB';
  const distNum = Number.parseFloat(String(targetParams.targetDistance || '').replace(',', '.'));
  const waypointCount = Number.isFinite(distNum) && distNum > 0 ? Math.max(2, Math.round(distNum / 10)) : 3;
  // Google Maps 'bicycling' prioriza carreteras asfaltadas; para MTB usamos 'walking' para seguir pistas y senderos.
  const travelMode = (isRunning || isHiking || isMtb) ? 'walking' : 'bicycling';
  const start = targetParams.startLocation || 'No especificado';
  const end = targetParams.endLocation || start;

  // Instrucciones específicas por deporte
  const sportInstructions = isHiking
    ? `4. ⚡ **Estrategia de Ritmo / Esfuerzo**: Ritmo estimado a pie/montaña (ej. 3.5 a 4.5 km/h en subidas, descansos cada hora), dosificación física.
5. 🧰 **Material y Seguridad en Montaña**: Calzado adecuado de senderismo/trekking, bastones, ropa térmica/cortavientos, agua mínima recomendada y botiquín básico.
6. 🌲 **Señalización y Entorno Natural**: Sendas homologadas (PR/GR/SL), puntos de agua o fuentes, cobertura y consejos medioambientales.`
    : isRunning
    ? `4. ⚡ **Estrategia de Ritmo / Esfuerzo**: Ritmo objetivo en min/km adaptado al desnivel y perfil.
5. 💧 **Consejos de Seguridad y Avituallamiento**: Hidratación recomendada y puntos clave.`
    : isMtb
    ? `4. ⚡ **Estrategia de Ritmo / Esfuerzo**: Ritmo estimado en MTB (km/h adaptado a pistas forestales, senderos y subidas técnicas) y gestión de esfuerzo.
5. 🧰 **Terreno, Técnica y Material MTB**: Tipo de firme (pista forestal, sendero, trialera, grava), presión recomendada, kit antipinchazos, agua y puntos clave de seguridad.`
    : `4. ⚡ **Estrategia de Ritmo / Esfuerzo**: Consejos de ritmo (km/h o vatios) basados en sus actividades.
5. 💧 **Consejos de Seguridad y Avituallamiento**: Hidratación recomendada y puntos clave.`;

  const sportContext = isHiking
    ? 'guía de montaña, senderismo y trekking (excursionismo a pie)'
    : isRunning
    ? 'entrenador de atletismo y running de fondo'
    : isMtb
    ? 'guía y entrenador experto en MTB / bicicleta de montaña'
    : 'entrenador de ciclismo de ruta y montaña';

  // 2. Construimos el prompt con reglas estrictas
  const prompt = `Actúa como ${sportContext} en RaceEstrategy.
El usuario ha seleccionado explícitamente la disciplina: **${targetParams.sport}**.

¡ATENCIÓN OBLIGATORIA!:
${isHiking ? '- Esta es una ruta EXCLUSIVA DE SENDERISMO / MONTAÑA A PIE (TREKKING / HIKING). NO es una ruta en bicicleta ni cicloturista bajo ningún concepto. Habla siempre de caminar, sendas, pistas forestales, cumbres y caminos peatonales.' : ''}
${isRunning ? '- Esta es una ruta de RUNNING / CARRERA A PIE. NO es de ciclismo.' : ''}
${isMtb ? '- Esta es una ruta EXCLUSIVA DE MTB (BICICLETA DE MONTAÑA) POR TIERRA Y MONTAÑA. Al menos el 50 % del recorrido total debe transcurrir por caminos de tierra, pistas forestales y senderos sin asfaltar (evita carreteras nacionales/comarcales salvo enlaces o cruces puntuales). Si hace falta para completar el kilometraje sin alejarte demasiado, puedes plantear un circuito/bucle dando la vuelta alrededor de una zona de monte, pinar o punto cercano.' : ''}
- CONTROL ESTRICTO DE DISTANCIA Y WAYPOINTS: La distancia total del recorrido en Google Maps DEBE ajustarse a **${targetParams.targetDistance} km** (margen máximo ±15%). Incluye exactamente **${waypointCount} waypoints cercanos** al punto de inicio (${start}) y coherentes entre sí; en rutas circulares ningún waypoint debe alejarse más de la mitad de la distancia objetivo en línea recta. NUNCA añadas puntos lejanos que disparen el kilometraje.
- FORMATO OBLIGATORIO DE PUNTOS EN GOOGLE MAPS (CON CÓDIGO POSTAL): Todos los puntos del enlace ('origin', 'destination' y cada 'waypoint') DEBEN incluir **nombre/calle o pedanía + Código Postal (CP) + localidad + provincia** (ejemplo: 'El Bacarot, 03114, Alicante, España'). PROHIBIDO poner nombres genéricos sin CP como "Sierra de Fontcalent" que Google Maps no pueda localizar.

HISTORIAL RECIENTE DEL DEPORTISTA:
${activitiesSummary || 'No hay actividades recientes registradas; asume un nivel intermedio.'}

PARÁMETROS SELECCIONADOS POR EL USUARIO (CUMPLIMIENTO ESTRICTO ±15% MÁXIMO):
- Disciplina: ${targetParams.sport}
- Distancia objetivo: ${targetParams.targetDistance || 'No especificada'} (desviación máxima permitida: ±15%)
- Desnivel positivo: ${targetParams.targetElevation || 'No especificado'} (desviación máxima estricta permitida: ±50 m)
- Dificultad / Tipo: ${targetParams.routeType || 'No especificado'} (respeta estrictamente este nivel)
- Punto de salida: ${start}
- Punto de llegada: ${end}

INSTRUCCIONES DE RESPUESTA (Formato Markdown):
1. 🗺️ **Propuesta de Ruta (${targetParams.sport})**:
   - Nombre de la ruta o sendero y descripción paso a paso a pie saliendo de "${start}" y llegando a "${end}".
   - Nombres de senderos, PR, GR, caminos de herradura, collados o pistas forestales.
2. 📍 **Recorrido en Google Maps con Waypoints Obligatorios**:
   - Para que Google Maps no trace una línea recta ni dispare el kilometraje, DEBES incluir **${waypointCount} waypoints/puntos de paso** intermedios reales y cercanos que ajusten la distancia total al ±15% máximo de ${targetParams.targetDistance || 'la distancia objetivo'}.
   - Formato oficial estricto:
     https://www.google.com/maps/dir/?api=1&origin=[Origen]&destination=[Destino]&waypoints=[PuntoPaso1]%7C[PuntoPaso2]%7C[PuntoPaso3]&travelmode=${travelMode}
   - Sustituye los espacios por + o %20 y separa cada waypoint con la barra vertical codificada (%7C).
   - Ejemplo para una ruta Alicante -> Mutxamel -> Busot -> Campello -> Alicante:
     👉 [Abrir recorrido completo en Google Maps](https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(start)}&destination=${encodeURIComponent(end)}&waypoints=Mutxamel%7CBusot%7CEl+Campello&travelmode=${travelMode})
   - Escribe el enlace real completo con los waypoints calculados para esta ruta específica. No pongas solo origen y destino.
3. ⛰️ **Perfil, Terreno y Dificultad**:
   - Desnivel estimado, tipos de terreno (senda de tierra, pedregal, pista forestal, asfalto residual).
${sportInstructions}

Sé preciso con la toponimia y entorno montañoso real.`;

  let lastError = null;

  for (const model of ACTIVE_MODELS) {
    try {
      // Usamos un timeout por modelo (25s) para que si un modelo tarda demasiado,
      // pase al siguiente sin que el proxy o la plataforma tire un 504 Gateway Timeout.
      const response = await Promise.race([
        ai.models.generateContent({
          model,
          contents: prompt,
        }),
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error(`Timeout de 25s excedido para ${model}`)), 25000)
        )
      ]);
      if (response && response.text) {
        return response.text;
      }
    } catch (err) {
      console.warn(`[Gemini Fallback] El modelo ${model} falló o tardó demasiado (${err.message}), probando alternativo...`);
      lastError = err;
      await new Promise(r => setTimeout(r, 400));
    }
  }

  throw lastError || new Error('No se pudo generar contenido con los modelos disponibles.');
}
