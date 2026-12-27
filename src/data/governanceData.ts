import type { RiskItem, RaciRow, InconsistencyRecord } from './types';

export const RISK_MATRIX: RiskItem[] = [
  {
    id: 'r-1', risk: 'Inseguridad o pérdida de acceso', category: 'Seguridad / Acceso',
    probability: 5, impact: 5, score: 25, level: 'Crítico',
    preventiveControl: 'Evaluación de seguridad y criterios de suspensión.',
    response: 'Pausar o reubicar solo cuando sea seguro.', owner: 'Dirección y responsable de seguridad',
    reviewCycle: 'Trimestral / inmediata ante cambio', status: 'Evaluación académica inicial',
  },
  {
    id: 'r-2', risk: 'Reducción de financiamiento', category: 'Financiero',
    probability: 4, impact: 5, score: 20, level: 'Crítico',
    preventiveControl: 'Previsión de caja, diversificación y priorización presupuestaria.',
    response: 'Revisar recursos, renegociar metas y proteger funciones esenciales.', owner: 'Administración, Dirección y Consejo',
    reviewCycle: 'Trimestral', status: 'Evaluación académica inicial',
  },
  {
    id: 'r-3', risk: 'Falta de personal especializado', category: 'Personal / Operativo',
    probability: 4, impact: 4, score: 16, level: 'Crítico',
    preventiveControl: 'Mapa de competencias, contratación anticipada y lista de aliados.',
    response: 'No iniciar el componente sin capacidad; alianza o reducir alcance.', owner: 'Dirección / Coordinación Educativa',
    reviewCycle: 'Trimestral', status: 'Evaluación académica inicial',
  },
  {
    id: 'r-4', risk: 'Incidente de salvaguarda', category: 'Protección infantil',
    probability: 3, impact: 5, score: 15, level: 'Alto',
    preventiveControl: 'Selección de personal, formación, código de conducta y supervisión.',
    response: 'Proteger, activar triage e investigación independiente.', owner: 'Protección',
    reviewCycle: 'Continua / Trimestral', status: 'Evaluación académica inicial',
  },
  {
    id: 'r-5', risk: 'Queja colectiva sobre pertinencia o conducta', category: 'Protección / Institucional',
    probability: 3, impact: 5, score: 15, level: 'Alto',
    preventiveControl: 'Participación comunitaria, canal de quejas accesible y supervisión.',
    response: 'Proteger contra represalias, investigar y revisar el servicio.', owner: 'Punto focal independiente y MEAL',
    reviewCycle: 'Continua / Trimestral', status: 'Evaluación académica inicial',
  },
  {
    id: 'r-6', risk: 'Pérdida o filtración de datos', category: 'Información y datos',
    probability: 3, impact: 5, score: 15, level: 'Alto',
    preventiveControl: 'Minimización de datos, accesos restringidos y respaldos.',
    response: 'Contener el incidente, evaluar consecuencias y corregir.', owner: 'MEAL y Protección',
    reviewCycle: 'Trimestral', status: 'Evaluación académica inicial',
  },
  {
    id: 'r-7', risk: 'Salida súbita de persona clave', category: 'Personal / Institucional',
    probability: 3, impact: 4, score: 12, level: 'Alto',
    preventiveControl: 'Suplencias, manuales, delegación y formación cruzada.',
    response: 'Activar sucesión y limitar autorizaciones temporales.', owner: 'Consejo',
    reviewCycle: 'Trimestral', status: 'Evaluación académica inicial',
  },
  {
    id: 'r-8', risk: 'Duplicación de servicios', category: 'Coordinación',
    probability: 3, impact: 4, score: 12, level: 'Alto',
    preventiveControl: 'Mapeo y coordinación frecuentes.',
    response: 'Revisar referencias y rediseñar el portafolio.', owner: 'Coordinación Educativa',
    reviewCycle: 'Trimestral', status: 'Evaluación académica inicial',
  },
  {
    id: 'r-9', risk: 'Datos incompletos o indicadores poco fiables', category: 'Información y datos',
    probability: 3, impact: 3, score: 9, level: 'Moderado',
    preventiveControl: 'Diccionario de indicadores y revisión de calidad.',
    response: 'Auditar una muestra, corregir y documentar limitaciones.', owner: 'MEAL',
    reviewCycle: 'Mensual / Trimestral', status: 'Evaluación académica inicial',
  },
];

