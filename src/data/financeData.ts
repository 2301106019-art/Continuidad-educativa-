import type { DonorTarget, CampaignItem } from './types';

/**
 * Presupuesto de referencia del ABP 2 (p.19) expresado en 100 unidades relativas por año.
 * IMPORTANTE: NO convertir automáticamente a USD.
 */
export const ABP2_RELATIVE_BUDGET = [
  { id: 'rel-1', category: 'Actividades educativas, recuperación y materiales', units: 30, note: 'Incluye educación y materiales' },
  { id: 'rel-2', category: 'Personal, formación y supervisión', units: 25, note: 'Equipos técnicos, docentes y capacitación' },
  { id: 'rel-3', category: 'Identificación, seguimiento y sistema MEAL', units: 15, note: 'Registro, evaluaciones y monitoreo' },
  { id: 'rel-4', category: 'Protección infantil, salvaguarda y derivaciones', units: 10, note: 'Protocolos, quejas y canalización segura' },
  { id: 'rel-5', category: 'Coordinación comunitaria y alianzas', units: 8, note: 'Mapeo, redes de referencia y acuerdos' },
  { id: 'rel-6', category: 'Administración, logística y gestión financiera', units: 7, note: 'Controles, compras y auditoría' },
  { id: 'rel-7', category: 'Reserva operativa y continuidad', units: 5, note: 'Contingencias y continuidad esencial' },
];

/**
 * Proyección financiera anual del Plan de Procuración de Fondos (p.3, p.7, p.8–9).
 * Tipo D: Proyección académica (no compromisos firmados).
 */
export const FUNDRAISING_ANNUAL_TARGETS = [
  { year: '2027' as const, total: 420000, sharePercent: 31.1, majorDonors: 315000, individuals: 42000, campaigns: 63000, activeIndividualDonors: 175 },
  { year: '2028' as const, total: 450000, sharePercent: 33.3, majorDonors: 337500, individuals: 45000, campaigns: 67500, activeIndividualDonors: 188 },
  { year: '2029' as const, total: 480000, sharePercent: 35.6, majorDonors: 360000, individuals: 48000, campaigns: 72000, activeIndividualDonors: 200 },
];

/** Presupuesto financiero de ejecución en USD (Plan PF, Sec. 9, p.8) */
export const PF_USD_BUDGET = [
  {
    id: 'usd-edu',
    category: 'Servicios educativos y recuperación',
    y2027: 147000,
    y2028: 144000,
    y2029: 153600,
    total: 444600,
    percent: 32.9,
    justification: 'Apoyo escolar, recuperación de aprendizajes y espacios educativos seguros mediante personal competente.',
  },
  {
    id: 'usd-prot',
    category: 'Protección y salvaguarda infantil',
    y2027: 63000,
    y2028: 81000,
    y2029: 86400,
    total: 230400,
    percent: 17.1,
    justification: 'Protocolos de protección, prevención de riesgos, mecanismos de quejas y derivación a servicios especializados.',
  },
  {
    id: 'usd-mat',
    category: 'Materiales y logística',
    y2027: 84000,
    y2028: 72000,
    y2029: 72000,
    total: 228000,
    percent: 16.9,
    justification: 'Materiales didácticos, kits sujetos a evaluación de necesidades, almacenamiento y distribución.',
  },
  {
    id: 'usd-hr',
    category: 'Personal, capacitación y supervisión',
    y2027: 63000,
    y2028: 67500,
    y2029: 72000,
    total: 202500,
    percent: 15.0,
    justification: 'Coordinación, personal educativo, formación y supervisión técnica.',
  },
  {
    id: 'usd-meal',
    category: 'MEAL y rendición de cuentas',
    y2027: 42000,
    y2028: 54000,
    y2029: 57600,
    total: 153600,
    percent: 11.4,
    justification: 'Recopilación y análisis de datos, evaluaciones, seguimiento de indicadores y mecanismos de retroalimentación.',
  },
  {
    id: 'usd-cont',
    category: 'Continuidad operativa y contingencia',
    y2027: 21000,
    y2028: 31500,
    y2029: 38400,
    total: 90900,
    percent: 6.7,
    justification: 'Reserva para interrupciones operativas, variaciones de costos y necesidades imprevistas.',
  },
];

export const FUNDING_SOURCES_SUMMARY = [
  { id: 'src-major', source: 'Grandes donantes institucionales y privados', share: 75, total: 1012500, y2027: 315000, y2028: 337500, y2029: 360000 },
  { id: 'src-camp', source: 'Campañas de captación', share: 15, total: 202500, y2027: 63000, y2028: 67500, y2029: 72000 },
  { id: 'src-ind', source: 'Donantes individuales recurrentes', share: 10, total: 135000, y2027: 42000, y2028: 45000, y2029: 48000 },
];

