import type {
  ContextualMetric,
  DataClassCode,
  DataClassDefinition,
  VulnerabilityDimension,
  CausalRelation,
  SolutionMatrixItem,
  PrioritizationCriterion,
  TocStage,
  StrategicObjective,
  NavItem,
} from './types';

export const NAV_ITEMS: NavItem[] = [
  { id: 'resumen', index: '01', label: 'Resumen ejecutivo', group: 'Marco estratégico' },
  { id: 'vulnerabilidad', index: '02', label: 'Análisis de vulnerabilidad', group: 'Diagnóstico y contexto' },
  { id: 'diagnostico', index: '03', label: 'Árbol de problemas', group: 'Diagnóstico y contexto' },
  { id: 'poblacion', index: '04', label: 'Población y priorización', group: 'Diagnóstico y contexto' },
  { id: 'mapa', index: '05', label: 'Mapa territorial', group: 'Diagnóstico y contexto' },
  { id: 'teoria-cambio', index: '06', label: 'Teoría del cambio', group: 'Estrategia y operación' },
  { id: 'poa', index: '07', label: 'Plan operativo anual', group: 'Estrategia y operación' },
  { id: 'presupuesto', index: '08', label: 'Presupuesto financiero', group: 'Recursos y financiamiento' },
  { id: 'procuracion', index: '09', label: 'Procuración de fondos', group: 'Recursos y financiamiento' },
  { id: 'meal', index: '10', label: 'Sistema MEAL', group: 'Control y gobernanza' },
  { id: 'riesgos', index: '11', label: 'Riesgos y estrés', group: 'Control y gobernanza' },
  { id: 'gobernanza', index: '12', label: 'Gobernanza institucional', group: 'Control y gobernanza' },
  { id: 'hallazgos', index: '13', label: 'Hallazgos y recomendaciones', group: 'Calidad y síntesis' },
  { id: 'calidad', index: '14', label: 'Metodología e inconsistencias', group: 'Calidad y síntesis' },
];

export const DATA_CLASS_DEFINITIONS: Record<DataClassCode, DataClassDefinition> = {
  A: {
    code: 'A',
    label: 'A · Dato contextual publicado por organismos',
    shortLabel: 'Tipo A · Contextual',
    description: 'Cifras publicadas por agencias internacionales (UNICEF, OCHA, ECW) sobre el contexto general de Gaza. No equivalen a población beneficiaria ni a resultados de Continuidad Educativa.',
    textColorClass: 'text-petrol-700',
  },
  B: {
    code: 'B',
    label: 'B · Información del diagnóstico ABP 2',
    shortLabel: 'Tipo B · Diagnóstico ABP 2',
    description: 'Análisis causal, criterios de priorización, estructuras de gobernanza y marcos metodológicos definidos en el documento rector ABP 2.',
    textColorClass: 'text-navy-900',
  },
  C: {
    code: 'C',
    label: 'C · Meta operativa de planeación',
    shortLabel: 'Tipo C · Meta operativa',
    description: 'Valores preliminares fijados para 2027, 2028 y 2029. No representan resultados ejecutados ni logros confirmados.',
    textColorClass: 'text-alert-low',
  },
  D: {
    code: 'D',
    label: 'D · Proyección financiera',
    shortLabel: 'Tipo D · Proyección',
    description: 'Escenario presupuestario y cartera objetivo académica de procuración de fondos (USD). No constituye compromisos firmados ni subvenciones aprobadas.',
    textColorClass: 'text-alert-moderate',
  },
  E: {
    code: 'E',
    label: 'E · Dato real de seguimiento',
    shortLabel: 'Tipo E · Resultado real',
    description: 'Evidencia verificada de ejecución en campo o ingresos efectivamente recibidos. Al ser una planeación académica, todos los valores se encuentran pendientes de registro.',
    textColorClass: 'text-ink-700',
  },
  F: {
    code: 'F',
    label: 'F · Supuesto de simulación hipotética',
    shortLabel: 'Tipo F · Hipotético',
    description: 'Cálculo derivado de escenarios de estrés o parámetros ajustados por el usuario. No altera los datos fuente ni las metas base.',
    textColorClass: 'text-alert-high',
  },
};