export const GOVERNANCE_ROLES = [
  {
    body: 'Consejo Directivo',
    responsibilities: 'Aprobar misión, estrategia, presupuesto y POA; nombrar y evaluar a la Dirección; supervisar riesgos, auditoría, salvaguarda y continuidad; resolver conflictos de interés; aprobar cambios estratégicos y sucesión.',
    limits: 'No debe gestionar la operación diaria ni intervenir en investigaciones cuando exista conflicto de interés.',
  },
  {
    body: 'Dirección Ejecutiva',
    responsibilities: 'Ejecutar la estrategia; gestionar equipo y alianzas; autorizar gastos dentro de los límites aprobados; revisar resultados y liquidez; activar medidas de continuidad; informar al Consejo.',
    limits: 'No puede aprobar su propia excepción por conflicto de interés ni investigar quejas que le involucren.',
  },
  {
    body: 'Coordinación Educativa',
    responsibilities: 'Diseñar actividades, verificar la pertinencia pedagógica, mapear servicios, gestionar referencias y dar seguimiento.',
    limits: 'No debe considerar exitosa una referencia solo porque fue emitida.',
  },
  {
    body: 'Protección y Salvaguarda',
    responsibilities: 'Prevenir incidentes, recibir y clasificar quejas, proteger a las personas afectadas, derivar y supervisar el seguimiento.',
    limits: 'No debe compartir información sensible con personas no autorizadas ni dejar la investigación en manos de la persona señalada. Independencia funcional ante quejas contra Dirección o Consejo.',
  },
  {
    body: 'MEAL y Datos',
    responsibilities: 'Definir indicadores, verificar calidad de datos, analizar desviaciones, facilitar aprendizaje y preparar informes.',
    limits: 'No debe alterar datos para cumplir metas ni asumir en solitario investigaciones sensibles.',
  },
  {
    body: 'Administración y Logística',
    responsibilities: 'Gestionar presupuesto, compras, inventario, pagos, proveedores y previsión de caja.',
    limits: 'No debe controlar sin revisión todas las etapas de una compra o pago.',
  },
];

export const RACI_MATRIX: RaciRow[] = [
  { decision: 'Misión y estrategia', consejo: 'A', direccion: 'R', educacion: 'C', proteccion: 'C', meal: 'C', administracion: 'I' },
  { decision: 'Presupuesto anual', consejo: 'A', direccion: 'R', educacion: 'C', proteccion: 'C', meal: 'C', administracion: 'R/C' },
  { decision: 'POA dentro del presupuesto aprobado', consejo: 'I', direccion: 'A', educacion: 'R', proteccion: 'C', meal: 'C', administracion: 'C' },
  { decision: 'Cambio sustantivo de metas o territorio', consejo: 'A', direccion: 'R', educacion: 'C', proteccion: 'C', meal: 'C', administracion: 'C' },
  { decision: 'Registro y evaluación educativa', consejo: 'I', direccion: 'A', educacion: 'R', proteccion: 'C', meal: 'R', administracion: 'I' },
  { decision: 'Derivación de protección', consejo: 'I', direccion: 'I', educacion: 'C', proteccion: 'A/R', meal: 'C', administracion: 'I' },
  { decision: 'Queja sobre personal operativo', consejo: 'I/C', direccion: 'I (si no implicada)', educacion: 'I', proteccion: 'A/R indep.', meal: 'C', administracion: 'I' },
  { decision: 'Queja contra Dirección o Consejo', consejo: 'A (sin conflicto)', direccion: '—', educacion: 'I', proteccion: 'R indep./ext.', meal: 'C', administracion: 'I' },
  { decision: 'Compras y selección de proveedor', consejo: 'I', direccion: 'A', educacion: 'C', proteccion: 'I', meal: 'I', administracion: 'R' },
  { decision: 'Recepción e inventario', consejo: 'I', direccion: 'A', educacion: 'C', proteccion: 'I', meal: 'C', administracion: 'R (verif. cruzada)' },
  { decision: 'Activación de continuidad', consejo: 'I/A s/ gravedad', direccion: 'A/R (si no impl.)', educacion: 'R (su área)', proteccion: 'R (protección)', meal: 'C', administracion: 'C' },
  { decision: 'Nombramiento de Dirección interina', consejo: 'A', direccion: '—', educacion: 'C', proteccion: 'C', meal: 'C', administracion: 'I' },
  { decision: 'Aceptación de fondos con condiciones sensibles', consejo: 'A', direccion: 'R', educacion: 'C', proteccion: 'C', meal: 'C', administracion: 'C' },
];

