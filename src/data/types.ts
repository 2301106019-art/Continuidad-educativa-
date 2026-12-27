export type DataClassCode = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

export interface DataClassDefinition {
  code: DataClassCode;
  label: string;
  shortLabel: string;
  description: string;
  textColorClass: string;
}

export type ModuleId =
  | 'resumen'
  | 'vulnerabilidad'
  | 'diagnostico'
  | 'poblacion'
  | 'mapa'
  | 'teoria-cambio'
  | 'poa'
  | 'presupuesto'
  | 'procuracion'
  | 'meal'
  | 'riesgos'
  | 'gobernanza'
  | 'hallazgos'
  | 'calidad';

export type YearFilter = 'all' | '2027' | '2028' | '2029';

export interface NavItem {
  id: ModuleId;
  index: string;
  label: string;
  group: string;
}

export interface ContextualMetric {
  id: string;
  indicator: string;
  valueLabel: string;
  numericValue: number | null;
  unit: string;
  scope: string;
  source: string;
  period: string;
  dataClass: DataClassCode;
  note?: string;
  hasInconsistency?: boolean;
  inconsistencyRef?: string;
}

export interface VulnerabilityDimension {
  id: string;
  number: string;
  title: string;
  evidenceNature: 'Cuantitativa contextual y cualitativa' | 'Cualitativa documentada' | 'Mixta (contextual parcial y cualitativa)';
  description: string;
  indicators: string[];
  documentedData: string[];
  gaps: string[];
  projectImplications: string[];
  pendingData: string[];
  sourceRef: string;
  dataClass: DataClassCode;
  coverageScoreNote: string;
  hasContextualQuantitative: boolean;
}

export interface CausalRelation {
  id: string;
  cause: string;
  category: 'directa' | 'estructural';
  contribution: string;
  observableConsequence: string;
  solutionLink: string;
  sourceRef: string;
}

export interface SolutionMatrixItem {
  id: string;
  solution: string;
  impact: number;
  effort: number;
  decision: string;
  rationale: string;
}

export interface PrioritizationCriterion {
  order: number;
  title: string;
  detail: string;
  verification: string;
  dataNeeded: string;
}

export interface TocStage {
  id: string;
  level: string;
  description: string;
  evidenceExample: string;
  strategicLinks: string[];
}

export interface StrategicObjective {
  code: string;
  type: 'externo' | 'interno';
  objective: string;
  expectedResult: string;
  primaryIndicator?: string;
  baseline?: string;
  targetY1?: string;
  targetY2?: string;
  targetY3?: string;
}

export interface PoaActivity {
  id: string;
  year: '2027' | '2028' | '2029';
  activity: string;
  period: string;
  quarters: {
    T1: string;
    T2: string;
    T3: string;
    T4: string;
  };
  owner: string;
  verifiableProduct: string;
  targetOrCriterion: string;
  status: string;
}

export interface OperationalTargetRow {
  id: string;
  indicator: string;
  unit: string;
  note: string;
  y1: number;
  y2Incremental: number;
  y2Cumulative: number;
  y3Incremental: number;
  y3Cumulative: number;
  abpWording: string;
  planPfWording: string;
  distinguishNote?: string;
  dataClass: DataClassCode;
}

export interface MealIndicator {
  id: string;
  domain: 'Programa' | 'Procuración';
  indicatorType: 'Actividad' | 'Producto' | 'Resultado' | 'Calidad';
  indicator: string;
  definitionAndFormula: string;
  baseline: string;
  targetY1: string;
  targetY2: string;
  targetY3: string;
  frequency: string;
  source: string;
  owner: string;
  resultStatus: string;
  deviationRule: string;
  correctiveAction: string;
}

export interface RiskItem {
  id: string;
  risk: string;
  category: string;
  probability: number;
  impact: number;
  score: number;
  level: 'Bajo' | 'Moderado' | 'Alto' | 'Crítico';
  preventiveControl: string;
  response: string;
  owner: string;
  reviewCycle: string;
  status: string;
}

export interface RaciRow {
  decision: string;
  consejo: string;
  direccion: string;
  educacion: string;
  proteccion: string;
  meal: string;
  administracion: string;
}

export interface InconsistencyRecord {
  id: string;
  topic: string;
  severity: 'Alta' | 'Media' | 'Baja';
  sourceA: string;
  valueA: string;
  sourceB: string;
  valueB: string;
  analyticalImpact: string;
  reviewAction: string;
}

export interface DonorTarget {
  id: string;
  name: string;
  type: 'Multilateral / Fondo humanitario' | 'Cooperación bilateral' | 'Fundación privada' | 'Patrocinio corporativo';
  y2027: number;
  y2028: number;
  y2029: number;
  total: number;
  sharePercent: number;
  rationale: string;
  eligibilityNote: string;
}

export interface CampaignItem {
  id: string;
  year: '2027' | '2028' | '2029';
  name: string;
  period: string;
  audience: string;
  targetUsd: number;
  message: string;
  channels: string;
  indicators: string;
}