export const PROJECT_PROFILE = {
  name: 'Continuidad Educativa',
  nature: 'Organización ficticia — Proyecto académico de planeación',
  location: 'Franja de Gaza, Palestina',
  targetPopulation: 'Niñas y niños palestinos de 5 a 11 años afectados por el conflicto',
  period: 'Enero 2027 – Diciembre 2029 (3 años)',
  centralProblem:
    'La interrupción de la continuidad educativa y el acceso insuficiente a oportunidades de aprendizaje seguras, inclusivas y pertinentes para niñas y niños palestinos de 5 a 11 años afectados por el conflicto.',
  generalObjective:
    'Mejorar la identificación, vinculación y continuidad educativa de niñas y niños de 5 a 11 años que enfrentan barreras de acceso, mediante evaluación de necesidades, mapeo de servicios, apoyo complementario documentado y seguimiento periódico en coordinación con actores existentes.',
  fundraisingObjective:
    'Diseñar e implementar una estrategia de procuración de fondos durante tres años que permita recaudar 1,350,000 USD mediante una cartera diversificada de donantes institucionales, aportaciones individuales recurrentes y campañas de captación.',
  mission:
    'Contribuir a la continuidad educativa de niñas y niños palestinos de 5 a 11 años afectados por el conflicto mediante la identificación de barreras, la vinculación con oportunidades educativas disponibles, el apoyo complementario para la recuperación de aprendizajes y el seguimiento de sus trayectorias, en coordinación con los actores existentes y bajo principios de protección, inclusión y rendición de cuentas.',
  vision:
    'Al finalizar tres años, ser una organización de referencia complementaria en la identificación y seguimiento de brechas de continuidad educativa, con procedimientos verificables, alianzas activas, mecanismos de protección y un modelo de intervención adaptable a las necesidades y condiciones de seguridad.',
  academicCredits: {
    institution: 'Universidad José Vasconcelos de Oaxaca',
    course: 'Organizaciones no gubernamentales · Relaciones Internacionales',
    author: 'Valeria Regis Rodríguez',
    advisor: 'Lcdo. Hiram Yauri Rodríguez Hernández',
  },
  valueModelSteps: [
    'Identificar',
    'Evaluar',
    'Vincular',
    'Apoyar',
    'Dar seguimiento',
  ],
  institutionalValues: [
    { value: 'Dignidad humana', application: 'Tratar a niñas, niños y familias con respeto, sin estigmatización ni discriminación.' },
    { value: 'Interés superior de la niñez', application: 'Priorizar seguridad, bienestar, privacidad y necesidades de los menores en las decisiones.' },
    { value: 'Inclusión y equidad', application: 'Identificar barreras de acceso y evitar criterios discriminatorios.' },
    { value: 'Transparencia', application: 'Documentar criterios de selección, uso de recursos, resultados y decisiones.' },
    { value: 'Rendición de cuentas', application: 'Ofrecer canales accesibles para quejas y comunicar qué acciones se adoptaron.' },
    { value: 'Colaboración', application: 'Coordinarse con actores existentes y evitar duplicar servicios.' },
    { value: 'Aprendizaje', application: 'Modificar las actividades cuando los datos indiquen que no son pertinentes o eficaces.' },
    { value: 'Integridad', application: 'Declarar conflictos de interés y separar funciones incompatibles.' },
  ],
};

export const CONTEXTUAL_METRICS_2026: ContextualMetric[] = [
  {
    id: 'ctx-unicef-700k',
    indicator: 'Niñas, niños y adolescentes que perdieron casi tres años de educación presencial formal',
    valueLabel: '700,000',
    numericValue: 700000,
    unit: 'personas (4–17 años)',
    scope: 'Contexto general Franja de Gaza (NO exclusivo de 5–11 años)',
    source: 'UNICEF',
    period: '2026 (ABP 2 precisa actualización del 30 de abril de 2026)',
    dataClass: 'A',
  },
  {
    id: 'ctx-unicef-420k',
    indicator: 'Niñas y niños sin acceso a aprendizaje presencial',
    valueLabel: '420,000',
    numericValue: 420000,
    unit: 'personas (contexto general)',
    scope: 'Contexto general Franja de Gaza',
    source: 'UNICEF',
    period: '2026',
    dataClass: 'A',
  },
  {
    id: 'ctx-ocha-200k',
    indicator: 'Niñas y niños sin acceso a una forma estructurada de aprendizaje',
    valueLabel: '200,000',
    numericValue: 200000,
    unit: 'personas (contexto general)',
    scope: 'Contexto general Franja de Gaza',
    source: 'OCHA',
    period: 'Septiembre de 2026',
    dataClass: 'A',
  },
  {
    id: 'ctx-ocha-flash-pf',
    indicator: 'Financiamiento recibido por el sector educativo dentro del Flash Appeal 2026',
    valueLabel: '13%',
    numericValue: 13,
    unit: '% de recursos requeridos',
    scope: 'Sector educativo Flash Appeal (Plan PF)',
    source: 'OCHA (vía Plan PF)',
    period: 'Septiembre de 2026',
    dataClass: 'A',
    hasInconsistency: true,
    inconsistencyRef: 'INC-01',
    note: 'El anexo de procuración en ABP 2 (p.53) reporta 14.5% con base en monitoreo de septiembre de 2026. Ver Registro de inconsistencias.',
  },
  {
    id: 'ctx-ocha-flash-abp',
    indicator: 'Financiamiento recibido y brecha financiera del sector educativo (anexo ABP 2)',
    valueLabel: '14.5% · 169 M USD brecha',
    numericValue: 14.5,
    unit: '% cubierto / M USD brecha',
    scope: 'Sector educativo Flash Appeal (anexo ABP 2, p.53)',
    source: 'OCHA (vía ABP 2 anexo)',
    period: 'Septiembre de 2026',
    dataClass: 'A',
    hasInconsistency: true,
    inconsistencyRef: 'INC-01',
    note: 'Difiere del 13% citado en Plan PF (p.2–3). Se mantienen ambas cifras para revisión.',
  },
  {
    id: 'ctx-ecw-3m',
    indicator: 'Inversión de emergencia anunciada para educación palestina (lesiones, discapacidad o sin cuidado parental)',
    valueLabel: '3,000,000 USD',
    numericValue: 3000000,
    unit: 'USD',
    scope: 'Anuncio específico de emergencia en Palestina',
    source: 'Education Cannot Wait',
    period: '24 de septiembre de 2026',
    dataClass: 'A',
    hasInconsistency: true,
    inconsistencyRef: 'INC-05',
    note: 'El anexo de ABP 2 (p.56) refiere además una inversión activa cercana a 10 M USD vigente hasta enero de 2027.',
  },
];