export const DECISION_RIGHTS = [
  { decision: 'Ajuste operativo menor dentro del POA y presupuesto', authority: 'Dirección Ejecutiva', escalation: 'Escalar si cambia el objetivo, la seguridad, el alcance o compromisos con donantes.' },
  { decision: 'Gasto dentro de límites aprobados', authority: 'Administración ejecuta; autoridad financiera aprueba', escalation: 'Doble control y documentación. Nadie aprueba su propio gasto.' },
  { decision: 'Cambio sustantivo de metas, territorio o programa', authority: 'Consejo Directivo', escalation: 'Requiere análisis MEAL, riesgo, presupuesto y consulta comunitaria.' },
  { decision: 'Suspensión por seguridad', authority: 'Responsable designado puede suspender de inmediato', escalation: 'Dirección y Consejo revisan después; la protección no espera autorización administrativa.' },
  { decision: 'Incidente de salvaguarda', authority: 'Responsable independiente de Protección', escalation: 'Activar protocolo, proteger a la persona afectada y preservar confidencialidad.' },
  { decision: 'Salida o incapacidad de la Dirección', authority: 'Consejo Directivo', escalation: 'Activar suplente aprobado y facultades temporales por escrito.' },
  { decision: 'Donación con condiciones sensibles', authority: 'Consejo, con análisis de Dirección y Administración', escalation: 'Rechazar o renegociar si compromete independencia, legalidad, seguridad o misión.' },
];

export const CONFLICT_OF_INTEREST_STEPS = [
  'Declaración periódica de intereses por parte del Consejo, la Dirección y el personal con funciones de decisión.',
  'Declaración adicional cuando aparezca una relación o situación nueva.',
  'Registro confidencial del conflicto y evaluación de su relevancia.',
  'Abstención de la persona implicada en la decisión afectada.',
  'Revisión independiente cuando el conflicto involucre a la Dirección, a un miembro del Consejo o una decisión de alto valor.',
  'Registro de la decisión, medidas adoptadas y responsable de verificar su cumplimiento.',
  'Investigación conforme a políticas y normas aplicables cuando exista posible incumplimiento.',
];

