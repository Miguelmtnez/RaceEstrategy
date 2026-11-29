# Entrega 04 — Diseño del frontal y experiencia de usuario

**Proyecto:** RaceEstrategy  
**Máster:** Inteligencia Artificial · Proyecto transversal  
**Fecha:** 29 de noviembre de 2026  
**Estado:** propuesta UX del MVP, basada en el frontal de RaceEstrategy y en las entregas previas de datos y Machine Learning.

> **Alcance de esta entrega.** El documento justifica un diseño de interfaz y su flujo de uso. El mockup contiene cifras **ilustrativas**, no datos de un usuario real ni una predicción calculada. Las funcionalidades experimentales no se describen como desplegadas.

## 1. Utilidad y valor del producto

### Usuario y problema

RaceEstrategy está dirigido principalmente a personas que corren, practican ciclismo, MTB o senderismo y quieren **explorar rutas, consultar su actividad y planificar una salida con criterios objetivos**. El problema es que los datos de las actividades, la información del recorrido y las estimaciones de tiempo suelen consultarse por separado, lo que dificulta tomar decisiones rápidas sobre distancia, desnivel y esfuerzo previsto.

La propuesta reúne en una misma aplicación el diario deportivo, la exploración/gestión de rutas, el perfil del deportista y un **Laboratorio IA** con estimaciones explicadas. No pretende sustituir a un entrenador ni garantizar un resultado deportivo.

### Funcionalidades esenciales del MVP

| Función de la interfaz | Valor para la persona usuaria | Estado/planteamiento |
|---|---|---|
| **Resumen, actividades y perfil** | Consultar sesiones, distancias, ritmos y evolución | Pantallas existentes del producto |
| **Explorar y guardar rutas** | Elegir recorridos por sus características | Pantallas existentes del producto |
| **Historial del Laboratorio IA** | Incorporar y seleccionar entrenamientos desde FIT o exportación manual ZIP/CSV con consentimiento | Flujo ya desarrollado en el laboratorio |
| **Configurar ruta objetivo** | Indicar modalidad, objetivo, fecha, distancia y desniveles | Formulario del laboratorio |
| **Estimar duración** | Comparar una estimación de entrenamiento con una referencia histórica | En Carrera/rodaje se utiliza el **Random Forest v1 integrado** |
| **Interpretar resultados y límites** | Decidir si la ruta es adecuada y ajustar la planificación | Etiquetas de método, referencia y avisos de incertidumbre |

El Laboratorio distingue los métodos: en **Carrera/rodaje** se utiliza el modelo entrenado existente; para **Carrera/competición** se ofrece una proyección matemática basada en una marca confirmada, y en bicicleta, MTB y senderismo se emplean referencias estadísticas. El **Random Forest V3 con frecuencia cardíaca** se ha evaluado offline, pero **no está integrado** en el frontal.

**Decisión habilitada:** la persona puede seleccionar una ruta y valorar si su distancia, desnivel y duración estimada encajan con el tiempo disponible y su historial. Puede revisar la selección de actividades, cambiar la ruta u objetivo o consultar de nuevo el resultado.

## 2. Flujo de usuario

Se prioriza el caso central del MVP: **predecir el tiempo de un rodaje de Carrera**. La navegación evita exigir al usuario conocimientos sobre modelos predictivos.

![Recorrido propuesto del usuario](./assets/04_flujo_usuario.png)

1. **Acceso y contexto.** La persona inicia sesión y entra en «Laboratorio IA» desde el menú lateral. Elige la modalidad *Carrera*.
2. **Preparar historial.** Revisa las actividades disponibles o importa archivos FIT/ZIP/CSV de forma voluntaria. Acepta el consentimiento y marca qué entrenamientos desea utilizar. El sistema verifica el mínimo de sesiones válidas.
3. **Definir el objetivo.** Selecciona «Rodaje / entrenamiento» e introduce fecha, distancia, ascenso y descenso de la ruta; alternativamente puede cambiar a «Competición / intentar marca», donde se mostrará otro método.
4. **Obtener el resultado.** Pulsa «Estimar tiempo de rodaje». La interfaz comunica el método, el tiempo estimado y una referencia de ritmo histórico, además del número de actividades seleccionadas.
5. **Tomar una decisión.** Interpreta la cifra como orientación, ajusta el recorrido o el historial y repite la estimación. Puede acceder al perfil y a las rutas desde la navegación principal.