export const VULNERABILITY_DIMENSIONS: VulnerabilityDimension[] = [
  {
    id: 'dim-acceso',
    number: '01',
    title: 'Acceso a oportunidades educativas',
    evidenceNature: 'Mixta (contextual parcial y cualitativa)',
    description:
      'Evalúa la existencia real de oportunidades de aprendizaje presenciales o estructuradas para la niñez afectada, distinguiendo el contexto general publicado de la población objetivo de 5 a 11 años.',
    indicators: [
      'Niñas, niños y adolescentes sin educación presencial formal (UNICEF, contexto 4–17 años).',
      'Niñas y niños sin acceso a aprendizaje presencial (UNICEF).',
      'Niñas y niños sin acceso a aprendizaje estructurado (OCHA).',
      'Acceso confirmado tras canalización (indicador operativo pendiente de línea base).',
    ],
    documentedData: [
      '700,000 personas (4–17 años) perdieron casi tres años de educación presencial formal (UNICEF, 2026).',
      '420,000 sin aprendizaje presencial (UNICEF, 2026) y 200,000 sin aprendizaje estructurado (OCHA, sep. 2026).',
    ],
    gaps: [
      'No existe desagregación oficial exclusiva para el rango de 5 a 11 años en los documentos del proyecto.',
      'No se cuenta con línea base local de cupos disponibles ni de listas de espera.',
    ],
    projectImplications: [
      'Establecer registro mínimo propio en T1 del Año 1 antes de fijar cobertura definitiva.',
      'Separar referencias emitidas de accesos efectivamente confirmados (OE2).',
    ],
    pendingData: [
      'Número verificable de niñas y niños de 5 a 11 años fuera de programas en la localidad de piloto.',
      'Capacidad de recepción y requisitos de inscripción de los servicios activos.',
    ],
    sourceRef: 'Plan PF p.2–3 · ABP 2 p.2–4, p.16, p.53',
    dataClass: 'A',
    coverageScoreNote: 'Cualitativa / Contextual parcial (sin índice cuantitativo compuesto)',
    hasContextualQuantitative: true,
  },
  {
    id: 'dim-continuidad',
    number: '02',
    title: 'Continuidad y permanencia educativa',
    evidenceNature: 'Cualitativa documentada',
    description:
      'Analiza la estabilidad de la asistencia y la pérdida de seguimiento entre una oportunidad educativa y otra, especialmente ante interrupciones repetidas.',
    indicators: [
      'Participación educativa regular durante un periodo comparable (meta preliminar: 70%, sujeta a validación).',
      'Porcentaje de seguimientos completados conforme a protocolo (meta propuesta: ≥90%).',
      'Mejora entre evaluación inicial y posterior comparable (sin meta numérica aún).',
    ],
    documentedData: [
      'El diagnóstico advierte interrupción prolongada de la continuidad educativa por desplazamiento repetido y pérdida de contacto.',
      'La cifra preliminar de 70% para participación regular es un punto de partida para discusión, no una garantía ni línea base.',
    ],
    gaps: [
      'No se ha definido aún el periodo exacto de observación (p. ej., 8 semanas se cita solo como ejemplo).',
      'Falta distinguir entre abandono por barreras económicas, desplazamiento o cierre del servicio.',
    ],
    projectImplications: [
      'Implementar seguimiento periódico transversal desde el Año 1.',
      'No equiparar sesiones impartidas (300/600/900) con evidencia de aprendizaje.',
    ],
    pendingData: [
      'Definición operativa validada de “participación regular” y método de verificación seguro.',
      'Tasa de retención y causas documentadas de interrupción durante el piloto.',
    ],
    sourceRef: 'ABP 2 p.2–3, p.16–17, p.33–35',
    dataClass: 'B',
    coverageScoreNote: 'Sin datos cuantitativos de línea base (pendiente de levantamiento T1)',
    hasContextualQuantitative: false,
  },
  {
    id: 'dim-barreras',
    number: '03',
    title: 'Barreras de acceso',
    evidenceNature: 'Cualitativa documentada',
    description:
      'Identifica los obstáculos físicos, de seguridad, económicos, de discapacidad, estrés o desinformación que impiden participar en servicios educativos existentes.',
    indicators: [
      'Porcentaje de participantes con barreras de acceso documentadas.',
      'Distribución por tipo de barrera (seguridad, movilidad, costos, discapacidad, desinformación).',
    ],
    documentedData: [
      'El ABP 2 identifica inseguridad, restricciones de movilidad, dificultades económicas, estrés/afectaciones psicosociales y desconocimiento de la oferta.',
      'Criterio 3 de priorización focaliza participantes con barreras documentadas sin alternativa adecuada.',
    ],
    gaps: [
      'Sin datos desagregados por sexo, discapacidad o barrera específica en la población objetivo.',
      'Ausencia de mapeo sobre accesibilidad física de espacios educativos disponibles.',
    ],
    projectImplications: [
      'Aplicar evaluación educativa inicial individual (OE1) y criterios de no discriminación.',
      'Recopilar desagregación por discapacidad y sexo solo cuando sea seguro y proporcional.',
    ],
    pendingData: [
      'Inventario de barreras locales reportadas por familias.',
      'Prevalencia de necesidades de adaptación para niñez con discapacidad o lesiones.',
    ],
    sourceRef: 'ABP 2 p.2–4, p.9, p.36 · Plan PF p.2',
    dataClass: 'B',
    coverageScoreNote: 'Evidencia cualitativa (sin porcentajes por tipo de barrera)',
    hasContextualQuantitative: false,
  },
  {
    id: 'dim-servicios',
    number: '04',
    title: 'Disponibilidad de servicios educativos',
    evidenceNature: 'Mixta (contextual parcial y cualitativa)',
    description:
      'Examina la suficiencia y cobertura de infraestructura, espacios seguros, programas de recuperación y financiamiento sectorial disponible.',
    indicators: [
      'Porcentaje de financiamiento recibido en el Flash Appeal 2026 (OCHA).',
      'Brecha financiera sectorial reportada (anexo ABP 2).',
      'Directorio operativo de servicios verificados y rutas vigentes.',
    ],
    documentedData: [
      'Destrucción e inaccesibilidad de espacios educativos y limitaciones de recursos humanos y materiales.',
      'Financiamiento sectorial limitado: 13% según Plan PF (p.3) vs. 14.5% y 169 M USD de brecha según anexo ABP 2 (p.53).',
      'ECW anunció 3 M USD (sep. 2026) y mantiene inversión activa citada en anexo ABP 2 (~10 M USD hasta ene. 2027).',
    ],
    gaps: [
      'Inexistencia de catastro actualizado de escuelas o espacios temporales operativos por localidad.',
      'Discrepancia documental entre el 13% y el 14.5% de cobertura financiera del Flash Appeal.',
    ],
    projectImplications: [
      'Actualizar el mapeo de servicios y verificar capacidad real en T1–T2 y trimestralmente.',
      'No duplicar funciones de UNICEF, UNRWA ni organizaciones locales existentes.',
    ],
    pendingData: [
      'Ubicación verificada, estado estructural y horarios de espacios socios.',
      'Disponibilidad de personal docente competente para recuperación del aprendizaje.',
    ],
    sourceRef: 'Plan PF p.2–3 · ABP 2 p.2–4, p.21, p.53, p.56',
    dataClass: 'A',
    coverageScoreNote: 'Financiamiento sectorial cuantificado (con inconsistencia INC-01); infraestructura cualitativa',
    hasContextualQuantitative: true,
  },
  {
    id: 'dim-materiales',
    number: '05',
    title: 'Necesidades de materiales y recursos',
    evidenceNature: 'Cualitativa documentada',
    description:
      'Analiza la insuficiencia de materiales básicos de aprendizaje y el riesgo de duplicación en la distribución de kits educativos.',
    indicators: [
      'Kits educativos entregados con necesidad documentada y sin duplicación (meta hasta 500 / 800 / 1,200).',
      'Porcentaje de entregas respaldadas por evaluación previa e inventario.',
    ],
    documentedData: [
      'El árbol de problemas vincula la falta de materiales con participación irregular y actividades incompletas.',
      'Tanto ABP 2 como Plan PF condicionan la entrega de kits a evaluación previa y ausencia de duplicación.',
    ],
    gaps: [
      'No existe cálculo de costo unitario comprobable de un kit educativo en los documentos.',
      'No se conoce la composición exacta ni los proveedores disponibles localmente.',
    ],
    projectImplications: [
      'No asociar montos de donación con “garantizar la educación de un niño” sin costos unitarios verificables (Plan PF p.6).',
      'Implementar control cruzado de inventario y entrega.',
    ],
    pendingData: [
      'Contenido mínimo por grupo de edad (5–11 años) y costo unitario real.',
      'Mapeo de otras organizaciones que entregan kits para evitar duplicaciones.',
    ],
    sourceRef: 'ABP 2 p.3–4, p.17, p.29, p.33 · Plan PF p.3, p.6',
    dataClass: 'B',
    coverageScoreNote: 'Cualitativa + metas operativas máximas (sin costo unitario real)',
    hasContextualQuantitative: false,
  },
  {
    id: 'dim-proteccion',
    number: '06',
    title: 'Protección y salvaguarda infantil',
    evidenceNature: 'Cualitativa documentada',
    description:
      'Valora los riesgos de protección, estrés, necesidad de derivaciones especializadas y la existencia de canales seguros, confidenciales e independientes de quejas.',
    indicators: [
      'Personal activo formado en salvaguarda antes del contacto autónomo (meta: 100%).',
      'Quejas con acuse dentro de 2 días hábiles (meta: ≥90%; salvaguarda: triage inmediato).',
      'Quejas respondidas en plazo según categoría (meta: ≥90% en quejas de servicio).',
    ],
    documentedData: [
      'Necesidades de protección o bienestar que superan la capacidad educativa y requieren derivación competente.',
      'Exigencia de independencia funcional del Responsable de Protección cuando una queja involucre a Dirección o Consejo.',
    ],
    gaps: [
      'No hay registros previos de incidentes ni capacidad instalada de servicios especializados receptores.',
      'Falta definir los idiomas, medios y formatos accesibles locales para el canal de quejas.',
    ],
    projectImplications: [
      'Aprobar protocolos de salvaguarda, datos, selección y quejas antes de iniciar actividades autónomas (T1 Año 1).',
      'Separar completamente la procuración de fondos de las decisiones de protección infantil.',
    ],
    pendingData: [
      'Rutas locales verificadas de protección infantil y salud mental / apoyo psicosocial.',
      'Validación comunitaria de accesibilidad de canales de retroalimentación.',
    ],
    sourceRef: 'ABP 2 p.3–4, p.34, p.37–40 · Plan PF p.10–11',
    dataClass: 'B',
    coverageScoreNote: 'Cualitativa / Normativa (metas de protocolo al 100%)',
    hasContextualQuantitative: false,
  },
  {
    id: 'dim-desplazamiento',
    number: '07',
    title: 'Desplazamiento y condiciones de seguridad',
    evidenceNature: 'Cualitativa documentada',
    description:
      'Considera el impacto del conflicto armado, las restricciones de movilidad y el desplazamiento constante sobre la seguridad operativa y el seguimiento de participantes.',
    indicators: [
      'Evaluaciones de seguridad vigentes previas a cada actividad (criterio de suspensión inmediata).',
      'Casos desplazados que requieren actualización segura de registro y reorientación.',
    ],
    documentedData: [
      'Identificado como causa estructural crítica (nivel de riesgo 25/25: Probabilidad 5 × Impacto 5).',
      'El desplazamiento repetido dificulta mantener información actualizada y provoca pérdida de continuidad.',
    ],
    gaps: [
      'No existen datos territoriales verificables de zonas seguras ni rutas operativas.',
      'No se cuantifica en los documentos el número de desplazamientos internos por familia.',
    ],
    projectImplications: [
      'Cualquier responsable designado puede suspender de inmediato actividades inseguras sin esperar autorización administrativa.',
      'Priorizar minimización de datos y no exponer a familias o personal con información geográfica sensible.',
    ],
    pendingData: [
      'Condiciones de seguridad vigentes por localidad antes de iniciar piloto.',
      'Protocolos seguros de contacto ante reubicaciones familiares.',
    ],
    sourceRef: 'ABP 2 p.2–4, p.43, p.46, p.49–50',
    dataClass: 'B',
    coverageScoreNote: 'Cualitativa y valoración interna de riesgo (25/25 crítico)',
    hasContextualQuantitative: false,
  },
  {
    id: 'dim-coordinacion',
    number: '08',
    title: 'Coordinación y servicios complementarios',
    evidenceNature: 'Cualitativa documentada',
    description:
      'Evalúa la articulación con actores educativos, humanitarios y comunitarios para evitar fragmentación, derivaciones fallidas y duplicación de apoyos.',
    indicators: [
      'Rutas de referencia activas y verificadas (directorio operativo consolidado en A3).',
      'Acuerdos vigentes y revisiones trimestrales de duplicaciones.',
    ],
    documentedData: [
      'Fragmentación de servicios identificada como causa directa: diferentes formularios, vacíos y duplicaciones.',
      'El proyecto declara explícitamente complementar a UNICEF y UNRWA sin sustituir sus funciones.',
    ],
    gaps: [
      'No existen acuerdos firmados ni protocolos de intercambio seguro de datos aprobados todavía.',
      'Falta confirmar elegibilidad y requisitos en UN Partner Portal o consorcios (ECW, OCHA oPt HF).',
    ],
    projectImplications: [
      'No improvisar intervenciones especializadas que superen la competencia técnica de la ONG.',
      'Formalizar criterios de derivación y protección de datos interinstitucionales desde el Año 1.',
    ],
    pendingData: [
      'Organizaciones socias con capacidad real para recibir referencias.',
      'Mecanismos de coordinación sectorial activos (p. ej., Clúster de Educación).',
    ],
    sourceRef: 'ABP 2 p.3–4, p.12, p.17 · Plan PF p.2, p.5',
    dataClass: 'B',
    coverageScoreNote: 'Cualitativa / Institucional (sin acuerdos aún suscritos)',
    hasContextualQuantitative: false,
  },
];