export const SUCCESSION_PLAN = [
  { role: 'Dirección Ejecutiva', backup: 'Persona designada formalmente por el Consejo.', docs: 'Decisiones pendientes, contactos, autorizaciones y calendario.', control: 'Facultades temporales por escrito y revisión del Consejo.' },
  { role: 'Coordinación Educativa', backup: 'Personal técnico capacitado o aliado acordado.', docs: 'Planes, instrumentos, calendario y acuerdos.', control: 'Formación cruzada y revisión de calidad.' },
  { role: 'Protección', backup: 'Persona capacitada y autorizada.', docs: 'Protocolos, rutas de referencia y registros restringidos.', control: 'Nunca delegar en persona señalada o en conflicto.' },
  { role: 'MEAL y datos', backup: 'Persona con acceso autorizado y formación.', docs: 'Diccionario, calendario, respaldos y procedimientos.', control: 'Acceso mínimo y registro de cambios.' },
  { role: 'Administración y finanzas', backup: 'Persona autorizada con respaldo definido.', docs: 'Presupuesto, pagos, obligaciones y proveedores.', control: 'Doble revisión y conciliación.' },
  { role: 'Logística', backup: 'Personal capacitado en inventario.', docs: 'Existencias, entregas, contratos y alternativas.', control: 'Conteo y verificación independiente.' },
];

export const CONTINUITY_PROTOCOL = [
  { phase: '0–24 horas', actions: 'Priorizar la seguridad; proteger a quienes reportan; suspender actividades inseguras; preservar registros; activar suplencia si falta Dirección.', ownerEvidence: 'Protección, seguridad y Consejo sin conflicto. Registro restringido de activación.' },
  { phase: '24–72 horas', actions: 'Confirmar caja disponible, obligaciones, personal esencial y actividades viables; activar gestión independiente de quejas; comunicar a socios y financiadores.', ownerEvidence: 'Dirección interina, Administración y MEAL. Informe inicial de situación.' },
  { phase: 'Días 4–10', actions: 'Revisar presupuesto, compromisos no críticos, vacantes, alianzas y pertinencia; verificar rutas de derivación.', ownerEvidence: 'Equipo de continuidad. Matriz de decisiones y plan de servicio.' },
  { phase: 'Días 11–30', actions: 'Aprobar POA revisado, metas y presupuesto; decidir qué mantener, adaptar o pausar; documentar medidas.', ownerEvidence: 'Consejo, Dirección interina y responsables. Acta y tablero actualizado.' },
  { phase: 'Cada 30 días posteriores', actions: 'Revisar liquidez, personal, quejas, acceso educativo y riesgos pendientes.', ownerEvidence: 'MEAL, Administración y Consejo. Informe de seguimiento.' },
];

export const ESSENTIAL_CONTINUITY_FUNCTIONS = [
  'Protección de la niñez y atención de incidentes.',
  'Comunicación segura con familias y participantes.',
  'Seguimiento de casos activos y referencias pendientes.',
  'Control financiero mínimo, previsión de caja y cumplimiento de obligaciones.',
  'Protección de datos y conservación de registros necesarios.',
  'Comunicación con aliados y financiadores conforme a obligaciones aplicables.',
  'Revisión de seguridad y decisión documentada sobre qué actividades pueden continuar.',
];

export const STAKEHOLDER_ACCOUNTABILITY = [
  { group: 'Niñas, niños y familias', needs: 'Servicios disponibles, criterios de selección, derechos, canales de queja y cambios relevantes.', mechanism: 'Comunicación accesible y adaptada a la edad y al contexto.' },
  { group: 'Organizaciones aliadas', needs: 'Criterios de referencia, disponibilidad, roles y protección de datos.', mechanism: 'Reuniones de coordinación y acuerdos documentados.' },
  { group: 'Financiadores', needs: 'Uso de recursos, productos, resultados, desviaciones y medidas correctivas.', mechanism: 'Informes financieros y programáticos conforme a los acuerdos.' },
  { group: 'Consejo Directivo', needs: 'Resultados, riesgos, liquidez, quejas agregadas y decisiones pendientes.', mechanism: 'Informes periódicos y actas.' },
  { group: 'Personal y equipo comunitario', needs: 'Procedimientos, responsabilidades, cambios y medidas de protección.', mechanism: 'Formación, supervisión y comunicación interna.' },
];

