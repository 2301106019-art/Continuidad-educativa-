import type { PoaActivity, OperationalTargetRow, MealIndicator } from './types';

export const POA_PHASES = [
  {
    year: '2027' as const,
    label: 'Año 1 (2027)',
    title: 'Establecimiento y piloto',
    objective:
      'Establecer las capacidades mínimas de Continuidad Educativa y ejecutar un piloto que permita identificar necesidades, evaluar barreras, vincular a niñas y niños con oportunidades educativas disponibles y comprobar la pertinencia de los apoyos complementarios.',
    closureCriterion:
      'No basta con alcanzar cifras de actividad. La revisión deberá determinar si los registros son confiables, las referencias se concretan, los materiales responden a necesidades reales, las actividades son pertinentes y existen condiciones para continuar.',
  },
  {
    year: '2028' as const,
    label: 'Año 2 (2028)',
    title: 'Consolidación y adaptación',
    objective:
      'Mejorar la pertinencia, calidad y continuidad de los apoyos a partir de la evidencia del primer año, fortaleciendo los componentes que hayan demostrado utilidad y corrigiendo aquellos que no estén respondiendo a las necesidades identificadas.',
    closureCriterion:
      'El Año 2 no implica ampliar automáticamente el programa. Las metas se revisarán después de la evaluación del Año 1 y de confirmar recursos, personal competente y seguridad.',
  },
  {
    year: '2029' as const,
    label: 'Año 3 (2029)',
    title: 'Sostenibilidad y consolidación',
    objective:
      'Consolidar las acciones que hayan demostrado pertinencia, mejorar la sostenibilidad de las alianzas y de los procesos internos y definir qué componentes pueden continuar con calidad, seguridad y recursos suficientes.',
    closureCriterion:
      'Evaluar eficacia, eficiencia, pertinencia y continuidad institucional con propuesta basada en evidencia y recursos disponibles.',
  },
];

export const OPERATIONAL_TARGETS: OperationalTargetRow[] = [
  {
    id: 'op-identificados',
    indicator: 'Niñas y niños identificados',
    unit: 'registros únicos',
    note: 'Cumplen criterios de selección y cuentan con registro mínimo protegido.',
    y1: 500,
    y2Incremental: 300,
    y2Cumulative: 800,
    y3Incremental: 400,
    y3Cumulative: 1200,
    abpWording: 'Hasta 500 / 800 acum. / 1,200 acum.',
    planPfWording: '500 / 800 / 1,200',
    dataClass: 'C',
  },
  {
    id: 'op-evaluados',
    indicator: 'Evaluaciones educativas completas',
    unit: 'evaluaciones',
    note: 'Instrumento educativo inicial y de barreras de acceso completado.',
    y1: 400,
    y2Incremental: 250,
    y2Cumulative: 650,
    y3Incremental: 350,
    y3Cumulative: 1000,
    abpWording: '400 / 650 acum. / 1,000 acum.',
    planPfWording: '400 / 650 / 1,000',
    dataClass: 'C',
  },
  {
    id: 'op-vinculaciones',
    indicator: 'Vinculaciones educativas facilitadas',
    unit: 'referencias facilitadas',
    note: 'ATENCIÓN: una referencia facilitada NO equivale a acceso confirmado. El acceso confirmado debe medirse por separado.',
    y1: 350,
    y2Incremental: 150,
    y2Cumulative: 500,
    y3Incremental: 250,
    y3Cumulative: 750,
    abpWording: 'Hasta 350 / Hasta 500 / Hasta 750',
    planPfWording: '350 / 500 / 750 (omite “Hasta”)',
    distinguishNote: 'Ver inconsistencia INC-06',
    dataClass: 'C',
  },
  {
    id: 'op-kits',
    indicator: 'Kits educativos entregados',
    unit: 'kits (máximo)',
    note: 'Únicamente cuando exista necesidad documentada y ausencia de duplicación.',
    y1: 500,
    y2Incremental: 300,
    y2Cumulative: 800,
    y3Incremental: 400,
    y3Cumulative: 1200,
    abpWording: 'Hasta 500 / Hasta 800 / Hasta 1,200',
    planPfWording: '500 / 800 / 1,200 (máximo, según necesidad)',
    dataClass: 'C',
  },
  {
    id: 'op-sesiones',
    indicator: 'Sesiones de recuperación / educativas',
    unit: 'sesiones',
    note: 'No se consideran por sí solas evidencia de aprendizaje; requieren evaluaciones de progreso.',
    y1: 300,
    y2Incremental: 300,
    y2Cumulative: 600,
    y3Incremental: 300,
    y3Cumulative: 900,
    abpWording: 'Sesiones educativas realizadas: 300 / 600 / 900',
    planPfWording: 'Sesiones de recuperación del aprendizaje: 300 / 600 / 900',
    distinguishNote: 'Ver inconsistencia INC-06',
    dataClass: 'C',
  },
];

