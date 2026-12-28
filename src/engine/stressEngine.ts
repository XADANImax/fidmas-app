import { POA_BUDGET_LINES, REPORT_META, RISK_HEAT_MATRIX } from '../data/fidmasData';
import { StressScenarioId } from '../types/fidmas';

export type StressModuleId =
  | 'tda_corridor'
  | 'actors_viability'
  | 'barriers_friction'
  | 'poa_liquidity'
  | 'toc_meal_risks'
  | 'cloudflare_edge';

export interface StressConfig {
  activeModules: Record<StressModuleId, boolean>;
  loadMultiplier: number; // 1x to 100x
  concurrencyUsers: number; // 10 to 5000
  artificialLatencyMs: number; // 0 to 1200ms
  payloadKb: number; // 8 to 512 KB
  kvCacheHitRatePct: number; // 0 to 99%
  // Module 1: TDA & Corridor
  fxRateMxnPerUsd: number; // baseline 17.50
  scjnDelayMonths: number; // 0 to 24
  destinationRestrictionPct: number; // 0 to 80%
  // Module 2: Actors & Viability
  specialistAvailable: boolean;
  fundsConfirmed: boolean;
  protocolApproved: boolean;
  responsibleAndAlternate: boolean;
  n2AgreementsActive: number; // baseline 0, target 2
  // Module 3: Barriers & Friction
  decilesSurgeMultiplier: number; // 1 to 10
  informationalConfusionPct: number; // 0 to 80%
  unfollowedReferralsPct: number; // 0 to 60%
  // Module 4: POA & Liquidity
  confirmedFundingMxn: number; // baseline 0, plan 2150920
  pipelineConversionPct: number; // baseline 21.6% ($341,875 / $1,581,250)
  maxSingleDonorSharePct: number; // rule <= 35%
  // Module 5: ToC, MEAL & Risks
  comprehensionBeforeScore: number; // 0 to 100
  comprehensionAfterScore: number; // 0 to 100
  referralDropPct: number; // >10% critical
  pilotCalibrationFactor: number; // 0.5 to 1.5
}

export interface StressTelemetryPoint {
  tick: number;
  timestampLabel: string;
  p50Ms: number;
  p95Ms: number;
  p99Ms: number;
  eventsPerSec: number;
  frictionRatePct: number;
  errorRatePct: number;
}

export interface StressAlert {
  id: string;
  module: StressModuleId;
  severity: 'NOMINAL' | 'PREVENTIVA' | 'CRÍTICA';
  title: string;
  detail: string;
  pdfRuleRef: string;
}

export interface PoaStarvationStatus {
  code: string;
  name: string;
  targetMxn: number;
  allocatedMxn: number;
  coveragePct: number;
  status: 'Financiado' | 'Parcial' | 'Estrangulado ($0)';
}

export interface StepThroughput {
  step: number;
  title: string;
  incoming: number;
  completed: number;
  dropOffPct: number;
  bottleneckReason: string;
}

export interface StressRunSummary {
  config: StressConfig;
  computedAt: string;
  executionMode: 'Edge Worker (simulado local)' | 'Cloudflare Edge Worker';
  // Module 1 outputs
  viableRoutesPct: number;
  fxDeviationPct: number;
  packageCostAdjustedMxn: number;
  // Module 2 outputs
  serviceOperationalState: 'Operativo (condiciones completas)' | 'En fase de diseño (regla de viabilidad)';
  viabilityConditionsMet: number;
  stepThroughputs: StepThroughput[];
  // Module 3 outputs
  frictionRatePct: number;
  frictionSemaphore: 'NOMINAL (<5%)' | 'PREVENTIVA (5–10%)' | 'CRÍTICA (>10%)';
  complaintQueueSize: number;
  // Module 4 outputs
  fundingGapMxn: number;
  donorCapViolated: boolean;
  poaStarvation: PoaStarvationStatus[];
  // Module 5 outputs
  comprehensionGainPts: number;
  effectiveReferralStatus: 'NOMINAL' | 'ALERTA CRÍTICA (>10% caída)';
  activatedRisksCount: number;
  activatedRisks: Array<{ id: string; name: string; level: string }>;
  // Module 6 outputs
  p50Ms: number;
  p95Ms: number;
  p99Ms: number;
  eventsPerSec: number;
  edgeCacheSavingsPct: number;
  estimatedMemoryMb: number;
  errorRatePct: number;
  // Combined series & alerts
  series: StressTelemetryPoint[];
  alerts: StressAlert[];
}