export const INCONSISTENCIES_REGISTRY: InconsistencyRecord[] = [
  {
    id: 'INC-01',
    topic: 'Financiamiento recibido del sector educativo en el Flash Appeal 2026',
    severity: 'Alta',
    sourceA: 'Plan de Procuración de Fondos 2027–2029 (p.2–3)',
    valueA: '13% de los recursos requeridos (OCHA, septiembre de 2026)',
    sourceB: 'ABP 2, anexo de procuración de fondos (p.53)',
    valueB: '14.5% recibido y brecha financiera de 169 M USD (OCHA, monitoreo de septiembre de 2026)',
    analyticalImpact: 'Modifica la magnitud de la subfinanciación sectorial reportada a donantes.',
    reviewAction: 'Verificar fecha exacta del corte de OCHA y unificar la cifra en ambos documentos.',
  },
  {
    id: 'INC-02',
    topic: 'Distribución presupuestaria porcentual y estructura de rubros',
    severity: 'Alta',
    sourceA: 'ABP 2 (p.19, 100 unidades relativas)',
    valueA: '7 rubros: Educación y materiales 30 u, Personal 25 u, MEAL 15 u, Protección 10 u, Coordinación 8 u, Administración y logística 7 u, Reserva 5 u.',
    sourceB: 'Plan PF (p.8–9, 1,350,000 USD)',
    valueB: '6 rubros: Servicios educativos 32.9% ($444.6k), Protección 17.1% ($230.4k), Materiales y logística 16.9% ($228k), Personal 15.0% ($202.5k), MEAL 11.4% ($153.6k), Contingencia 6.7% ($90.9k). Sin rubro separado de Coordinación.',
    analyticalImpact: 'No es posible comparar directamente ambos presupuestos ni convertir unidades relativas a USD sin una conciliación contable.',
    reviewAction: 'Elaborar tabla de equivalencia por actividad y decidir qué estructura regirá la ejecución real.',
  },
  {
    id: 'INC-03',
    topic: 'Tabla anexa de “contratos/donaciones” en ABP 2 (p.52) vs. Plan PF trienal',
    severity: 'Alta',
    sourceA: 'ABP 2 (p.52, dos tablas sin título formal)',
    valueA: 'Tabla 1 con fechas anómalas (1/3/2018 – 31/12/2027) incluyendo USAID 500k y “Proyecto I” 1,000k. Tabla 2 (solo 2027) suma 1,330,000 USD en 10 instituciones con 10% de aportación a oficina (133,000 USD).',
    sourceB: 'Plan PF (p.5 y p.7)',
    valueB: 'Meta trienal 2027–2029 de 1,350,000 USD (420k + 450k + 480k) con 6 grandes donantes + individuales + campañas.',
    analyticalImpact: 'Riesgo grave de confusión ante financiadores si se mezclan borradores previos o fechas erróneas de 2018 con la proyección 2027–2029.',
    reviewAction: 'Confirmar formalmente si la p.52 de ABP 2 debe excluirse o archivarse como borrador superado.',
  },
  {
    id: 'INC-04',
    topic: 'Cartera de donantes institucionales objetivo distinta entre documentos',
    severity: 'Media',
    sourceA: 'Plan PF (p.5 y p.7)',
    valueA: 'ECW, OCHA oPt HF, Qatar Fund for Development, Education Above All, El-Erian Family Foundation y Microsoft Philanthropies.',
    sourceB: 'ABP 2, anexo (p.55–58)',
    valueB: 'ECW, OCHA oPt HF, UNICEF, Unión Europea – DG ECHO, Education Above All y GlobalGiving (no lista El-Erian ni Microsoft Philanthropies).',
    analyticalImpact: 'Difieren las rutas de elegibilidad (p. ej., certificación de socio humanitario DG ECHO o debida diligencia GlobalGiving).',
    reviewAction: 'Armonizar una lista maestra diferenciando financiadores directos, consorcios y plataformas de captación.',
  },
  {
    id: 'INC-05',
    topic: 'Inversiones de Education Cannot Wait (ECW) citadas',
    severity: 'Media',
    sourceA: 'Plan PF (p.2–3)',
    valueA: '3 millones USD anunciados en septiembre de 2026 (lesiones, discapacidad o sin cuidado parental).',
    sourceB: 'ABP 2, anexo (p.56)',
    valueB: 'Inversión activa cercana a 10 millones USD en Palestina con vigencia hasta enero de 2027.',
    analyticalImpact: 'No son contradictorias necesariamente, pero corresponden a alcances y vigencias distintas que deben citarse con precisión.',
    reviewAction: 'Aclarar en la narrativa contextual cuál corresponde al anuncio de emergencia específico y cuál al portafolio acumulado.',
  },
  {
    id: 'INC-06',
    topic: 'Redacción de vinculaciones (“Hasta”) y nombre de sesiones',
    severity: 'Baja',
    sourceA: 'ABP 2 (p.20, p.29, p.34)',
    valueA: 'Usa “Hasta 350 / 500 / 750 vinculaciones facilitadas” y “Sesiones educativas realizadas”.',
    sourceB: 'Plan PF (p.3, p.11)',
    valueB: 'Omite la palabra “Hasta” en vinculaciones y usa “Sesiones de recuperación del aprendizaje” (ambos: 300 / 600 / 900).',
    analyticalImpact: 'Puede inducir a interpretar metas máximas condicionadas como compromisos garantizados.',
    reviewAction: 'Estandarizar nomenclatura y mantener la distinción entre referencia facilitada y acceso confirmado.',
  },
  {
    id: 'INC-07',
    topic: 'Meta anual de convenios institucionales vs. cartera de 6 donantes',
    severity: 'Media',
    sourceA: 'Plan PF, Tabla MEAL (p.10)',
    valueA: '3 convenios institucionales por año (2027, 2028 y 2029).',
    sourceB: 'Plan PF, Tabla 7.3 (p.7)',
    valueB: 'Asigna ingresos anuales simultáneos a 6 grandes donantes en cada uno de los tres años.',
    analyticalImpact: 'Ambigüedad operativa sobre si la meta de 3 convenios corresponde a convenios nuevos anuales o a convenios totales activos.',
    reviewAction: 'Definir la fórmula de conteo en el diccionario MEAL de procuración de fondos.',
  },
  {
    id: 'INC-08',
    topic: 'Regla de dependencia máxima de una sola fuente (≤40%)',
    severity: 'Baja',
    sourceA: 'Plan PF, Objetivos y MEAL (p.2, p.10)',
    valueA: 'Evitar que una sola fuente represente más del 40% de los ingresos totales.',
    sourceB: 'Plan PF, Tabla 7.1 y 7.3 (p.6–7)',
    valueB: 'El mayor donante individual (ECW) es 22.2% ($300k), pero el canal agregado “Grandes donantes” concentra el 75% ($1,012.5k).',
    analyticalImpact: 'Cumple la regla a nivel de institución individual, pero presenta alta concentración por tipo de canal.',
    reviewAction: 'Especificar en la política financiera el umbral máximo tanto por donante individual como por canal.',
  },
  {
    id: 'INC-09',
    topic: 'Horizonte del escenario de estrés financiero del 40% (“mes 18” vs. año completo)',
    severity: 'Media',
    sourceA: 'Plan PF, texto Sec. 11 (p.11)',
    valueA: '“En el mes 18 se presenta una reducción del 40% de los recursos previstos para el resto del segundo y tercer año”.',
    sourceB: 'Plan PF, tabla Sec. 11 (p.11)',
    valueB: 'Aplica -40% sobre 2028 completo ($450k → -$180k) y 2029 completo ($480k → -$192k); total reducido $372k.',
    analyticalImpact: 'Sobrestima en 6 meses el recorte de 2028 frente a una lectura estricta desde el mes 18 (julio 2028).',
    reviewAction: 'Aclarar si la tabla ilustra el escenario conservador de 24 meses o debe recalcularse a 18 meses restantes.',
  },
];