export const POA_QUALITATIVE_TARGETS = [
  { year: '2027', item: 'Protocolos esenciales aprobados', detail: 'Protección, datos, selección, quejas y referencias antes de iniciar atención autónoma (T1).' },
  { year: '2027', item: 'Directorio de servicios y línea base', detail: '1 diagnóstico inicial, 2 actualizaciones (T3 y T4), 1 directorio operativo y tablero MEAL.' },
  { year: '2028', item: 'Revisión trimestral integral', detail: 'Rutas de referencia, calidad de datos, quejas, vacantes y ejecución presupuestaria.' },
  { year: '2028', item: 'Fortalecimiento de capacidades', detail: 'Cobertura aprobada de funciones críticas con titular y suplente.' },
  { year: '2029', item: 'Evaluación acumulada y sostenibilidad', detail: 'Informe de eficacia, eficiencia y pertinencia + plan de continuidad institucional.' },
];

export const POA_ACTIVITIES: PoaActivity[] = [
  // AÑO 1 - 2027
  { id: 'p1-1', year: '2027', activity: 'Diagnosticar necesidades, barreras y oferta educativa', period: 'T1; act. T3 y T4', quarters: { T1: 'Ejecución', T2: '—', T3: 'Actualización', T4: 'Actualización' }, owner: 'MEAL y Coordinación Educativa', verifiableProduct: 'Informe de diagnóstico y mapa de servicios', targetOrCriterion: '1 diagnóstico inicial y 2 actualizaciones', status: 'Planeado (sin iniciar)' },
  { id: 'p1-2', year: '2027', activity: 'Aprobar protocolos de protección, datos, selección y quejas', period: 'T1; rev. trimestral', quarters: { T1: 'Ejecución', T2: 'Ejecución', T3: 'Revisión', T4: 'Revisión' }, owner: 'Protección y MEAL', verifiableProduct: 'Protocolos aprobados y comunicados', targetOrCriterion: '100% antes de la atención', status: 'Planeado (sin iniciar)' },
  { id: 'p1-3', year: '2027', activity: 'Mapear y verificar servicios educativos y especializados', period: 'T1–T2; act. trimestral', quarters: { T1: 'Ejecución', T2: 'Ejecución', T3: 'Actualización', T4: 'Actualización' }, owner: 'Coordinación Educativa y Protección', verifiableProduct: 'Directorio de servicios y rutas de referencia', targetOrCriterion: '1 directorio operativo actualizado', status: 'Planeado (sin iniciar)' },
  { id: 'p1-4', year: '2027', activity: 'Identificar participantes y evaluar barreras', period: 'T2–T4', quarters: { T1: 'Preparación', T2: 'Ejecución', T3: 'Ejecución', T4: 'Ejecución' }, owner: 'Equipo comunitario y MEAL', verifiableProduct: 'Registros mínimos y evaluaciones', targetOrCriterion: 'Hasta 500 identificados y 400 evaluados', status: 'Planeado (sin iniciar)' },
  { id: 'p1-5', year: '2027', activity: 'Establecer acuerdos de referencia', period: 'T1–T4', quarters: { T1: 'Preparación', T2: 'Ejecución', T3: 'Ejecución', T4: 'Ejecución' }, owner: 'Coordinación Educativa', verifiableProduct: 'Acuerdos y criterios de derivación documentados', targetOrCriterion: 'Rutas verificadas según disponibilidad', status: 'Planeado (sin iniciar)' },
  { id: 'p1-6', year: '2027', activity: 'Entregar materiales según necesidad comprobada', period: 'T2–T4', quarters: { T1: 'Preparación', T2: 'Ejecución', T3: 'Ejecución', T4: 'Ejecución' }, owner: 'Logística y Coordinación Educativa', verifiableProduct: 'Inventario y registro de entrega', targetOrCriterion: 'Hasta 500 kits', status: 'Planeado (sin iniciar)' },
  { id: 'p1-7', year: '2027', activity: 'Realizar actividades de recuperación de aprendizajes', period: 'T2–T4 (según cap.)', quarters: { T1: 'Diseño', T2: 'Piloto', T3: 'Ejecución', T4: 'Ejecución' }, owner: 'Coordinación Educativa', verifiableProduct: 'Planes y registros de sesión', targetOrCriterion: '300 sesiones', status: 'Planeado (sin iniciar)' },
  { id: 'p1-8', year: '2027', activity: 'Dar seguimiento a casos y referencias', period: 'T2–T4', quarters: { T1: 'Ejecución', T2: 'Ejecución', T3: 'Ejecución', T4: 'Ejecución' }, owner: 'Equipo comunitario y MEAL', verifiableProduct: 'Registros de seguimiento y acceso confirmado', targetOrCriterion: 'Conforme al calendario de cada caso', status: 'Planeado (sin iniciar)' },
  { id: 'p1-9', year: '2027', activity: 'Implementar el canal de quejas y retroalimentación', period: 'Desde T1', quarters: { T1: 'Ejecución', T2: 'Ejecución', T3: 'Ejecución', T4: 'Ejecución' }, owner: 'Responsable de Protección independiente', verifiableProduct: 'Registro confidencial y reportes agregados', targetOrCriterion: 'Canal disponible y plazos definidos', status: 'Planeado (sin iniciar)' },
  { id: 'p1-10', year: '2027', activity: 'Realizar revisión trimestral y evaluación anual', period: 'T1–T4', quarters: { T1: '—', T2: '—', T3: 'Rev. preliminar', T4: 'Evaluación anual' }, owner: 'MEAL y Dirección', verifiableProduct: 'Informes y decisiones documentadas', targetOrCriterion: '4 revisiones trimestrales y 1 evaluación anual', status: 'Planeado (sin iniciar)' },

  // AÑO 2 - 2028
  { id: 'p2-1', year: '2028', activity: 'Actualizar el diagnóstico y revisar resultados del Año 1', period: 'T1', quarters: { T1: 'Ejecución', T2: '—', T3: '—', T4: '—' }, owner: 'MEAL y Coordinación Educativa', verifiableProduct: 'Informe de aprendizaje y brechas', targetOrCriterion: '1 revisión anual validada', status: 'Planeado (sin iniciar)' },
  { id: 'p2-2', year: '2028', activity: 'Ajustar el diseño de actividades', period: 'T1–T2', quarters: { T1: 'Ejecución', T2: 'Ejecución', T3: '—', T4: '—' }, owner: 'Coordinación Educativa', verifiableProduct: 'Plan operativo revisado', targetOrCriterion: 'Ajustes justificados con evidencia', status: 'Planeado (sin iniciar)' },
  { id: 'p2-3', year: '2028', activity: 'Incorporar nuevos participantes', period: 'T1–T4', quarters: { T1: 'Ejecución', T2: 'Ejecución', T3: 'Ejecución', T4: 'Ejecución' }, owner: 'Equipo comunitario y MEAL', verifiableProduct: 'Registros verificados', targetOrCriterion: 'Hasta 300 adicionales (acum. 800)', status: 'Planeado (sin iniciar)' },
  { id: 'p2-4', year: '2028', activity: 'Completar nuevas evaluaciones educativas', period: 'T1–T4', quarters: { T1: 'Ejecución', T2: 'Ejecución', T3: 'Ejecución', T4: 'Ejecución' }, owner: 'Coordinación Educativa y MEAL', verifiableProduct: 'Evaluaciones documentadas', targetOrCriterion: 'Hasta 250 adicionales (acum. 650)', status: 'Planeado (sin iniciar)' },
  { id: 'p2-5', year: '2028', activity: 'Mejorar las rutas de referencia', period: 'T1–T4', quarters: { T1: 'Revisión', T2: 'Revisión', T3: 'Revisión', T4: 'Revisión' }, owner: 'Coordinación Educativa', verifiableProduct: 'Directorio y registro de acceso', targetOrCriterion: 'Hasta 150 vinculaciones adicionales', status: 'Planeado (sin iniciar)' },
  { id: 'p2-6', year: '2028', activity: 'Entregar kits según necesidad', period: 'T1–T4', quarters: { T1: 'Ejecución', T2: 'Ejecución', T3: 'Ejecución', T4: 'Ejecución' }, owner: 'Logística', verifiableProduct: 'Registros e inventario', targetOrCriterion: 'Hasta 300 adicionales (acum. 800)', status: 'Planeado (sin iniciar)' },
  { id: 'p2-7', year: '2028', activity: 'Realizar recuperación educativa', period: 'T1–T4 (según cap.)', quarters: { T1: 'Ejecución', T2: 'Ejecución', T3: 'Ejecución', T4: 'Ejecución' }, owner: 'Coordinación Educativa', verifiableProduct: 'Sesiones y evaluaciones', targetOrCriterion: '300 sesiones adicionales (acum. 600)', status: 'Planeado (sin iniciar)' },
  { id: 'p2-8', year: '2028', activity: 'Mejorar el seguimiento', period: 'T1–T4', quarters: { T1: 'Ejecución', T2: 'Ejecución', T3: 'Ejecución', T4: 'Ejecución' }, owner: 'Equipo comunitario y MEAL', verifiableProduct: 'Reportes de continuidad', targetOrCriterion: 'Según protocolo y capacidad', status: 'Planeado (sin iniciar)' },
  { id: 'p2-9', year: '2028', activity: 'Revisar capacidades y formación', period: 'T1–T4', quarters: { T1: 'Ejecución', T2: 'Revisión', T3: 'Revisión', T4: 'Revisión' }, owner: 'Dirección y Protección', verifiableProduct: 'Matriz de competencias', targetOrCriterion: 'Funciones críticas con cobertura aprobada', status: 'Planeado (sin iniciar)' },
  { id: 'p2-10', year: '2028', activity: 'Evaluar resultados y preparar el Año 3', period: 'T4', quarters: { T1: '—', T2: '—', T3: '—', T4: 'Evaluación anual' }, owner: 'MEAL, Dirección y Consejo', verifiableProduct: 'Evaluación anual y propuesta de POA', targetOrCriterion: '1 evaluación y 1 propuesta de plan', status: 'Planeado (sin iniciar)' },

  // AÑO 3 - 2029
  { id: 'p3-1', year: '2029', activity: 'Actualizar diagnóstico y análisis de brechas', period: 'T1', quarters: { T1: 'Ejecución', T2: '—', T3: '—', T4: '—' }, owner: 'MEAL y Coordinación Educativa', verifiableProduct: 'Diagnóstico actualizado', targetOrCriterion: '1 actualización', status: 'Planeado (sin iniciar)' },
  { id: 'p3-2', year: '2029', activity: 'Identificar participantes adicionales', period: 'T1–T4', quarters: { T1: 'Ejecución', T2: 'Ejecución', T3: 'Ejecución', T4: 'Ejecución' }, owner: 'Equipo comunitario y MEAL', verifiableProduct: 'Registros verificados', targetOrCriterion: 'Hasta 400 adicionales (acum. 1,200)', status: 'Planeado (sin iniciar)' },
  { id: 'p3-3', year: '2029', activity: 'Completar evaluaciones educativas', period: 'T1–T4', quarters: { T1: 'Ejecución', T2: 'Ejecución', T3: 'Ejecución', T4: 'Ejecución' }, owner: 'Coordinación Educativa', verifiableProduct: 'Evaluaciones documentadas', targetOrCriterion: 'Hasta 350 adicionales (acum. 1,000)', status: 'Planeado (sin iniciar)' },
  { id: 'p3-4', year: '2029', activity: 'Mantener y mejorar referencias', period: 'T1–T4', quarters: { T1: 'Ejecución', T2: 'Ejecución', T3: 'Ejecución', T4: 'Ejecución' }, owner: 'Coordinación Educativa', verifiableProduct: 'Accesos confirmados y rutas vigentes', targetOrCriterion: 'Hasta 250 vinculaciones adicionales', status: 'Planeado (sin iniciar)' },
  { id: 'p3-5', year: '2029', activity: 'Entregar materiales', period: 'T1–T4', quarters: { T1: 'Ejecución', T2: 'Ejecución', T3: 'Ejecución', T4: 'Ejecución' }, owner: 'Logística', verifiableProduct: 'Registros de entrega', targetOrCriterion: 'Hasta 400 kits adicionales (acum. 1,200)', status: 'Planeado (sin iniciar)' },
  { id: 'p3-6', year: '2029', activity: 'Realizar sesiones educativas', period: 'T1–T4', quarters: { T1: 'Ejecución', T2: 'Ejecución', T3: 'Ejecución', T4: 'Ejecución' }, owner: 'Coordinación Educativa', verifiableProduct: 'Sesiones documentadas', targetOrCriterion: '300 sesiones adicionales (acum. 900)', status: 'Planeado (sin iniciar)' },
  { id: 'p3-7', year: '2029', activity: 'Evaluar resultados y costos', period: 'T2–T4', quarters: { T1: '—', T2: 'Ejecución', T3: 'Ejecución', T4: 'Ejecución' }, owner: 'MEAL y Administración', verifiableProduct: 'Informe de eficacia, eficiencia y pertinencia', targetOrCriterion: '1 evaluación de resultados', status: 'Planeado (sin iniciar)' },
  { id: 'p3-8', year: '2029', activity: 'Consolidar alianzas', period: 'T1–T4', quarters: { T1: 'Ejecución', T2: 'Ejecución', T3: 'Ejecución', T4: 'Ejecución' }, owner: 'Dirección y Coordinación Educativa', verifiableProduct: 'Acuerdos actualizados', targetOrCriterion: 'Revisión de acuerdos vigentes', status: 'Planeado (sin iniciar)' },
  { id: 'p3-9', year: '2029', activity: 'Actualizar manuales y plan de continuidad', period: 'T2–T4', quarters: { T1: '—', T2: 'Ejecución', T3: 'Ejecución', T4: 'Ejecución' }, owner: 'Dirección, Consejo y responsables', verifiableProduct: 'Procedimientos y suplencias documentados', targetOrCriterion: 'Funciones críticas con respaldo', status: 'Planeado (sin iniciar)' },
  { id: 'p3-10', year: '2029', activity: 'Preparar la siguiente etapa institucional', period: 'T4', quarters: { T1: '—', T2: '—', T3: '—', T4: 'Ejecución' }, owner: 'Consejo y Dirección', verifiableProduct: 'Plan de sostenibilidad', targetOrCriterion: 'Propuesta basada en evidencia y recursos', status: 'Planeado (sin iniciar)' },
];