export const BASELINE_STRESS_CONFIG: StressConfig = {
  activeModules: {
    tda_corridor: true,
    actors_viability: true,
    barriers_friction: true,
    poa_liquidity: true,
    toc_meal_risks: true,
    cloudflare_edge: true,
  },
  loadMultiplier: 1,
  concurrencyUsers: 60,
  artificialLatencyMs: 18,
  payloadKb: 32,
  kvCacheHitRatePct: 92,
  fxRateMxnPerUsd: 17.5,
  scjnDelayMonths: 0,
  destinationRestrictionPct: 0,
  specialistAvailable: true,
  fundsConfirmed: false, // $0 MXN confirmed today in PDF!
  protocolApproved: true,
  responsibleAndAlternate: true,
  n2AgreementsActive: 0, // 0 signed agreements today in PDF!
  decilesSurgeMultiplier: 1,
  informationalConfusionPct: 12,
  unfollowedReferralsPct: 4,
  confirmedFundingMxn: 0, // $0 MXN confirmed today in PDF!
  pipelineConversionPct: 21.62,
  maxSingleDonorSharePct: 35,
  comprehensionBeforeScore: 34,
  comprehensionAfterScore: 76,
  referralDropPct: 3,
  pilotCalibrationFactor: 1.0,
};

export const SCENARIO_PRESETS: Record<
  StressScenarioId,
  { label: string; description: string; patch: Partial<StressConfig> }
> = {
  baseline: {
    label: 'Base verificada del PDF',
    description:
      'Estado fiel al PDF: $0 confirmado hoy, 0 convenios N2 firmados, T.C. 17.50, carga 1x.',
    patch: { ...BASELINE_STRESS_CONFIG },
  },
  moderate_50x: {
    label: 'Estrés moderado (50x)',
    description:
      'Simula 50x demanda en deciles I–IV, 1,500 usuarios concurrentes, T.C. 19.20 y fricción preventiva.',
    patch: {
      loadMultiplier: 50,
      concurrencyUsers: 1500,
      artificialLatencyMs: 85,
      payloadKb: 64,
      kvCacheHitRatePct: 78,
      fxRateMxnPerUsd: 19.2,
      scjnDelayMonths: 6,
      destinationRestrictionPct: 20,
      specialistAvailable: true,
      fundsConfirmed: true,
      protocolApproved: true,
      responsibleAndAlternate: true,
      n2AgreementsActive: 1,
      decilesSurgeMultiplier: 4,
      informationalConfusionPct: 34,
      unfollowedReferralsPct: 9,
      confirmedFundingMxn: 950000,
      pipelineConversionPct: 18,
      maxSingleDonorSharePct: 34,
      comprehensionBeforeScore: 30,
      comprehensionAfterScore: 68,
      referralDropPct: 8,
      pilotCalibrationFactor: 0.9,
    },
  },
  severe_100x: {
    label: 'Estrés severo (100x)',
    description:
      'Ráfaga máxima 100x (5,000 req/s), pérdida de suplencia, fricción >10% crítica y latencia Edge alta.',
    patch: {
      loadMultiplier: 100,
      concurrencyUsers: 5000,
      artificialLatencyMs: 260,
      payloadKb: 180,
      kvCacheHitRatePct: 45,
      fxRateMxnPerUsd: 21.8,
      scjnDelayMonths: 14,
      destinationRestrictionPct: 45,
      specialistAvailable: true,
      fundsConfirmed: true,
      protocolApproved: true,
      responsibleAndAlternate: false,
      n2AgreementsActive: 1,
      decilesSurgeMultiplier: 9,
      informationalConfusionPct: 62,
      unfollowedReferralsPct: 24,
      confirmedFundingMxn: 1150000,
      pipelineConversionPct: 12,
      maxSingleDonorSharePct: 48,
      comprehensionBeforeScore: 28,
      comprehensionAfterScore: 49,
      referralDropPct: 19,
      pilotCalibrationFactor: 0.72,
    },
  },
  funding_legal_shock: {
    label: 'Choque financiero y jurídico',
    description:
      '$0 confirmado, endurecimiento normativo/SCJN retrasada 18 meses y restricción de 60% en destinos.',
    patch: {
      loadMultiplier: 35,
      concurrencyUsers: 900,
      artificialLatencyMs: 110,
      payloadKb: 48,
      kvCacheHitRatePct: 85,
      fxRateMxnPerUsd: 22.5,
      scjnDelayMonths: 18,
      destinationRestrictionPct: 60,
      specialistAvailable: false,
      fundsConfirmed: false,
      protocolApproved: true,
      responsibleAndAlternate: false,
      n2AgreementsActive: 0,
      decilesSurgeMultiplier: 6,
      informationalConfusionPct: 55,
      unfollowedReferralsPct: 18,
      confirmedFundingMxn: 0,
      pipelineConversionPct: 6,
      maxSingleDonorSharePct: 55,
      comprehensionBeforeScore: 26,
      comprehensionAfterScore: 41,
      referralDropPct: 25,
      pilotCalibrationFactor: 0.6,
    },
  },
};

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