export const DONOR_PORTFOLIO: DonorTarget[] = [
  {
    id: 'd-ecw',
    name: 'Education Cannot Wait',
    type: 'Multilateral / Fondo humanitario',
    y2027: 100000,
    y2028: 100000,
    y2029: 100000,
    total: 300000,
    sharePercent: 22.2,
    rationale: 'Fondo especializado en educación durante crisis; se contempla una alianza con una organización palestina elegible.',
    eligibilityNote: 'Cuenta con mecanismos y requisitos propios. La inclusión en esta cartera no significa convocatoria abierta ni selección.',
  },
  {
    id: 'd-ocha',
    name: 'OCHA oPt Humanitarian Fund',
    type: 'Multilateral / Fondo humanitario',
    y2027: 80000,
    y2028: 85000,
    y2029: 85000,
    total: 250000,
    sharePercent: 18.5,
    rationale: 'Mecanismo humanitario; se considera una vía de colaboración o subejecución sujeta a elegibilidad.',
    eligibilityNote: 'Exige registro en UN Partner Portal, evaluación técnica, financiera y de protección contra explotación y abuso.',
  },
  {
    id: 'd-qffd',
    name: 'Qatar Fund for Development',
    type: 'Cooperación bilateral',
    y2027: 45000,
    y2028: 50000,
    y2029: 55000,
    total: 150000,
    sharePercent: 11.1,
    rationale: 'Donante bilateral potencial para cooperación humanitaria y desarrollo.',
    eligibilityNote: 'Cartera objetivo académica; no existe compromiso confirmado.',
  },
  {
    id: 'd-eaa',
    name: 'Education Above All Foundation',
    type: 'Fundación privada',
    y2027: 45000,
    y2028: 50000,
    y2029: 55000,
    total: 150000,
    sharePercent: 11.1,
    rationale: 'Afinidad temática con acceso y continuidad educativa de niñas y niños vulnerables.',
    eligibilityNote: 'Disponibilidad de convocatoria y elegibilidad pendientes de verificación.',
  },
  {
    id: 'd-elerian',
    name: 'El-Erian Family Foundation',
    type: 'Fundación privada',
    y2027: 25000,
    y2028: 35000,
    y2029: 40000,
    total: 100000,
    sharePercent: 7.4,
    rationale: 'Fundación privada potencial con antecedentes de apoyo a iniciativas educativas en contextos de crisis.',
    eligibilityNote: 'Cartera objetivo académica (no aparece en la lista alterna del anexo ABP 2).',
  },
  {
    id: 'd-msft',
    name: 'Microsoft Philanthropies',
    type: 'Patrocinio corporativo',
    y2027: 20000,
    y2028: 17500,
    y2029: 25000,
    total: 62500,
    sharePercent: 4.6,
    rationale: 'Patrocinio corporativo hipotético para recursos tecnológicos, conectividad y apoyo educativo.',
    eligibilityNote: 'Cartera objetivo académica (no aparece en la lista alterna del anexo ABP 2).',
  },
];

export const BUYER_PERSONAS = [
  {
    id: 'bp-1',
    title: 'Donante institucional estratégico',
    profile: 'Fondos multilaterales, organismos internacionales y fundaciones dedicadas a educación en emergencias.',
    targetContribution: '100,000 – 300,000 USD',
    motivations: 'Resultados verificables, alcance, protección infantil, inclusión y continuidad de programas.',
    infoNeeds: 'Propuesta técnica, presupuesto detallado, indicadores SMART/MEAL, auditoría, políticas de salvaguarda y reportes.',
    keyMessage: 'Financiar educación segura, inclusiva y medible.',
    channels: 'Convocatorias, alianzas y propuestas.',
    contactFrequency: 'Mensual durante negociación; trimestral después del convenio.',
    priority: 'Financiamiento base',
  },
  {
    id: 'bp-2',
    title: 'Fundación privada o empresa socialmente responsable',
    profile: 'Fundaciones familiares, empresas y áreas de responsabilidad social corporativa.',
    targetContribution: '20,000 – 150,000 USD',
    motivations: 'Impacto social demostrable, reputación institucional y contribución a la educación infantil.',
    infoNeeds: 'Claridad sobre el uso de recursos, visibilidad responsable y resultados medibles.',
    keyMessage: 'Convertir recursos en resultados educativos verificables / Vincular RSE con continuidad educativa.',
    channels: 'Presentaciones, reuniones corporativas, convenios y patrocinios.',
    contactFrequency: 'Bimestral (fundación) / Mensual en campaña (empresa); trimestral durante apoyo.',
    priority: 'Campañas y alianzas',
  },
  {
    id: 'bp-3',
    title: 'Donante individual recurrente',
    profile: 'Personas de 20 a 55 años interesadas en derechos de la infancia, educación y ayuda humanitaria.',
    targetContribution: '10 – 100 USD mensuales (prom. implícito ~20 USD/mes)',
    motivations: 'Contribuir de manera constante, conocer el impacto de su donación y formar parte de una comunidad solidaria.',
    infoNeeds: 'Proceso sencillo, transparencia, actualizaciones y facilidad para modificar o cancelar la aportación.',
    keyMessage: 'Una aportación constante puede sostener oportunidades de aprendizaje.',
    channels: 'Redes sociales, correo electrónico y página de donación.',
    contactFrequency: 'Mensual y trimestral (boletín e informe).',
    priority: 'Ingreso recurrente',
  },
];