export const ADAPTIVE_THRESHOLDS = [
  { signal: 'Acceso confirmado tras canalización', threshold: 'Menos del 60% durante dos periodos de revisión (tras línea base)', action: 'Revisar servicios, criterios de referencia y barreras de acceso.' },
  { signal: 'Calidad de datos', threshold: 'Más del 10% de registros incompletos o inconsistentes en la muestra', action: 'Corregir datos, investigar causas y pausar reportes no fiables.' },
  { signal: 'Ejecución presupuestaria', threshold: 'Desviación superior a 15 puntos respecto de la previsión revisada', action: 'Revisar caja, obligaciones y metas; documentar ajustes.' },
  { signal: 'Vacantes críticas', threshold: 'Una función esencial sin titular ni suplente funcional', action: 'No ampliar actividades dependientes; activar cobertura.' },
  { signal: 'Problemas de pertinencia', threshold: 'Quejas recurrentes o evidencia de que el servicio no responde a necesidades', action: 'Consultar a la población y adaptar o pausar el componente.' },
  { signal: 'Riesgo de seguridad', threshold: 'Cambio que comprometa la participación o la operación segura', action: 'Suspender la actividad afectada hasta revisar condiciones (sin esperar umbral estadístico).' },
];

export const MEAL_INDICATORS: MealIndicator[] = [
  // Programa (ABP 2, p.32-35)
  {
    id: 'm-1', domain: 'Programa', indicatorType: 'Producto', indicator: 'Niñas y niños identificados',
    definitionAndFormula: 'Número de personas únicas que cumplen criterios y cuentan con registro mínimo.',
    baseline: 'Pendiente de levantamiento', targetY1: '500', targetY2: '800 acum.', targetY3: '1,200 acum.',
    frequency: 'Mensual', source: 'Registro protegido', owner: 'MEAL y equipo comunitario',
    resultStatus: 'Sin ejecutar (planeación)', deviationRule: 'Analizar acceso, criterios y seguridad', correctiveAction: 'Ajustar alcance o verificación en terreno',
  },
  {
    id: 'm-2', domain: 'Programa', indicatorType: 'Producto', indicator: 'Evaluaciones completas',
    definitionAndFormula: '(Evaluaciones completas ÷ participantes elegibles identificados) × 100.',
    baseline: 'Pendiente de levantamiento', targetY1: '400', targetY2: '650 acum.', targetY3: '1,000 acum.',
    frequency: 'Mensual', source: 'Instrumento educativo', owner: 'Coordinación Educativa y MEAL',
    resultStatus: 'Sin ejecutar (planeación)', deviationRule: 'Revisar capacidad técnica o desplazamiento', correctiveAction: 'Reforzar equipo evaluador y priorizar rezagos',
  },
  {
    id: 'm-3', domain: 'Programa', indicatorType: 'Resultado', indicator: 'Acceso confirmado tras canalización',
    definitionAndFormula: '(Participantes con acceso confirmado ÷ participantes canalizados) × 100.',
    baseline: 'Pendiente de levantamiento', targetY1: 'Fijar tras línea base', targetY2: 'Mejorar s/ A1', targetY3: 'Mantener mejora',
    frequency: 'Mensual', source: 'Registro de referencia y confirmación', owner: 'Coordinación Educativa',
    resultStatus: 'Sin ejecutar (planeación)', deviationRule: 'Alerta si < 60% durante 2 periodos', correctiveAction: 'Revisar servicios, cupos, criterios y barreras',
  },
  {
    id: 'm-4', domain: 'Programa', indicatorType: 'Resultado', indicator: 'Participación educativa regular',
    definitionAndFormula: '(Elegibles con participación regular en periodo definido ÷ elegibles con seguimiento) × 100.',
    baseline: 'Pendiente de levantamiento', targetY1: '70% preliminar', targetY2: 'Mantener/mejorar', targetY3: 'Mantener/mejorar',
    frequency: 'Trimestral', source: 'Registros y seguimiento', owner: 'MEAL',
    resultStatus: 'Sin ejecutar (planeación)', deviationRule: 'Sujeto a validar periodo comparable', correctiveAction: 'Analizar causas de interrupción familiar o del servicio',
  },
  {
    id: 'm-5', domain: 'Programa', indicatorType: 'Resultado', indicator: 'Mejora en habilidades básicas',
    definitionAndFormula: '(Participantes con mejora entre evaluación inicial y posterior ÷ participantes con ambas) × 100.',
    baseline: 'Pendiente de levantamiento', targetY1: 'Definir tras piloto', targetY2: 'Revisar s/ calidad', targetY3: 'Consolidar',
    frequency: 'Trimestral', source: 'Instrumentos por edad y nivel', owner: 'Coordinación Educativa y MEAL',
    resultStatus: 'Sin ejecutar (planeación)', deviationRule: 'No confundir sesiones realizadas con aprendizaje', correctiveAction: 'Adaptar metodología o reforzar capacitación docente',
  },
  {
    id: 'm-6', domain: 'Programa', indicatorType: 'Producto', indicator: 'Kits pertinentes entregados',
    definitionAndFormula: 'Número de kits entregados con necesidad documentada y registro de entrega sin duplicación.',
    baseline: 'Pendiente de levantamiento', targetY1: 'Hasta 500', targetY2: 'Hasta 800 acum.', targetY3: 'Hasta 1,200 acum.',
    frequency: 'Mensual', source: 'Inventario y registro', owner: 'Logística',
    resultStatus: 'Sin ejecutar (planeación)', deviationRule: 'Verificar retrasos de suministro o duplicación', correctiveAction: 'Recalibrar compras o coordinar entregas con aliados',
  },
  {
    id: 'm-7', domain: 'Programa', indicatorType: 'Actividad', indicator: 'Sesiones educativas / de recuperación realizadas',
    definitionAndFormula: 'Número de sesiones impartidas y documentadas conforme al plan aprobado.',
    baseline: 'Pendiente de levantamiento', targetY1: '300', targetY2: '600 acum.', targetY3: '900 acum.',
    frequency: 'Mensual', source: 'Planes y registros de sesión', owner: 'Coordinación Educativa',
    resultStatus: 'Sin ejecutar (planeación)', deviationRule: 'Revisar seguridad, personal o espacios', correctiveAction: 'Reprogramar o suspender si existe riesgo',
  },
  {
    id: 'm-8', domain: 'Programa', indicatorType: 'Calidad', indicator: 'Seguimientos completados',
    definitionAndFormula: '(Participantes con seguimiento según protocolo ÷ participantes que requerían seguimiento) × 100.',
    baseline: 'Pendiente de levantamiento', targetY1: '≥90% propuesto', targetY2: '≥90% propuesto', targetY3: '≥90% propuesto',
    frequency: 'Mensual', source: 'Sistema de seguimiento', owner: 'Equipo comunitario y MEAL',
    resultStatus: 'Sin ejecutar (planeación)', deviationRule: 'Previa validación de capacidad operativa', correctiveAction: 'Ajustar frecuencia o canales seguros de contacto',
  },
  {
    id: 'm-9', domain: 'Programa', indicatorType: 'Calidad', indicator: 'Quejas con acuse oportuno',
    definitionAndFormula: '(Quejas con acuse en ≤2 días hábiles ÷ quejas recibidas con respuesta segura) × 100.',
    baseline: 'Pendiente de levantamiento', targetY1: '≥90% (salvaguarda inmediato)', targetY2: '≥90%', targetY3: '≥90%',
    frequency: 'Mensual', source: 'Registro confidencial', owner: 'Punto focal independiente',
    resultStatus: 'Sin ejecutar (planeación)', deviationRule: 'Salvaguarda nunca espera plazo estándar', correctiveAction: 'Activar triage inmediato y revisar accesibilidad',
  },
  {
    id: 'm-10', domain: 'Programa', indicatorType: 'Calidad', indicator: 'Quejas respondidas en plazo',
    definitionAndFormula: '(Quejas respondidas dentro del plazo de su categoría ÷ quejas cuyo plazo vence) × 100.',
    baseline: 'Pendiente de levantamiento', targetY1: '≥90% (servicio)', targetY2: '≥90%', targetY3: '≥90%',
    frequency: 'Mensual / Trimestral', source: 'Registro confidencial', owner: 'Punto focal independiente',
    resultStatus: 'Sin ejecutar (planeación)', deviationRule: 'Escalar casos vencidos o sensibles', correctiveAction: 'Revisar carga del punto focal y medidas correctivas',
  },
  {
    id: 'm-11', domain: 'Programa', indicatorType: 'Calidad', indicator: 'Personal formado en salvaguarda',
    definitionAndFormula: '(Personal activo que completó formación ÷ personal activo) × 100.',
    baseline: 'Pendiente de levantamiento', targetY1: '100% previo al contacto', targetY2: '100%', targetY3: '100%',
    frequency: 'Mensual', source: 'Registros de formación', owner: 'Protección',
    resultStatus: 'Sin ejecutar (planeación)', deviationRule: 'Cero tolerancia sin formación', correctiveAction: 'Impedir contacto autónomo hasta certificación',
  },
  {
    id: 'm-12', domain: 'Programa', indicatorType: 'Calidad', indicator: 'Cobertura de puestos críticos',
    definitionAndFormula: 'Número de puestos críticos sin titular ni suplente funcional.',
    baseline: 'Pendiente de levantamiento', targetY1: '0 sin cobertura', targetY2: '0', targetY3: '0',
    frequency: 'Mensual', source: 'Matriz de puestos', owner: 'Dirección y Consejo',
    resultStatus: 'Sin ejecutar (planeación)', deviationRule: 'Alerta ante 1 función sin cobertura', correctiveAction: 'No ampliar actividades y activar suplencia',
  },
  {
    id: 'm-13', domain: 'Programa', indicatorType: 'Calidad', indicator: 'Calidad de datos',
    definitionAndFormula: '(Expedientes completos y consistentes en muestra ÷ expedientes revisados) × 100.',
    baseline: 'Pendiente de levantamiento', targetY1: '≥90% propuesto', targetY2: '≥90%', targetY3: '≥90%',
    frequency: 'Mensual', source: 'Auditoría muestral', owner: 'MEAL',
    resultStatus: 'Sin ejecutar (planeación)', deviationRule: 'Alerta si >10% incompletos/inconsistentes', correctiveAction: 'Pausar reportes no fiables y depurar registros',
  },
  {
    id: 'm-14', domain: 'Programa', indicatorType: 'Calidad', indicator: 'Ejecución presupuestaria',
    definitionAndFormula: '(Gasto real ÷ presupuesto disponible actualizado) × 100, junto con avance físico.',
    baseline: 'Pendiente de levantamiento', targetY1: 'En previsión (±15 pts)', targetY2: 'En previsión', targetY3: 'En previsión',
    frequency: 'Mensual', source: 'Registros financieros', owner: 'Administración',
    resultStatus: 'Sin ejecutar (planeación)', deviationRule: 'Alerta si desviación >15 puntos', correctiveAction: 'Revisar liquidez, obligaciones y metas',
  },
  // Procuración (Plan PF, p.9-10)
  {
    id: 'pf-1', domain: 'Procuración', indicatorType: 'Resultado', indicator: 'Recaudación total anual (USD)',
    definitionAndFormula: 'Cumplimiento = (Ingresos reales ÷ meta de ingresos) × 100.',
    baseline: 'Pendiente de levantamiento', targetY1: '420,000 USD', targetY2: '450,000 USD', targetY3: '480,000 USD',
    frequency: 'Mensual', source: 'Conciliación bancaria y registro de ingresos', owner: 'Procuración / Finanzas',
    resultStatus: 'Por registrar', deviationRule: 'Revisar retrasos de desembolso o brecha', correctiveAction: 'Activar contingencia o fuentes alternativas',
  },
  {
    id: 'pf-2', domain: 'Procuración', indicatorType: 'Resultado', indicator: 'Recaudación institucional (USD)',
    definitionAndFormula: 'Suma de convenios institucionales efectivamente recibidos.',
    baseline: 'Pendiente de levantamiento', targetY1: '315,000 USD', targetY2: '337,500 USD', targetY3: '360,000 USD',
    frequency: 'Mensual', source: 'Convenios firmados y comprobantes', owner: 'Dirección / Procuración',
    resultStatus: 'Por registrar', deviationRule: 'Revisar tasa de conversión de propuestas', correctiveAction: 'Reforzar cultivo y alianzas de consorcio',
  },
  {
    id: 'pf-3', domain: 'Procuración', indicatorType: 'Actividad', indicator: 'Convenios institucionales',
    definitionAndFormula: 'Número de convenios institucionales activos/formalizados en el año.',
    baseline: 'Pendiente de levantamiento', targetY1: '3 convenios', targetY2: '3 convenios', targetY3: '3 convenios',
    frequency: 'Anual', source: 'Archivo de convenios', owner: 'Dirección Ejecutiva',
    resultStatus: 'Por registrar', deviationRule: 'Contrastar con cartera de 6 grandes donantes (INC-07)', correctiveAction: 'Precisar si son convenios nuevos o activos totales',
  },
  {
    id: 'pf-4', domain: 'Procuración', indicatorType: 'Calidad', indicator: 'Retención de donantes individuales',
    definitionAndFormula: '(Donantes que continúan ÷ donantes elegibles del periodo anterior) × 100.',
    baseline: 'Pendiente de levantamiento', targetY1: '≥70%', targetY2: '≥70%', targetY3: '≥70%',
    frequency: 'Anual', source: 'Registro centralizado de donantes', owner: 'Procuración',
    resultStatus: 'Por registrar', deviationRule: 'Revisar causas de cancelación', correctiveAction: 'Reforzar boletín trimestral y campaña de agosto',
  },
  {
    id: 'pf-5', domain: 'Procuración', indicatorType: 'Calidad', indicator: 'Conversión de propuestas institucionales',
    definitionAndFormula: '(Propuestas aprobadas ÷ propuestas presentadas) × 100.',
    baseline: 'Pendiente de levantamiento', targetY1: '≥30%', targetY2: '≥30%', targetY3: '≥30%',
    frequency: 'Trimestral', source: 'Seguimiento de cartera', owner: 'Procuración',
    resultStatus: 'Por registrar', deviationRule: 'Evaluar pertinencia técnica y elegibilidad', correctiveAction: 'Ajustar propuestas o enfocar consorcios',
  },
  {
    id: 'pf-6', domain: 'Procuración', indicatorType: 'Calidad', indicator: 'Informes entregados en tiempo',
    definitionAndFormula: '(Informes entregados a tiempo ÷ informes programados) × 100.',
    baseline: 'Pendiente de levantamiento', targetY1: '100%', targetY2: '100%', targetY3: '100%',
    frequency: 'Trimestral', source: 'Calendario de reportes a donantes', owner: 'MEAL y Finanzas',
    resultStatus: 'Por registrar', deviationRule: 'Cero retrasos tolerados', correctiveAction: 'Alertas preventivas 15 días antes del cierre',
  },
  {
    id: 'pf-7', domain: 'Procuración', indicatorType: 'Calidad', indicator: 'Dependencia de una sola fuente',
    definitionAndFormula: '(Ingresos de la fuente ÷ ingresos totales) × 100.',
    baseline: 'Pendiente de levantamiento', targetY1: '≤40%', targetY2: '≤40%', targetY3: '≤40%',
    frequency: 'Anual', source: 'Estado financiero', owner: 'Finanzas y Consejo',
    resultStatus: 'Por registrar', deviationRule: 'ECW = 22.2%; canal grandes donantes = 75% (INC-08)', correctiveAction: 'Precisar umbral por institución individual vs. canal',
  },
];