export const EXECUTIVE_FINDINGS = {
  documentedFindings: [
    'Contexto humanitario severo documentado en 2026: 700,000 NNA (4–17 años) perdieron casi tres años presenciales; 420,000 sin aprendizaje presencial (UNICEF) y 200,000 sin aprendizaje estructurado (OCHA).',
    'Subfinanciación estructural del sector educativo en el Flash Appeal 2026 (13% en Plan PF; 14.5% y 169 M USD de brecha en anexo ABP 2).',
    'Los riesgos críticos principales identificados en la matriz son: inseguridad o pérdida de acceso (25/25), reducción de financiamiento (20/25) y falta de personal especializado (16/25).',
    'El modelo de valor de Continuidad Educativa es explícitamente complementario: no sustituye a UNICEF ni UNRWA y separa referencias emitidas de accesos confirmados.',
    'La cartera objetivo de 1,350,000 USD está diversificada en tres canales (75% grandes donantes, 15% campañas, 10% individuales), sin que ningún donante individual supere el 40% (ECW = 22.2%).',
  ],
  informationGaps: [
    'No existe línea base operativa propia (ni desagregación exclusiva de la población de 5 a 11 años ni distribución geográfica verificada).',
    'Carencia de costos unitarios reales por kit educativo, sesión de recuperación o participante acompañado.',
    'Ausencia de verificación de elegibilidad vigente y convocatorias abiertas para ECW, OCHA oPt HF, DG ECHO y fundaciones privadas.',
    'Falta de definición operativa final del periodo de observación para medir “participación regular” (70% preliminar).',
    'No se han levantado datos de capacidad receptora actual de escuelas o aliados locales.',
  ],
  priorityNeeds: [
    'Aprobación de protocolos de salvaguarda infantil, protección de datos, selección y canal de quejas antes de iniciar actividades autónomas (T1 Año 1).',
    'Levantamiento de línea base, diagnóstico local y mapeo actualizado de servicios en T1–T2 del Año 1.',
    'Establecimiento de rutas de referencia verificadas y sistema MEAL que distinga productos de resultados de aprendizaje.',
    'Formalización de suplencias funcionales para las 6 funciones críticas antes de cualquier expansión.',
  ],
  interpretationsAndDecisions: [
    'Interpretación: antes de iniciar el piloto, la principal vulnerabilidad institucional no es el tamaño de la meta de cobertura sino el riesgo de operar sin línea base, sin acuerdos de referencia verificados o con presupuestos no conciliados.',
    'Decisión pendiente 1: armonizar las 9 inconsistencias documentadas entre ABP 2 y Plan PF (especialmente la p.52 y la equivalencia entre unidades relativas y USD).',
    'Decisión pendiente 2: validar en campo las localidades seguras y la capacidad técnica antes de comprometer la meta de 500 identificados / 300 sesiones del Año 1.',
    'Decisión pendiente 3: definir la regla de contingencia financiera aplicable a nivel de meses restantes (18 meses vs. 24 meses).',
  ],
  recommendations: [
    'Para financiadores: valorar la propuesta por la solidez de sus controles (salvaguarda, no duplicación, distinción entre referencia y acceso confirmado) y apoyar primero la fase de línea base y establecimiento (Año 1).',
    'Para organismos aliados: coordinar directorios de servicios, criterios de derivación y protección de datos interinstitucionales para evitar vacíos y duplicación.',
    'Para gobernanza interna: condicionar el crecimiento del Año 2 y Año 3 a los umbrales de gestión adaptativa (≥60% acceso confirmado, ≤10% errores de datos, 0 vacantes críticas) y nunca a metas numéricas aisladas.',
  ],
};