export const CAUSAL_RELATIONS: CausalRelation[] = [
  {
    id: 'cr-1',
    cause: 'Daños o inaccesibilidad de espacios educativos',
    category: 'estructural',
    contribution: 'Reduce drásticamente las oportunidades físicas y seguras disponibles para aprender.',
    observableConsequence: 'Menor acceso a clases o actividades educativas regulares.',
    solutionLink: 'Mapeo actualizado de servicios disponibles y orientación hacia alternativas seguras.',
    sourceRef: 'ABP 2, Tabla 1.3 (p.3)',
  },
  {
    id: 'cr-2',
    cause: 'Desplazamiento constante de las familias',
    category: 'estructural',
    contribution: 'Interrumpe la asistencia continua y dificulta mantener contacto o trazabilidad del caso.',
    observableConsequence: 'Pérdida de seguimiento e incorporación tardía o nula a nuevos servicios.',
    solutionLink: 'Registro mínimo protegido y seguimiento periódico de la participación educativa.',
    sourceRef: 'ABP 2, Tabla 1.3 (p.3)',
  },
  {
    id: 'cr-3',
    cause: 'Falta o insuficiencia de materiales de aprendizaje',
    category: 'directa',
    contribution: 'Limita la posibilidad real de participar en actividades educativas y completar tareas.',
    observableConsequence: 'Participación irregular o actividades incompletas.',
    solutionLink: 'Entrega de kits educativos únicamente cuando se confirme la necesidad y sin duplicación.',
    sourceRef: 'ABP 2, Tabla 1.3 (p.3)',
  },
  {
    id: 'cr-4',
    cause: 'Falta de información actualizada',
    category: 'directa',
    contribution: 'Dificulta identificar quién quedó fuera de los servicios y qué oferta educativa sigue activa.',
    observableConsequence: 'Niñas y niños sin vinculación adecuada con oportunidades disponibles.',
    solutionLink: 'Identificación activa, evaluación inicial y directorio operativo actualizado trimestralmente.',
    sourceRef: 'ABP 2, Tabla 1.3 (p.3)',
  },
  {
    id: 'cr-5',
    cause: 'Fragmentación de servicios y coordinación limitada',
    category: 'directa',
    contribution: 'Distintas organizaciones manejan información, requisitos y procesos de referencia incompatibles.',
    observableConsequence: 'Derivaciones fallidas, duplicación de apoyos o vacíos críticos de atención.',
    solutionLink: 'Coordinación interinstitucional, acuerdos de referencia y confirmación de acceso.',
    sourceRef: 'ABP 2, Tabla 1.3 (p.3)',
  },
  {
    id: 'cr-6',
    cause: 'Necesidades de protección, estrés o bienestar',
    category: 'directa',
    contribution: 'Afectan la estabilidad emocional y física requerida para participar y requieren atención especializada.',
    observableConsequence: 'Dificultades para sostener una trayectoria educativa estable o riesgo de exclusión.',
    solutionLink: 'Mecanismos seguros de retroalimentación, quejas, salvaguarda y canalización especializada.',
    sourceRef: 'ABP 2, Tabla 1.3 (p.3)',
  },
];