// Deterministic PRNG for repeatable stress telemetry curves
function pseudoNoise(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function runStressSimulation(
  inputConfig: StressConfig,
  tickOffset = 0,
  executionMode: StressRunSummary['executionMode'] = 'Edge Worker (simulado local)'
): StressRunSummary {
  const cfg = inputConfig;

  // 1. Module 1: TDA & Transboundary Corridor
  const fxDeviationPct = ((cfg.fxRateMxnPerUsd - REPORT_META.fxAssumption) / REPORT_META.fxAssumption) * 100;
  const basePackageMxn = 459080;
  const packageCostAdjustedMxn = Math.round(
    basePackageMxn * (cfg.fxRateMxnPerUsd / REPORT_META.fxAssumption)
  );
  const scjnPenalty = cfg.activeModules.tda_corridor ? cfg.scjnDelayMonths * 1.15 : 0;
  const destPenalty = cfg.activeModules.tda_corridor ? cfg.destinationRestrictionPct * 0.72 : 0;
  const fxPenalty = cfg.activeModules.tda_corridor ? Math.max(0, fxDeviationPct) * 0.65 : 0;
  const viableRoutesPct = clamp(
    Math.round((100 - scjnPenalty - destPenalty - fxPenalty) * 10) / 10,
    5,
    100
  );

  // 2. Module 2: Actors & Viability Rule (5 Steps)
  const conditionsArray = [
    cfg.specialistAvailable,
    cfg.fundsConfirmed && cfg.confirmedFundingMxn > 0,
    cfg.protocolApproved,
    cfg.responsibleAndAlternate,
  ];
  const viabilityConditionsMet = conditionsArray.filter(Boolean).length;
  const isViable = viabilityConditionsMet === 4;
  const serviceOperationalState: StressRunSummary['serviceOperationalState'] = isViable
    ? 'Operativo (condiciones completas)'
    : 'En fase de diseño (regla de viabilidad)';

  const baseIncoming = 60 * cfg.loadMultiplier;
  const step1Drop = cfg.activeModules.barriers_friction
    ? clamp(cfg.informationalConfusionPct * 0.25, 2, 35)
    : 3;
  const step1Out = Math.round(baseIncoming * (1 - step1Drop / 100));

  const step2Drop = cfg.activeModules.toc_meal_risks
    ? clamp(100 - cfg.comprehensionAfterScore, 5, 45) * 0.35
    : 5;
  const step2Out = Math.round(step1Out * (1 - step2Drop / 100));

  const agreementFactor =
    cfg.n2AgreementsActive >= 2 ? 1 : cfg.n2AgreementsActive === 1 ? 0.74 : 0.48;
  const step3Drop = !isViable
    ? 62
    : clamp((1 - agreementFactor) * 45 + (100 - viableRoutesPct) * 0.28, 4, 70);
  const step3Out = Math.round(step2Out * (1 - step3Drop / 100));

  const step4Drop = cfg.activeModules.barriers_friction
    ? clamp(cfg.unfollowedReferralsPct * 0.9, 2, 65)
    : 4;
  const step4Out = Math.round(step3Out * (1 - step4Drop / 100));

  const step5Drop = cfg.activeModules.cloudflare_edge && cfg.kvCacheHitRatePct < 55 ? 8 : 2;
  const step5Out = Math.round(step4Out * (1 - step5Drop / 100));

  const stepThroughputs: StepThroughput[] = [
    {
      step: 1,
      title: 'Recepción y consentimiento',
      incoming: baseIncoming,
      completed: step1Out,
      dropOffPct: Math.round(step1Drop * 10) / 10,
      bottleneckReason:
        step1Drop > 12
          ? 'Picos de expectativa clínica creada / confusión inicial de alcance'
          : 'Flujo nominal con explicación explícita de límites',
    },
    {
      step: 2,
      title: 'Orientación en lenguaje claro',
      incoming: step1Out,
      completed: step2Out,
      dropOffPct: Math.round(step2Drop * 10) / 10,
      bottleneckReason:
        cfg.comprehensionAfterScore < 60
          ? 'Confusión entre las cinco figuras (eutanasia, paliativos, rechazo, VA, SMA)'
          : 'Materiales revisados jurídicamente operando',
    },
    {
      step: 3,
      title: 'Referencia a profesional verificado',
      incoming: step2Out,
      completed: step3Out,
      dropOffPct: Math.round(step3Drop * 10) / 10,
      bottleneckReason: !isViable
        ? 'Regla de viabilidad activa: faltan condiciones -> servicio en diseño'
        : cfg.n2AgreementsActive === 0
        ? '0 convenios N2 firmados limitan referencias en destino'
        : 'Directorio verificado con fecha vigente',
    },
    {
      step: 4,
      title: 'Seguimiento voluntario',
      incoming: step3Out,
      completed: step4Out,
      dropOffPct: Math.round(step4Drop * 10) / 10,
      bottleneckReason:
        cfg.unfollowedReferralsPct > 10
          ? 'Saturación de seguimiento / referencias sin respuesta en destino'
          : 'Seguimiento voluntario dentro de margen',
    },
    {
      step: 5,
      title: 'Registro agregado sin PII',
      incoming: step4Out,
      completed: step5Out,
      dropOffPct: Math.round(step5Drop * 10) / 10,
      bottleneckReason:
        step5Drop > 5
          ? 'Contención de ingesta Edge por baja tasa de caché KV'
          : 'Agregación anónima lista para MEAL e informe anual',
    },
  ];

  // 3. Module 3: Barriers & Friction Rate
  const rawFriction = cfg.activeModules.barriers_friction
    ? cfg.unfollowedReferralsPct * 0.55 +
      cfg.informationalConfusionPct * 0.14 +
      (cfg.decilesSurgeMultiplier - 1) * 0.85 +
      (isViable ? 0 : 4.5)
    : 3.2;
  const frictionRatePct = clamp(Math.round(rawFriction * 10) / 10, 0.8, 48);
  const frictionSemaphore: StressRunSummary['frictionSemaphore'] =
    frictionRatePct > 10
      ? 'CRÍTICA (>10%)'
      : frictionRatePct >= 5
      ? 'PREVENTIVA (5–10%)'
      : 'NOMINAL (<5%)';

  const complaintQueueSize = Math.round(
    (baseIncoming * (frictionRatePct / 100)) * 0.18 +
      (cfg.informationalConfusionPct > 40 ? 4 : 0)
  );

  // 4. Module 4: POA Budget, Liquidity & Pipeline
  const effectiveFunds = cfg.confirmedFundingMxn;
  const fundingGapMxn = Math.max(0, REPORT_META.annualPlanMxn - effectiveFunds);
  const donorCapViolated = cfg.maxSingleDonorSharePct > REPORT_META.donorCapRulePct;

  // Allocate funds respecting operation priority (POA-FADM first, then core, then variable)
  let remainingBudget = effectiveFunds;
  // Sort by starvationOrder descending so higher priority survives longest
  const allocationOrder = [...POA_BUDGET_LINES].sort(
    (a, b) => b.starvationOrder - a.starvationOrder
  );
  const allocationMap = new Map<string, number>();
  for (const line of allocationOrder) {
    const lineNeed =
      line.code === 'POA-F04' ? packageCostAdjustedMxn : line.amountMxn;
    const allocated = Math.min(remainingBudget, lineNeed);
    allocationMap.set(line.code, allocated);
    remainingBudget -= allocated;
  }

  const poaStarvation: PoaStarvationStatus[] = POA_BUDGET_LINES.map((line) => {
    const targetMxn =
      line.code === 'POA-F04' ? packageCostAdjustedMxn : line.amountMxn;
    const allocatedMxn = allocationMap.get(line.code) ?? 0;
    const coveragePct = targetMxn > 0 ? Math.round((allocatedMxn / targetMxn) * 100) : 0;
    const status: PoaStarvationStatus['status'] =
      coveragePct >= 95
        ? 'Financiado'
        : coveragePct > 0
        ? 'Parcial'
        : 'Estrangulado ($0)';
    return {
      code: line.code,
      name: line.name,
      targetMxn,
      allocatedMxn,
      coveragePct,
      status,
    };
  });

  // 5. Module 5: Theory of Change, MEAL & Risks
  const comprehensionGainPts = cfg.comprehensionAfterScore - cfg.comprehensionBeforeScore;
  const effectiveReferralStatus: StressRunSummary['effectiveReferralStatus'] =
    cfg.referralDropPct > 10 ? 'ALERTA CRÍTICA (>10% caída)' : 'NOMINAL';

  const activatedRisks = RISK_HEAT_MATRIX.filter((r) => {
    if (r.id === 'risk-1') return cfg.informationalConfusionPct >= 30;
    if (r.id === 'risk-2') return frictionRatePct > 10 || cfg.referralDropPct > 10;
    if (r.id === 'risk-3') return cfg.concurrencyUsers > 3000 && cfg.kvCacheHitRatePct < 60;
    if (r.id === 'risk-4') return cfg.loadMultiplier >= 40;
    if (r.id === 'risk-5') return fundingGapMxn > 1000000;
    if (r.id === 'risk-6') return cfg.informationalConfusionPct >= 45;
    if (r.id === 'risk-7') return cfg.loadMultiplier <= 1 && effectiveFunds === 0;
    if (r.id === 'risk-8') return !cfg.responsibleAndAlternate;
    if (r.id === 'risk-9') return cfg.destinationRestrictionPct >= 25;
    return false;
  }).map((r) => ({ id: r.id, name: r.name, level: r.level }));

  // 6. Module 6: Cloudflare Edge & Dashboard Telemetry
  const cacheMissFactor = (100 - cfg.kvCacheHitRatePct) / 100;
  const concurrencyPenalty = Math.pow(cfg.concurrencyUsers / 450, 1.35) * 18;
  const payloadPenalty = (cfg.payloadKb / 64) * 9 * (0.3 + cacheMissFactor);
  const baseEdgeLatency = 11 + cfg.artificialLatencyMs * (0.25 + cacheMissFactor * 0.9);
  const p50Ms = Math.round((baseEdgeLatency + concurrencyPenalty * 0.45 + payloadPenalty) * 10) / 10;
  const p95Ms = Math.round((p50Ms * 1.68 + concurrencyPenalty * 0.9) * 10) / 10;
  const p99Ms = Math.round((p95Ms * 1.42 + cfg.artificialLatencyMs * 0.35) * 10) / 10;

  const capacityFactor = clamp(1 - (p99Ms > 600 ? (p99Ms - 600) / 1800 : 0), 0.25, 1);
  const eventsPerSec = Math.round(
    cfg.concurrencyUsers * (1.2 + cfg.loadMultiplier * 0.04) * capacityFactor
  );
  const errorRatePct = clamp(
    Math.round((p99Ms > 450 ? (p99Ms - 450) / 65 : 0.08) * 100) / 100,
    0.02,
    18.5
  );
  const edgeCacheSavingsPct = Math.round(cfg.kvCacheHitRatePct * 0.94);
  const estimatedMemoryMb = Math.round(
    18 + (cfg.concurrencyUsers * cfg.payloadKb) / 14500
  );

  // Build 18-point real-time telemetry waveform
  const series: StressTelemetryPoint[] = Array.from({ length: 18 }, (_, i) => {
    const idx = i + tickOffset;
    const wave = Math.sin(idx * 0.55) * 0.09 + (pseudoNoise(idx + cfg.loadMultiplier) - 0.5) * 0.11;
    const ptP50 = Math.max(4, Math.round(p50Ms * (1 + wave) * 10) / 10);
    const ptP95 = Math.max(ptP50 + 3, Math.round(p95Ms * (1 + wave * 1.25) * 10) / 10);
    const ptP99 = Math.max(ptP95 + 5, Math.round(p99Ms * (1 + wave * 1.45) * 10) / 10);
    const ptEps = Math.max(10, Math.round(eventsPerSec * (1 - wave * 0.45)));
    const ptFriction = clamp(
      Math.round((frictionRatePct + wave * 2.2) * 10) / 10,
      0.5,
      50
    );
    const ptErr = clamp(Math.round((errorRatePct + Math.abs(wave) * 0.4) * 100) / 100, 0.01, 25);

    return {
      tick: i + 1,
      timestampLabel: `T+${(i + 1) * 2}s`,
      p50Ms: ptP50,
      p95Ms: ptP95,
      p99Ms: ptP99,
      eventsPerSec: ptEps,
      frictionRatePct: ptFriction,
      errorRatePct: ptErr,
    };
  });

  // Collect SRE & Domain Alerts grounded in PDF rules
  const alerts: StressAlert[] = [];

  if (!isViable) {
    alerts.push({
      id: 'alert-viability',
      module: 'actors_viability',
      severity: 'CRÍTICA',
      title: 'Regla de viabilidad activa: retorno a fase de diseño',
      detail: `Solo ${viabilityConditionsMet}/4 condiciones vigentes (especialista, fondos, protocolo, responsable + suplente). Ningún servicio puede anunciarse como operativo.`,
      pdfRuleRef: 'Pág. 8 · Regla de viabilidad',
    });
  }

  if (fundingGapMxn > 0) {
    alerts.push({
      id: 'alert-funding-gap',
      module: 'poa_liquidity',
      severity: fundingGapMxn >= REPORT_META.annualPlanMxn ? 'CRÍTICA' : 'PREVENTIVA',
      title: `Brecha financiera activa: $${fundingGapMxn.toLocaleString('es-MX')} MXN`,
      detail: `Confirmado: $${effectiveFunds.toLocaleString('es-MX')} MXN frente al plan anual de $2,150,920 MXN.`,
      pdfRuleRef: 'Págs. 1, 11 y 15 · Brecha financiera',
    });
  }

  if (donorCapViolated) {
    alerts.push({
      id: 'alert-donor-cap',
      module: 'poa_liquidity',
      severity: 'CRÍTICA',
      title: `Concentración de financiador (${cfg.maxSingleDonorSharePct}%) excede tope del 35%`,
      detail: 'La regla del 35% por financiador exige diversificar donantes para evitar captura o caída abrupta.',
      pdfRuleRef: 'Pág. 10 · Barrera institucional propia',
    });
  }

  if (frictionRatePct >= 5) {
    alerts.push({
      id: 'alert-friction',
      module: 'barriers_friction',
      severity: frictionRatePct > 10 ? 'CRÍTICA' : 'PREVENTIVA',
      title: `Tasa de fricción en ${frictionRatePct}% (${frictionSemaphore})`,
      detail:
        frictionRatePct > 10
          ? 'Supera el umbral crítico del 10%. Requiere auditoría de directorio y reducción de referencias fallidas.'
          : 'En banda preventiva (5–10%). Monitorear motivos de fricción clasificados por mes.',
      pdfRuleRef: 'Pág. 15 · Tablero de indicadores',
    });
  }

  if (cfg.referralDropPct > 10) {
    alerts.push({
      id: 'alert-referral-drop',
      module: 'toc_meal_risks',
      severity: 'CRÍTICA',
      title: `Caída de referencias efectivas (${cfg.referralDropPct}%) supera 10%`,
      detail: 'Dispara alerta crítica en el tablero MEAL y revisión inmediata del panel de proveedores.',
      pdfRuleRef: 'Pág. 15 · Referencias efectivas',
    });
  }

  if (comprehensionGainPts < 15) {
    alerts.push({
      id: 'alert-comprehension',
      module: 'toc_meal_risks',
      severity: 'PREVENTIVA',
      title: `Ganancia de comprensión reducida (+${comprehensionGainPts} pts)`,
      detail: 'Sin mejora sostenida en 2 meses exige revisión de materiales en lenguaje claro.',
      pdfRuleRef: 'Pág. 15 · Comprensión antes / después',
    });
  }

  if (Math.abs(fxDeviationPct) > 8 || cfg.scjnDelayMonths > 6) {
    alerts.push({
      id: 'alert-corridor',
      module: 'tda_corridor',
      severity: cfg.destinationRestrictionPct > 40 ? 'CRÍTICA' : 'PREVENTIVA',
      title: `Presión transfronteriza (T.C. ${cfg.fxRateMxnPerUsd.toFixed(2)}, destinos viables ${viableRoutesPct}%)`,
      detail: `Desviación cambiaria de ${fxDeviationPct >= 0 ? '+' : ''}${fxDeviationPct.toFixed(1)}% respecto al supuesto 17.50 y retraso SCJN 98/2026 de ${cfg.scjnDelayMonths} meses.`,
      pdfRuleRef: 'Págs. 4 y 14 · Alcance y Factores externos',
    });
  }

  if (p95Ms > 250) {
    alerts.push({
      id: 'alert-edge-latency',
      module: 'cloudflare_edge',
      severity: p95Ms > 500 ? 'CRÍTICA' : 'PREVENTIVA',
      title: `Latencia Edge p95 elevada (${p95Ms} ms)`,
      detail: `Caché KV al ${cfg.kvCacheHitRatePct}% con ${cfg.concurrencyUsers} usuarios concurrentes. Aumentar caché KV para rutas agregadas sin PII.`,
      pdfRuleRef: 'Arquitectura Cloudflare Edge',
    });
  }

  if (alerts.length === 0) {
    alerts.push({
      id: 'alert-nominal',
      module: 'cloudflare_edge',
      severity: 'NOMINAL',
      title: 'Parámetros simulados dentro de umbrales operativos',
      detail: 'Todas las condiciones de viabilidad y umbrales MEAL se mantienen en banda ordinaria.',
      pdfRuleRef: 'Págs. 8 y 15',
    });
  }

  return {
    config: cfg,
    computedAt: new Date().toISOString(),
    executionMode,
    viableRoutesPct,
    fxDeviationPct: Math.round(fxDeviationPct * 10) / 10,
    packageCostAdjustedMxn,
    serviceOperationalState,
    viabilityConditionsMet,
    stepThroughputs,
    frictionRatePct,
    frictionSemaphore,
    complaintQueueSize,
    fundingGapMxn,
    donorCapViolated,
    poaStarvation,
    comprehensionGainPts,
    effectiveReferralStatus,
    activatedRisksCount: activatedRisks.length,
    activatedRisks,
    p50Ms,
    p95Ms,
    p99Ms,
    eventsPerSec,
    edgeCacheSavingsPct,
    estimatedMemoryMb,
    errorRatePct,
    series,
    alerts,
  };
}