export const INDIVIDUAL_TIERS = [
  { tier: 'Amigo', monthlyUsd: 10, annualUsd: 120 },
  { tier: 'Aliado', monthlyUsd: 20, annualUsd: 240 },
  { tier: 'Protector', monthlyUsd: 50, annualUsd: 600 },
  { tier: 'Embajador', monthlyUsd: 100, annualUsd: 1200 },
];

export const CAMPAIGNS_DATA: CampaignItem[] = [
  { id: 'c-27-1', year: '2027', name: 'Volver a aprender', period: 'Marzo', audience: 'Personas donantes y comunidades educativas', targetUsd: 25000, message: 'El aprendizaje debe continuar incluso durante una emergencia.', channels: 'Redes sociales, correo, página de donación y aliados', indicators: 'Monto recaudado y nuevos donantes' },
  { id: 'c-27-2', year: '2027', name: 'Empresas por la educación', period: 'Junio', audience: 'Empresas y fundaciones privadas', targetUsd: 20000, message: 'Patrocinios empresariales para componentes del programa.', channels: 'Reuniones corporativas, presentaciones y propuestas', indicators: 'Empresas contactadas, convenios y monto recibido' },
  { id: 'c-27-3', year: '2027', name: 'Cierre solidario', period: 'Nov.–dic.', audience: 'Público general y donantes recurrentes', targetUsd: 18000, message: 'Atraer nuevos donantes y renovar aportaciones al final del año.', channels: 'Redes, boletines y difusión de resultados', indicators: 'Donaciones y porcentaje de donantes recurrentes' },
  { id: 'c-28-1', year: '2028', name: 'Aprender sin interrupciones', period: 'Marzo', audience: 'Personas donantes y organizaciones educativas', targetUsd: 25000, message: 'Financiar la continuidad educativa en el segundo año.', channels: 'Campaña digital, testimonios autorizados y boletines', indicators: 'Monto y aportaciones' },
  { id: 'c-28-2', year: '2028', name: 'Educación para todos', period: 'Junio', audience: 'Empresas, fundaciones y patrocinadores', targetUsd: 22500, message: 'Inclusión educativa, incluida la atención a niñas y niños con discapacidad.', channels: 'Propuestas institucionales', indicators: 'Patrocinios y recursos recibidos' },
  { id: 'c-28-3', year: '2028', name: 'Cierre solidario', period: 'Nov.–dic.', audience: 'Público general', targetUsd: 20000, message: 'Renovar aportaciones y sostener continuidad para el Año 3.', channels: 'Redes, boletines y difusión de resultados', indicators: 'Donaciones y retención' },
  { id: 'c-29-1', year: '2029', name: 'Continuidad que permanece', period: 'Marzo', audience: 'Grandes donantes y público general', targetUsd: 30000, message: 'Sostener actividades y fortalecer capacidades locales.', channels: 'Eventos, alianzas y campañas digitales', indicators: 'Monto recaudado y compromisos renovados' },
  { id: 'c-29-2', year: '2029', name: 'Donación duplicada', period: 'Junio', audience: 'Empresas patrocinadoras y personas donantes', targetUsd: 22000, message: 'Igualación de aportaciones individuales hasta un límite preestablecido.', channels: 'Alianzas corporativas y medios digitales', indicators: 'Monto igualado, número de donantes y patrocinador' },
  { id: 'c-29-3', year: '2029', name: 'Un futuro para aprender', period: 'Nov.–dic.', audience: 'Donantes individuales y aliados', targetUsd: 20000, message: 'Cerrar el tercer año con recursos para continuidad educativa.', channels: 'Comunicación digital, correo y alianzas', indicators: 'Monto recaudado y donantes retenidos' },
];