export const PROBLEM_TREE_EFFECTS = {
  direct: [
    'Menor participación en actividades educativas.',
    'Brechas de aprendizaje en habilidades básicas.',
    'Pérdida de seguimiento de niñas y niños desplazados.',
    'Dificultad para incorporarse a servicios educativos disponibles.',
  ],
  longTerm: [
    'Mayor rezago educativo acumulado.',
    'Pérdida de oportunidades de aprendizaje y desarrollo.',
    'Dificultades para continuar la trayectoria escolar.',
    'Riesgo elevado de desvinculación educativa permanente.',
  ],
};

export const SOLUTION_MEANS = [
  'Registro mínimo y evaluación educativa inicial.',
  'Mapeo actualizado de servicios y rutas de referencia.',
  'Entrega de materiales únicamente cuando se confirme la necesidad.',
  'Actividades de recuperación de aprendizajes con personal competente.',
  'Seguimiento periódico de la participación.',
  'Coordinación con organizaciones existentes.',
  'Mecanismos seguros de retroalimentación, quejas y protección.',
];

export const SOLUTION_MATRIX: SolutionMatrixItem[] = [
  {
    id: 'sol-1',
    solution: 'Identificar y evaluar a la niñez con barreras educativas',
    impact: 5,
    effort: 3,
    decision: 'Prioridad muy alta',
    rationale: 'Condición base para priorizar de manera justa y documentar la línea base (Año 1).',
  },
  {
    id: 'sol-2',
    solution: 'Mapear servicios y confirmar acceso después de una referencia',
    impact: 5,
    effort: 3,
    decision: 'Prioridad muy alta',
    rationale: 'Evita confundir referencias emitidas con acceso educativo real y reduce duplicaciones.',
  },
  {
    id: 'sol-3',
    solution: 'Establecer seguimiento educativo seguro',
    impact: 5,
    effort: 3,
    decision: 'Prioridad muy alta',
    rationale: 'Función transversal indispensable ante el desplazamiento continuo.',
  },
  {
    id: 'sol-4',
    solution: 'Entregar kits educativos según necesidad comprobada',
    impact: 4,
    effort: 2,
    decision: 'Prioridad alta',
    rationale: 'Complejidad logística relativamente menor si existe inventario y verificación de no duplicación.',
  },
  {
    id: 'sol-5',
    solution: 'Realizar recuperación de aprendizajes con personal competente',
    impact: 5,
    effort: 4,
    decision: 'Prioridad alta, condicionada a capacidad',
    rationale: 'Alto impacto potencial, pero exige docentes capacitados y evaluaciones comparables.',
  },
  {
    id: 'sol-6',
    solution: 'Fortalecer coordinación y acuerdos con otros actores',
    impact: 4,
    effort: 3,
    decision: 'Prioridad alta',
    rationale: 'Requisito para complementar a UNICEF, UNRWA y actores locales sin sustituirlos.',
  },
  {
    id: 'sol-7',
    solution: 'Ampliar a nuevas localidades',
    impact: 4,
    effort: 5,
    decision: 'Posponer hasta validar capacidad y seguridad',
    rationale: 'La expansión territorial no es un objetivo en sí mismo; requiere evidencia previa y seguridad.',
  },
];