**Regla fundamental de confianza:** las características del modelo proceden de actividades **anteriores a la fecha objetivo**. No se usa el tiempo real de la actividad a predecir. Si faltan datos, el usuario recibe una indicación concreta para completar el historial o corregir el formulario.

## 3. Diseño del frontal

### Mockup principal: «Laboratorio IA»

![Mockup principal de RaceEstrategy: historial, formulario y resultado del Laboratorio IA](./assets/04_mockup_laboratorio_ia.png)

*Figura 1. Propuesta visual de alta fidelidad basada en la estructura y la identidad de la interfaz del proyecto. Contiene información de demostración: **28/34 actividades, 267 km, 5:32 min/km, 52 min 40 s y 56 min 10 s son cifras ficticias**. No es una captura de una sesión real ni afirma que el V3 esté desplegado.*

El diseño organiza la página en cuatro bloques secuenciales, con un menú fijo que permite regresar a «Mis actividades», «Explorar rutas», «Mis rutas» y «Perfil deportivo»:

| Zona del mockup | Contenido | Razón de diseño |
|---|---|---|
| **Encabezado y modalidad** | Objetivo de la pantalla y pestañas Carrera/Bicicleta/MTB/Senderismo | La persona entiende qué herramienta está utilizando y para qué deporte |
| **1–2. Historial y selección** | Número de actividades elegidas, distancia, ritmo mediano, importación y consentimiento | Hace visible el origen de la estimación y la suficiencia del historial |
| **3. Próxima ruta** | Objetivo, fecha, distancia y desniveles; botón de cálculo | Evita sobrecargar el formulario y facilita modificar un parámetro |
| **4. Resultado** | Duración estimada destacada, referencia histórica y explicación de límites | Prioriza la decisión práctica y evita interpretar la cifra como garantía |

Los colores verdes, las tarjetas claras y la navegación lateral mantienen coherencia con la identidad visual del frontend React existente. El mockup muestra el **estado tras realizar una predicción**; los estados iniciales, de carga y de error se especifican en el siguiente apartado.

## 4. Experiencia de usuario y justificación

**Claridad y jerarquía.** Un único resultado principal («tiempo estimado») aparece con mayor peso visual. El usuario ve cerca la modalidad, la fecha y el recorrido que motivan la estimación. La referencia de ritmo histórico se separa del resultado del modelo para no confundir métodos.

**Controles y reducción de errores.** Los campos incluyen unidades visibles (`km`, `m`) y un selector de tipo de objetivo. La estimación se habilita únicamente cuando existe un historial suficiente; las validaciones deben señalar qué falta (distancia no válida, desniveles negativos, fecha incorrecta, falta de actividades anteriores o ausencia de marca confirmada en competición).

**Transparencia sobre el modelo.** La interfaz identifica el método utilizado: modelo entrenado para rodajes de Carrera; proyección Riegel para una competición confirmada; estadística descriptiva para otros deportes. Se evita denominar «IA» a cualquier cálculo sin matices. **El V3 con frecuencia cardíaca permanece fuera del MVP productivo**, puesto que su pequeña mejora en la evaluación temporal no se confirmó de forma concluyente en el conjunto de prueba.

**Incertidumbre y casos límite.** La duración es una orientación y no un intervalo de confianza personal. El tiempo real puede variar por meteorología, terreno, fatiga, pausas, variación de ruta y calidad del historial. Si falla el backend, se muestra un mensaje de error y se conserva la configuración introducida para volver a intentarlo. No se inventa una predicción; cualquier cálculo matemático alternativo debe quedar etiquetado como tal.

