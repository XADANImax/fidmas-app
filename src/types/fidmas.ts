export type CertaintyTag =
  | 'HECHO VERIFICADO'
  | 'META DEL PLAN'
  | 'PROPUESTA A VALIDAR';

export type Eje = 'Bioético' | 'Jurídico' | 'Fiduciario' | 'Transversal';

export type Bloque = 'I. Problema' | 'II. Teoría del Cambio' | 'III. Fuentes';

export type StressScenarioId =
  | 'baseline'
  | 'moderate_50x'
  | 'severe_100x'
  | 'funding_legal_shock';

export type ViewId =
  | 'resumen'
  | 'diagnostico'
  | 'actores'
  | 'teoria'
  | 'fuentes'
  | 'estres'
  | 'cloudflare'
  | 'arbol'
  | 'planeacionEstrategica'
  | 'planeacionOperativa'
  | 'procuracion'
  | 'gobernanza' | 'desarrolloProcuracion';

export interface GlobalFilters {
  bloque: 'Todos' | Bloque;
  eje: 'Todos' | Eje;
  certeza: 'Todas' | CertaintyTag;
  escenario: StressScenarioId;
}

export interface KpiMetric {
  id: string;
  label: string;
  value: string;
  sublabel: string;
  note: string;
  certeza: CertaintyTag;
  eje: Eje;
  bloque: Bloque;
  page: number;
}

export interface CorrectionItem {
  id: string;
  type: 'NO' | 'SÍ';
  title: string;
  description: string;
  certeza: CertaintyTag;
  eje: Eje;
  page: number;
}

export interface ProblemNode {
  id: string;
  category: 'Raíz' | 'Central' | 'Efecto';
  title: string;
  detail: string;
  eje: Eje;
  certeza: CertaintyTag;
  page: number;
}

export interface CorridorJurisdiction {
  id: string;
  jurisdiction: string;
  role: 'Origen' | 'Destino regulado' | 'Referencia';
  keyRule: string;
  diagnosticRole: string;
  eje: Eje;
  certeza: CertaintyTag;
  page: number;
}

export interface TdaDimension {
  id: string;
  number: string;
  title: string;
  diagnosis: string;
  bullets: string[];
  eje: Eje;
  certeza: CertaintyTag;
  page: number;
}

export interface ActorPoint {
  id: string;
  name: string;
  shortName: string;
  alignment: number;
  incidence: number;
  category: 'Aliado de ejecución' | 'La paradoja' | 'Decisor neutro' | 'Institucional' | 'Financiamiento';
  note: string;
  eje: Eje;
  certeza: CertaintyTag;
}

export interface ActorDirectoryRow {
  id: string;
  actor: string;
  whatItDoes: string;
  whoItServes: string;
  whereItOperates: string;
  eje: Eje;
  certeza: CertaintyTag;
  page: number;
}

export interface FiveStepItem {
  step: number;
  title: string;
  description: string;
  eje: Eje;
  certeza: CertaintyTag;
}

export interface DuplicationGapRow {
  id: string;
  kind: 'Duplicación' | 'Vacío';
  item: string;
  effectOrAffected: string;
  eje: Eje;
  certeza: CertaintyTag;
  page: number;
}

export interface BarrierRow {
  id: string;
  barrier: string;
  detail: string;
  severity: 'ALTA' | 'MEDIA-ALTA' | 'MEDIA';
  movedByFidmas: 'No directamente' | 'Parcialmente' | 'Sí, es su centro' | 'Sí' | 'Sí, con el plan';
  howAddressed: string;
  eje: Eje;
  certeza: CertaintyTag;
  page: number;
}

export interface PoaBudgetLine {
  code: string;
  name: string;
  amountMxn: number;
  sharePct: number;
  annualTargetNote: string;
  eje: Eje;
  certeza: CertaintyTag;
  starvationOrder: number;
}

export interface OutputTarget {
  id: string;
  product: string;
  meta: number;
  unitNote?: string;
  eje: Eje;
  certeza: CertaintyTag;
}

export interface OutcomeIndicator {
  id: string;
  result: string;
  observedIn: string;
  eje: Eje;
  certeza: CertaintyTag;
}

export interface RiskHeatItem {
  id: string;
  name: string;
  level: 'Manejable' | 'Plan de contención' | 'Escalamiento inmediato';
  containment: string;
  eje: Eje;
  certeza: CertaintyTag;
}

export interface MealIndicator {
  id: string;
  indicator: string;
  type: 'Outcome' | 'Calidad' | 'Output' | 'Gestión' | 'Impacto';
  formula: string;
  frequency: 'Por orientación' | 'Mensual' | 'Anual';
  semaphore: string;
  eje: Eje;
  certeza: CertaintyTag;
}

export interface OxfordSource {
  id: string;
  subindex: 'A' | 'B' | 'C' | 'D';
  subindexLabel: string;
  citation: string;
  eje: Eje;
  certeza: CertaintyTag;
}