export const PRIORITIZATION_CRITERIA: PrioritizationCriterion[] = [
  {
    order: 1,
    title: 'Sin participación en oportunidades educativas identificadas',
    detail: 'Niñas y niños de 5 a 11 años que no asisten actualmente a ninguna modalidad educativa formal o no formal verificada.',
    verification: 'Registro mínimo y contraste con el directorio operativo de servicios.',
    dataNeeded: 'Confirmación familiar voluntaria y verificación sin duplicación.',
  },
  {
    order: 2,
    title: 'Desplazados que han perdido continuidad o seguimiento',
    detail: 'Menores cuyo proceso educativo se interrumpió debido a reubicaciones y que carecen de seguimiento activo.',
    verification: 'Registro de interrupción educativa y pérdida de vínculo con el programa previo.',
    dataNeeded: 'Historial mínimo educativo (sin datos sensibles innecesarios).',
  },
  {
    order: 3,
    title: 'Barreras de acceso documentadas sin alternativa adecuada',
    detail: 'Participantes que enfrentan obstáculos concretos (seguridad, movilidad, discapacidad, costos o desinformación) sin servicio accesible.',
    verification: 'Evaluación educativa y de barreras inicial.',
    dataNeeded: 'Descripción operativa de la barrera y ajustes razonables requeridos.',
  },
  {
    order: 4,
    title: 'Necesidad de materiales educativos básicos sin duplicación',
    detail: 'Casos donde la carencia de insumos limita la participación y se verifica que no han recibido apoyo equivalente de otro actor.',
    verification: 'Cruce con registro de inventario y acuerdos de coordinación local.',
    dataNeeded: 'Evidencia de necesidad documentada antes de autorizar entrega de kit.',
  },
  {
    order: 5,
    title: 'Casos que requieren vinculación especializada',
    detail: 'Niñas y niños con necesidades de protección, salud mental o bienestar que exceden el ámbito educativo y demandan derivación competente.',
    verification: 'Triage confidencial del Responsable de Protección y ruta de referencia activa.',
    dataNeeded: 'Consentimiento autorizado y acceso restringido exclusivamente al equipo competente.',
  },
];