export const DONOR_FUNNEL_STAGES = [
  { id: 'f1', step: '1', name: 'Atracción', detail: 'Conocimiento de Continuidad Educativa mediante redes sociales, campañas, eventos o recomendaciones.', metricNote: 'Indicador por implementar al iniciar operación' },
  { id: 'f2', step: '2', name: 'Interés', detail: 'Consulta de la problemática, el proyecto, las metas y los resultados esperados.', metricNote: 'Sin tasas históricas aún' },
  { id: 'f3', step: '3', name: 'Calificación', detail: 'Identificación de capacidad de aportación, intereses, requisitos y afinidad con el proyecto.', metricNote: 'Revisar elegibilidad y conflictos de interés' },
  { id: 'f4', step: '4', name: 'Cultivo', detail: 'Envío de informes, reuniones, propuestas y evidencia de impacto protegida.', metricNote: 'Nunca publicar información identificable de menores' },
  { id: 'f5', step: '5', name: 'Solicitud', detail: 'Presentación de una cantidad específica y propuesta clara de financiamiento.', metricNote: 'Meta conversión institucional: ≥30%' },
  { id: 'f6', step: '6', name: 'Conversión', detail: 'Formalización de la donación, convenio o aportación recurrente.', metricNote: 'Registro documental y conciliación bancaria' },
  { id: 'f7', step: '7', name: 'Rendición de cuentas', detail: 'Confirmación, recibo cuando corresponda e información transparente sobre el uso de recursos.', metricNote: 'Meta entrega oportuna de informes: 100%' },
  { id: 'f8', step: '8', name: 'Retención y renovación', detail: 'Presentación de resultados periódicos, comunicación constante y solicitud de renovación o ampliación.', metricNote: 'Meta retención individual: ≥70% anual' },
];

export const DONOR_CALENDAR_2027 = [
  { month: 'Enero', major: 'Actualizar cartera y revisar acuerdos', individual: 'Actualizar base de donantes y enviar boletín anual', target2027: 35000, note: 'Seguimiento' },
  { month: 'Febrero', major: 'Presentar propuestas institucionales', individual: 'Difundir campaña de marzo', target2027: 35000, note: 'Seguimiento' },
  { month: 'Marzo', major: 'Reuniones de seguimiento y solicitudes', individual: 'Campaña principal del primer trimestre', target2027: 45000, note: 'Campaña 1' },
  { month: 'Abril', major: 'Seguimiento de propuestas y convenios', individual: 'Agradecimientos y reporte de campaña', target2027: 35000, note: 'Seguimiento' },
  { month: 'Mayo', major: 'Presentaciones a fundaciones y empresas', individual: 'Captación digital y programa mensual', target2027: 35000, note: 'Seguimiento' },
  { month: 'Junio', major: 'Solicitar patrocinios empresariales', individual: 'Campaña de empresas o patrocinio', target2027: 45000, note: 'Campaña 2' },
  { month: 'Julio', major: 'Informes semestrales y reuniones de avance', individual: 'Boletín de impacto y recuperación de donantes', target2027: 35000, note: 'Evaluación semestral' },
  { month: 'Agosto', major: 'Renovación y negociación de apoyos', individual: 'Campaña de retención', target2027: 30000, note: 'Retención' },
  { month: 'Septiembre', major: 'Presentar resultados y nuevas propuestas', individual: 'Campaña digital de sensibilización', target2027: 30000, note: 'Seguimiento' },
  { month: 'Octubre', major: 'Preparar propuestas del siguiente año', individual: 'Difundir campaña de cierre', target2027: 30000, note: 'Preparación de cierre' },
  { month: 'Noviembre', major: 'Solicitar renovaciones y patrocinios', individual: 'Iniciar campaña de cierre solidario', target2027: 30000, note: 'Campaña 3' },
  { month: 'Diciembre', major: 'Informe anual, agradecimientos y renovación', individual: 'Cierre de campaña y reporte anual', target2027: 35000, note: 'Cierre anual' },
];

export const OFFICIAL_STRESS_SCENARIO_40 = {
  description:
    'Escenario de estrés financiero oficial definido en Plan PF (Sec. 11, p.11): reducción del 40% sobre los recursos previstos de 2028 y 2029. Nota: el texto menciona “en el mes 18”, pero la tabla fuente calcula el 40% sobre 2028 completo (12 meses) y 2029 completo.',
  rows: [
    { period: '2028', original: 450000, reduction: 180000, remaining: 270000 },
    { period: '2029', original: 480000, reduction: 192000, remaining: 288000 },
    { period: 'Total 2028–2029', original: 930000, reduction: 372000, remaining: 558000 },
  ],
  measures: [
    'Priorizar actividades esenciales de protección infantil y continuidad educativa.',
    'Mantener salvaguarda, atención de quejas y protección de datos.',
    'Suspender temporalmente la expansión geográfica o el aumento de beneficiarios.',
    'Reprogramar gastos no esenciales y compras que no respondan a necesidades verificadas.',
    'Intensificar campañas de captación y solicitudes a fuentes alternativas.',
    'Negociar ajustes presupuestarios con donantes institucionales respetando cada convenio.',
    'Actualizar el registro de riesgos y comunicar los cambios de manera transparente.',
  ],
};