export const COMPLAINT_MECHANISMS = [
  { category: 'Consulta o comentario', timeframe: 'Acuse en máx. 2 días hábiles (cuando sea posible)', owner: 'Punto focal de quejas', response: 'Información clara o canalización.' },
  { category: 'Queja sobre calidad o pertinencia', timeframe: 'Clasificación: 2 días · Análisis: 5 días · Plan de acción: 10 días', owner: 'Punto focal y MEAL (sin personal cuestionado)', response: 'Consulta comunitaria y ajuste del servicio.' },
  { category: 'Queja de salvaguarda o conducta indebida', timeframe: 'Triage inmediato', owner: 'Responsable independiente de Protección o instancia externa', response: 'Proteger a la persona afectada y activar protocolo.' },
  { category: 'Queja contra Dirección o Consejo', timeframe: 'Escalamiento directo', owner: 'Consejo sin conflicto o asesoría externa', response: 'Abstención de implicados y registro de medidas.' },
  { category: 'Queja colectiva', timeframe: 'Acuse seguro y comunicación del proceso', owner: 'Punto focal independiente y MEAL', response: 'Análisis agregado, consulta y revisión de pertinencia.' },
];

export const MONITORING_CALENDAR = [
  { frequency: 'Continua o inmediata', review: 'Incidentes de protección, quejas sensibles y riesgos de seguridad.', product: 'Registro restringido y activación del protocolo.', decision: 'Proteger, derivar, investigar independientemente o suspender.' },
  { frequency: 'Mensual', review: 'Registros, kits, sesiones, referencias, caja, personal y quejas.', product: 'Tablero mensual de indicadores.', decision: 'Corregir fallas y ajustar recursos.' },
  { frequency: 'Trimestral', review: 'Resultados, presupuesto, riesgos, participación comunitaria y calidad de datos.', product: 'Informe trimestral y matriz de decisiones.', decision: 'Repriorizar actividades y revisar metas.' },
  { frequency: 'Semestral', review: 'Pertinencia del programa y cambios en las necesidades.', product: 'Revisión participativa.', decision: 'Mantener, adaptar o cerrar componentes.' },
  { frequency: 'Anual', review: 'Eficacia, eficiencia, inclusión, salvaguarda, costos y gobernanza.', product: 'Evaluación anual y propuesta de POA.', decision: 'Aprobar plan y presupuesto del siguiente año.' },
];

export const DEVIATION_CAUSES = [
  'Inseguridad o restricciones de acceso.',
  'Cambios en el número de participantes elegibles.',
  'Falta de servicios que reciban canalizaciones.',
  'Problemas de pertinencia o diseño.',
  'Falta de personal o competencias.',
  'Retrasos en materiales o suministros.',
  'Registros incompletos.',
  'Cambios presupuestarios.',
  'Barreras reportadas por las familias.',
];

export const QUARTERLY_LEARNING_QUESTIONS = [
  '¿Qué funcionó y para quién?',
  '¿Quién quedó fuera y por qué?',
  '¿Qué evidencia contradice nuestras suposiciones?',
  '¿Qué decisión cambiaremos y cómo sabremos si funcionó?',
];