export const PRE_INTERVENTION_CHECKS = [
  'Qué servicios educativos están disponibles y en qué condiciones.',
  'Cuáles son los requisitos de acceso y la capacidad de recepción.',
  'Qué grupos están quedando fuera de los servicios.',
  'Si existe seguridad suficiente para realizar actividades.',
  'Qué organizaciones pueden recibir canalizaciones.',
  'Qué necesidades siguen sin respuesta y cuáles ya están cubiertas.',
];

export const TOC_CHAIN: TocStage[] = [
  {
    id: 'insumos',
    level: '1. Insumos',
    description: 'Financiamiento, personal competente, materiales educativos, alianzas interinstitucionales y sistemas seguros de información.',
    evidenceExample: 'Presupuesto aprobado, contratos, inventarios, manuales y acuerdos de colaboración.',
    strategicLinks: ['OI1', 'OI2', 'OI5'],
  },
  {
    id: 'actividades',
    level: '2. Actividades',
    description: 'Mapeo de servicios, registro mínimo, evaluación inicial de barreras, vinculación educativa, sesiones de recuperación, entrega de materiales y seguimiento periódico.',
    evidenceExample: 'Planes de trabajo trimestrales, registros de actividad y listas de sesión.',
    strategicLinks: ['OE1', 'OE2', 'OE3', 'OE4', 'OE5'],
  },
  {
    id: 'productos',
    level: '3. Productos',
    description: 'Evaluaciones completadas, referencias verificadas, kits pertinentes entregados y sesiones documentadas.',
    evidenceExample: 'Base de seguimiento protegida e informes de actividad auditables.',
    strategicLinks: ['OE1', 'OE4', 'OI3'],
  },
  {
    id: 'resultados',
    level: '4. Resultados (corto y mediano plazo)',
    description: 'Mayor acceso confirmado a opciones educativas pertinentes y progreso documentado en habilidades básicas durante el periodo observado.',
    evidenceExample: 'Confirmación de acceso posterior a la referencia y evaluaciones iniciales/posteriores comparables.',
    strategicLinks: ['OE2', 'OE3', 'OE4'],
  },
  {
    id: 'impacto',
    level: '5. Contribución al impacto',
    description: 'Menores barreras a la continuidad del derecho a la educación de la niñez palestina de 5 a 11 años afectada por el conflicto.',
    evidenceExample: 'Tendencias observadas y evidencia contextual, sin atribuir todo el cambio a la ONG.',
    strategicLinks: ['OE1', 'OE2', 'OE3', 'OE4', 'OE5'],
  },
];

export const INTERVENTION_PROCESS_STEPS = [
  { step: '1', label: 'Identificación', detail: 'Detección de niñas y niños de 5 a 11 años fuera de oportunidades o desplazados.' },
  { step: '2', label: 'Evaluación', detail: 'Análisis individual de necesidades educativas, barreras y condiciones de protección.' },
  { step: '3', label: 'Mapeo de servicios', detail: 'Verificación actualizada de espacios activos, cupos y criterios de recepción.' },
  { step: '4', label: 'Análisis de brechas', detail: 'Contraste entre la necesidad detectada y la oferta disponible sin duplicar.' },
  { step: '5', label: 'Vinculación', detail: 'Referencia formal y confirmación efectiva de acceso al servicio.' },
  { step: '6', label: 'Apoyo complementario', detail: 'Kits o recuperación educativa únicamente cuando exista brecha documentada.' },
  { step: '7', label: 'Seguimiento y evaluación', detail: 'Contacto periódico seguro, medición de progreso y mejora continua.' },
];