**Privacidad y control.** Los entrenamientos del Laboratorio se seleccionan de forma expresa, a partir de archivos aportados voluntariamente y mediante consentimiento. El usuario puede excluir sesiones y eliminar su historial del Laboratorio sin confundirlo con el diario deportivo general. No se muestra información médica ni se presenta la FC como diagnóstico.

**Accesibilidad y adaptación.** En móvil, las tarjetas se apilan y el menú lateral pasa a un control desplegable; las etiquetas no dependen solamente del color. Se priorizan controles con texto, mensajes de estado, navegación por teclado, contraste y tamaño legible. Son criterios de diseño que deben verificarse con pruebas de uso antes del MVP final.

### Estados que se contemplan

| Estado | Mensaje y comportamiento esperado |
|---|---|
| Sin historial | Invitar a importar un archivo y explicar qué datos se necesitan |
| Historial insuficiente | Indicar el mínimo de actividades válido y las fechas admisibles |
| Calculando | Deshabilitar temporalmente el botón y comunicar progreso |
| Resultado disponible | Mostrar tiempo, método, referencia y limitaciones |
| Fallo o datos incoherentes | Error específico, conservar entradas y permitir reintentar |

## 5. Continuidad hacia el MVP final

### Integración con entregas anteriores

El flujo de datos previsto es **archivos voluntarios/diario → preparación y selección de historial → características deportivas anteriores a la fecha objetivo → inferencia o método estadístico → respuesta del backend → visualización y explicación**.

- **Entrega 02 (datos):** los trabajos de preparación, normalización y auditoría de actividades justifican las variables y la necesidad de validar distancias, tiempos y señales.
- **Entrega 03 (Machine Learning):** el backend actual dispone de un Random Forest v1 en JSON e inferencia en `ml-predict.js`. La evaluación temporal comparó mediana de ritmo reciente, modelo actual, RF sin FC reentrenado y V3. Por prudencia, **el V3 se mantiene experimental** y no se representa como utilizado por la web.
- **Integración del producto:** el frontend React solicita las predicciones mediante la API del backend (flujo del Laboratorio); el usuario mantiene control sobre qué datos usa para inferencia. El perfil, el diario y las rutas se consultan en sus secciones correspondientes.

### Alcance de cara a la presentación final del 9 de diciembre

| Prioridad | Elemento |
|---|---|
| **MVP a mostrar** | Navegación entre secciones; historial importado/seleccionado; selección de modalidad; configuración de ruta; estimación y explicación de límites; flujo de errores |
| **Verificación previa** | Probar de extremo a extremo el formulario con cuentas y archivos de prueba, estados vacíos, pantallas móviles y la conexión frontend–backend |
| **Mejoras futuras** | Integración productiva de FC avanzada solo si supera validación; recomendaciones adaptativas más elaboradas; comparaciones entre rutas y visualizaciones adicionales de incertidumbre |

**Criterio de éxito.** Al ver la pantalla, otra persona debe saber qué datos introduce, por qué recibe un resultado y qué puede decidir con él; debe identificar asimismo qué corresponde a un modelo entrenado y qué es una referencia estadística.

---

### Evidencia y archivos para esta entrega

- Imagen principal: [`assets/04_mockup_laboratorio_ia.png`](./assets/04_mockup_laboratorio_ia.png).
- Esquema de flujo: [`assets/04_flujo_usuario.png`](./assets/04_flujo_usuario.png).
- Versión editable del mockup: [`assets/04_mockup_laboratorio_ia.html`](./assets/04_mockup_laboratorio_ia.html).
- Documentación relacionada: [Entrega 02](./02_datos_y_preparacion.md) y [Entrega 03](./03_Machine_Learning.md).

> Documento preparado para la **Entrega 04 — Diseño del frontal y experiencia de usuario**. El mockup es una propuesta conceptual basada en la interfaz del repositorio; no sustituye las capturas de las pantallas ejecutándose ni una auditoría de accesibilidad.