export const TOC_ASSUMPTIONS = [
  'Que existan condiciones mínimas de seguridad para realizar las actividades.',
  'Que haya servicios educativos disponibles o aliados con capacidad de recibir referencias.',
  'Que las familias puedan participar voluntariamente y de forma segura.',
  'Que los materiales puedan llegar sin crear riesgos adicionales.',
  'Que exista personal competente para las actividades propuestas.',
  'Que la información se gestione de forma segura y solo se comparta con autorización y finalidad legítima.',
];

export const STRATEGIC_OBJECTIVES: StrategicObjective[] = [
  {
    code: 'OE1',
    type: 'externo',
    objective: 'Identificar y evaluar necesidades de niñas y niños de 5 a 11 años con interrupción educativa.',
    expectedResult: 'Población priorizada y barreras documentadas.',
    primaryIndicator: 'Niñas y niños únicos identificados / Evaluaciones completas',
    baseline: 'Establecer en T1 (evaluaciones T1–T2)',
    targetY1: '500 identificados / 400 evaluaciones',
    targetY2: '800 / 650 (acumulado)',
    targetY3: '1,200 / 1,000 (acumulado)',
  },
  {
    code: 'OE2',
    type: 'externo',
    objective: 'Facilitar la vinculación con oportunidades educativas adecuadas y disponibles.',
    expectedResult: 'Referencias con acceso confirmado, no solo emitidas.',
    primaryIndicator: 'Porcentaje de canalizaciones con acceso confirmado',
    baseline: 'Establecer al iniciar seguimiento',
    targetY1: 'Fijar tras línea base',
    targetY2: 'Mejorar según Año 1',
    targetY3: 'Mantener mejora documentada',
  },
  {
    code: 'OE3',
    type: 'externo',
    objective: 'Favorecer la recuperación de aprendizajes básicos cuando exista una brecha y capacidad técnica.',
    expectedResult: 'Participantes con progreso documentado mediante evaluaciones comparables.',
    primaryIndicator: 'Porcentaje con mejora entre evaluación inicial y posterior',
    baseline: 'Evaluación inicial',
    targetY1: 'Definir tras el piloto',
    targetY2: 'Revisar según calidad y capacidad',
    targetY3: 'Consolidar resultados verificables',
  },
  {
    code: 'OE4',
    type: 'externo',
    objective: 'Apoyar la continuidad educativa mediante materiales pertinentes y seguimiento.',
    expectedResult: 'Participantes que mantienen participación durante el periodo definido.',
    primaryIndicator: 'Participación regular / Kits con necesidad documentada',
    baseline: 'Establecer en T1 / Inventario inicial',
    targetY1: '70% preliminar / Hasta 500 kits',
    targetY2: 'Mantener o mejorar / Hasta 800 kits',
    targetY3: 'Mantener o mejorar / Hasta 1,200 kits',
  },
  {
    code: 'OE5',
    type: 'externo',
    objective: 'Fortalecer la coordinación con actores educativos, humanitarios y comunitarios.',
    expectedResult: 'Rutas de referencia vigentes y duplicaciones identificadas.',
    primaryIndicator: 'Rutas de referencia activas y verificadas',
    baseline: 'Mapeo inicial',
    targetY1: 'Directorio operativo',
    targetY2: 'Revisión y actualización periódica',
    targetY3: 'Red de referencia consolidada',
  },
  {
    code: 'OI1',
    type: 'interno',
    objective: 'Desarrollar capacidades del personal en educación en emergencias, protección infantil, gestión de datos y seguimiento.',
    expectedResult: 'Personal formado y funciones críticas cubiertas.',
  },
  {
    code: 'OI2',
    type: 'interno',
    objective: 'Estandarizar procesos de registro, evaluación, referencias, compras y seguimiento.',
    expectedResult: 'Procedimientos escritos, aplicados y revisados.',
  },
  {
    code: 'OI3',
    type: 'interno',
    objective: 'Instalar un sistema MEAL que conecte indicadores con decisiones.',
    expectedResult: 'Informes periódicos y decisiones documentadas.',
  },
  {
    code: 'OI4',
    type: 'interno',
    objective: 'Fortalecer la gobernanza, la transparencia y la gestión de conflictos de interés.',
    expectedResult: 'Autoridades diferenciadas y procedimientos de supervisión.',
  },
  {
    code: 'OI5',
    type: 'interno',
    objective: 'Mantener la continuidad de las funciones esenciales.',
    expectedResult: 'Suplencias, manuales y accesos autorizados disponibles.',
  },
];

export const YEAR1_PORTFOLIO = [
  { num: '01', name: 'Identificación y seguimiento', scope: 'Registro mínimo, evaluación de barreras y actualización de la situación educativa.' },
  { num: '02', name: 'Vinculación educativa', scope: 'Mapeo de servicios, orientación y confirmación efectiva de acceso.' },
  { num: '03', name: 'Apoyo educativo complementario', scope: 'Materiales y actividades de recuperación únicamente cuando se haya identificado una brecha.' },
  { num: '04', name: 'Calidad y protección', scope: 'Seguimiento, mecanismos de quejas, revisión de resultados y salvaguarda.' },
];
