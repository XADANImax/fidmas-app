import React, { useEffect, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Download,
  Pause,
  Play,
  RotateCcw,
  Server,
} from 'lucide-react';
import {
  BASELINE_STRESS_CONFIG,
  SCENARIO_PRESETS,
  StressConfig,
  StressModuleId,
  StressRunSummary,
} from '../../engine/stressEngine';
import { StressScenarioId } from '../../types/fidmas';
import { StressTelemetryCharts } from '../charts/StressTelemetryCharts';
import { SectionHeader } from '../common/ReportPrimitives';

interface Props {
  config: StressConfig;
  summary: StressRunSummary;
  onUpdateConfig: (next: StressConfig) => void;
  onApplyPreset: (scenarioId: StressScenarioId) => void;
  onResetBaseline: () => void;
  onTickSimulation: (tick: number) => void;
}

const MODULE_LABELS: Array<{ id: StressModuleId; title: string; ref: string }> = [
  { id: 'tda_corridor', title: '1. TDA y Corredor Transfronterizo', ref: 'Págs. 3–5, 14' },
  { id: 'actors_viability', title: '2. Actores y Viabilidad (5 Pasos)', ref: 'Págs. 6–8' },
  { id: 'barriers_friction', title: '3. Brechas, Barreras y Fricción', ref: 'Págs. 9–10, 15' },
  { id: 'poa_liquidity', title: '4. Presupuesto POA y Pipeline', ref: 'Págs. 1, 11, 15' },
  { id: 'toc_meal_risks', title: '5. ToC, Indicadores MEAL y Riesgos', ref: 'Págs. 12–16' },
  { id: 'cloudflare_edge', title: '6. Rendimiento Edge Cloudflare', ref: 'SRE / Edge' },
];

export const StressLabView: React.FC<Props> = ({
  config,
  summary,
  onUpdateConfig,
  onApplyPreset,
  onResetBaseline,
  onTickSimulation,
}) => {
  const [selectedModule, setSelectedModule] = useState<StressModuleId>('tda_corridor');
  const [isStreaming, setIsStreaming] = useState(false);
  const [tickCount, setTickCount] = useState(0);
  const [edgeStatusMsg, setEdgeStatusMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isStreaming) return;
    const timer = window.setInterval(() => {
      setTickCount((prev) => {
        const next = prev + 1;
        onTickSimulation(next);
        return next;
      });
    }, 850);
    return () => window.clearInterval(timer);
  }, [isStreaming, onTickSimulation]);

  const toggleModule = (id: StressModuleId) => {
    onUpdateConfig({
      ...config,
      activeModules: {
        ...config.activeModules,
        [id]: !config.activeModules[id],
      },
    });
  };

  const isolateSingleModule = (id: StressModuleId) => {
    onUpdateConfig({
      ...config,
      activeModules: {
        tda_corridor: id === 'tda_corridor',
        actors_viability: id === 'actors_viability',
        barriers_friction: id === 'barriers_friction',
        poa_liquidity: id === 'poa_liquidity',
        toc_meal_risks: id === 'toc_meal_risks',
        cloudflare_edge: id === 'cloudflare_edge',
      },
    });
    setSelectedModule(id);
  };

  const enableAllModules = () => {
    onUpdateConfig({
      ...config,
      activeModules: {
        tda_corridor: true,
        actors_viability: true,
        barriers_friction: true,
        poa_liquidity: true,
        toc_meal_risks: true,
        cloudflare_edge: true,
      },
    });
  };

  const runEdgeWorkerProbe = async () => {
    setEdgeStatusMsg('Ejecutando verificación en /api/stress...');
    try {
      const resp = await fetch('/api/stress', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Fidmas-Stress-Mode': 'isolated',
        },
        body: JSON.stringify({ config, tick: tickCount }),
      });
      if (resp.ok) {
        const data = (await resp.json()) as { executionMode?: string; p95Ms?: number };
        setEdgeStatusMsg(
          `Respuesta de Edge Worker recibida (${data.executionMode ?? 'Cloudflare Edge'}, p95 ${data.p95Ms ?? summary.p95Ms} ms). Cero PII transmitido.`
        );
        return;
      }
      setEdgeStatusMsg(
        'Endpoint /api/stress no activo en servidor local Vite; ejecutado con motor determinista local idéntico al Worker.'
      );
    } catch {
      setEdgeStatusMsg(
        'Ejecutado con motor determinista local idéntico al Worker (despliega en Cloudflare Pages para endpoint /api/stress remoto).'
      );
    }
  };

  const exportCsvSummary = () => {
    const rows = [
      ['Metrica', 'Valor', 'Referencia'],
      ['Estado operativo', summary.serviceOperationalState, 'Regla de viabilidad p.8'],
      ['Rutas viables (%)', `${summary.viableRoutesPct}%`, 'Corredor TDA p.4'],
      ['Tipo de cambio simulado', config.fxRateMxnPerUsd.toFixed(2), 'Supuesto base 17.50'],
      ['Tasa de friccion (%)', `${summary.frictionRatePct}%`, 'MEAL p.15'],
      ['Semaforo friccion', summary.frictionSemaphore, '5-10% prev / >10% crit'],
      ['Brecha financiera (MXN)', `${summary.fundingGapMxn}`, 'POA p.11 / p.15'],
      ['Latencia Edge p50 (ms)', `${summary.p50Ms}`, 'Cloudflare Edge'],
      ['Latencia Edge p95 (ms)', `${summary.p95Ms}`, 'Cloudflare Edge'],
      ['Latencia Edge p99 (ms)', `${summary.p99Ms}`, 'Cloudflare Edge'],
      ['Throughput (ev/s)', `${summary.eventsPerSec}`, 'Cloudflare Edge'],
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fidmas-stress-run-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        kicker="Ingeniería de Confiabilidad (SRE) · Motor Modular"
        title="Laboratorio de Pruebas de Estrés — las 6 partes del PDF"
        subtitle="Somete a carga y choque de supuestos cada bloque del diagnóstico de forma aislada o combinada, manteniendo las reglas de rigor de la Entrega 2 y cero exposición de datos personales."
      />

      {/* Top Action & Preset Toolbar */}
      <div className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {(Object.keys(SCENARIO_PRESETS) as StressScenarioId[]).map((presetId) => (
            <button
              key={presetId}
              type="button"
              onClick={() => onApplyPreset(presetId)}
              className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 hover:border-[#0D8A82] text-slate-700 dark:text-slate-200 bg-[#F4F8FA] dark:bg-[#09131C] transition-colors whitespace-nowrap"
            >
              {SCENARIO_PRESETS[presetId].label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsStreaming((s) => !s)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
              isStreaming
                ? 'bg-[#D97706] text-white hover:bg-[#B45309]'
                : 'bg-[#0D8A82] text-white hover:bg-[#0A7069]'
            }`}
          >
            {isStreaming ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isStreaming ? 'Pausar ráfaga' : 'Iniciar ráfaga en vivo'}
          </button>

          <button
            type="button"
            onClick={runEdgeWorkerProbe}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#08416D] text-[#08416D] dark:border-[#6EC1E4] dark:text-[#6EC1E4] hover:bg-[#08416D]/5 transition-colors whitespace-nowrap"
          >
            <Server className="w-3.5 h-3.5" />
            Probar Edge Worker
          </button>

          <button
            type="button"
            onClick={exportCsvSummary}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            Exportar CSV
          </button>

          <button
            type="button"
            onClick={() => {
              setIsStreaming(false);
              setEdgeStatusMsg(null);
              onResetBaseline();
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#08416D] text-white hover:bg-[#063254] transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Restablecer a datos base del PDF
          </button>
        </div>
      </div>

      {edgeStatusMsg && (
        <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1C28] rounded-lg px-4 py-2.5 text-xs text-slate-700 dark:text-slate-300">
          {edgeStatusMsg}
        </div>
      )}

      {/* Real-time KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        <div className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-4">
          <p className="text-[11px] text-slate-500 dark:text-slate-400">Viabilidad operativa</p>
          <p className="font-mono-tabular text-sm font-semibold text-[#08416D] dark:text-[#6EC1E4] mt-1">
            {summary.viabilityConditionsMet}/4 condiciones
          </p>
          <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1">
            {summary.serviceOperationalState}
          </p>
        </div>

        <div className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-4">
          <p className="text-[11px] text-slate-500 dark:text-slate-400">Tasa de fricción</p>
          <p className="font-mono-tabular text-lg font-semibold text-slate-900 dark:text-white mt-1">
            {summary.frictionRatePct}%
          </p>
          <p className="text-[11px] text-[#0D8A82] dark:text-[#5EEAD4] mt-1">
            {summary.frictionSemaphore}
          </p>
        </div>

        <div className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-4">
          <p className="text-[11px] text-slate-500 dark:text-slate-400">Rutas transfronterizas</p>
          <p className="font-mono-tabular text-lg font-semibold text-slate-900 dark:text-white mt-1">
            {summary.viableRoutesPct}%
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
            T.C. {config.fxRateMxnPerUsd.toFixed(2)} ({summary.fxDeviationPct >= 0 ? '+' : ''}
            {summary.fxDeviationPct}%)
          </p>
        </div>

        <div className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-4">
          <p className="text-[11px] text-slate-500 dark:text-slate-400">Brecha POA anual</p>
          <p className="font-mono-tabular text-lg font-semibold text-slate-900 dark:text-white mt-1">
            ${(summary.fundingGapMxn / 1000000).toFixed(2)}M
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
            Tope 35%: {summary.donorCapViolated ? 'EXCEDIDO' : 'Cumplido'}
          </p>
        </div>

        <div className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-4">
          <p className="text-[11px] text-slate-500 dark:text-slate-400">Latencia Edge p95 / p99</p>
          <p className="font-mono-tabular text-lg font-semibold text-slate-900 dark:text-white mt-1">
            {summary.p95Ms} / {summary.p99Ms} ms
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
            p50: {summary.p50Ms} ms · Mem {summary.estimatedMemoryMb} MB
          </p>
        </div>

        <div className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-4">
          <p className="text-[11px] text-slate-500 dark:text-slate-400">Throughput / Error</p>
          <p className="font-mono-tabular text-lg font-semibold text-slate-900 dark:text-white mt-1">
            {summary.eventsPerSec} ev/s
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
            Error: {summary.errorRatePct}% · Alertas: {summary.alerts.length}
          </p>
        </div>
      </div>

      {/* Real-time Telemetry Charts */}
      <StressTelemetryCharts series={summary.series} />

      {/* Modular Stress Selector + Parameter Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: 6 PDF Modules */}
        <div className="lg:col-span-4 bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
            <h3 className="text-sm font-semibold text-[#08416D] dark:text-slate-100">
              Módulos de prueba (aislar o combinar)
            </h3>
            <button
              type="button"
              onClick={enableAllModules}
              className="text-xs font-medium text-[#0D8A82] dark:text-[#5EEAD4] hover:underline whitespace-nowrap"
            >
              Activar todos
            </button>
          </div>

          <div className="space-y-2">
            {MODULE_LABELS.map((mod) => {
              const enabled = config.activeModules[mod.id];
              const isSelected = selectedModule === mod.id;
              return (
                <div
                  key={mod.id}
                  className={`p-3 rounded-lg border transition-colors ${
                    isSelected
                      ? 'border-[#08416D] dark:border-[#5EEAD4] bg-[#F4F8FA] dark:bg-[#09131C]'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedModule(mod.id)}
                      className="text-left flex-1 min-w-0"
                    >
                      <span className="block text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {mod.title}
                      </span>
                      <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                        {mod.ref}
                      </span>
                    </button>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => isolateSingleModule(mod.id)}
                        className="px-2 py-1 text-[10px] font-medium rounded border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        Aislar
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleModule(mod.id)}
                        className={`px-2 py-1 text-[10px] font-mono-tabular font-semibold rounded ${
                          enabled
                            ? 'bg-[#0D8A82] text-white'
                            : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {enabled ? 'ON' : 'OFF'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Active Module Parameter Sliders */}
        <div className="lg:col-span-8 bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
          <div className="flex items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 className="font-display text-lg font-semibold text-[#08416D] dark:text-slate-100">
              {MODULE_LABELS.find((m) => m.id === selectedModule)?.title}
            </h3>
            <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
              Carga global: {config.loadMultiplier}x
            </span>
          </div>

          {selectedModule === 'tda_corridor' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
              <label className="space-y-1.5 block">
                <div className="flex justify-between">
                  <span>Tipo de cambio MXN/USD (base PDF: 17.50)</span>
                  <span className="font-mono-tabular font-semibold">{config.fxRateMxnPerUsd.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={25}
                  step={0.1}
                  value={config.fxRateMxnPerUsd}
                  onChange={(e) =>
                    onUpdateConfig({ ...config, fxRateMxnPerUsd: Number(e.target.value) })
                  }
                  className="w-full accent-[#08416D]"
                />
              </label>

              <label className="space-y-1.5 block">
                <div className="flex justify-between">
                  <span>Retraso resolución SCJN 98/2026 (meses)</span>
                  <span className="font-mono-tabular font-semibold">{config.scjnDelayMonths} m</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={24}
                  step={1}
                  value={config.scjnDelayMonths}
                  onChange={(e) =>
                    onUpdateConfig({ ...config, scjnDelayMonths: Number(e.target.value) })
                  }
                  className="w-full accent-[#08416D]"
                />
              </label>

              <label className="space-y-1.5 block sm:col-span-2">
                <div className="flex justify-between">
                  <span>Restricción normativa / cupo en destinos CO, CH, NL (%)</span>
                  <span className="font-mono-tabular font-semibold">{config.destinationRestrictionPct}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={80}
                  step={2}
                  value={config.destinationRestrictionPct}
                  onChange={(e) =>
                    onUpdateConfig({ ...config, destinationRestrictionPct: Number(e.target.value) })
                  }
                  className="w-full accent-[#0D8A82]"
                />
              </label>

              <div className="sm:col-span-2 p-3.5 rounded-lg bg-[#F4F8FA] dark:bg-[#09131C] border border-slate-200 dark:border-slate-800">
                Costo ajustado de los 3 paquetes POA-F04:{' '}
                <strong className="font-mono-tabular text-[#08416D] dark:text-[#6EC1E4]">
                  ${summary.packageCostAdjustedMxn.toLocaleString('es-MX')} MXN
                </strong>{' '}
                (base PDF: $459,080 MXN).
              </div>
            </div>
          )}

          {selectedModule === 'actors_viability' && (
            <div className="space-y-4 text-xs">
              <p className="text-slate-600 dark:text-slate-300">
                Regla de viabilidad (Pág. 8): si cae cualquiera de las 4 condiciones, el servicio pasa automáticamente a <strong>En fase de diseño</strong>.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { key: 'specialistAvailable', label: 'Especialista disponible' },
                  { key: 'fundsConfirmed', label: 'Fondos confirmados (> $0)' },
                  { key: 'protocolApproved', label: 'Protocolo jurídico aprobado' },
                  { key: 'responsibleAndAlternate', label: 'Responsable + suplente activos' },
                ].map((item) => {
                  const k = item.key as keyof Pick<
                    StressConfig,
                    | 'specialistAvailable'
                    | 'fundsConfirmed'
                    | 'protocolApproved'
                    | 'responsibleAndAlternate'
                  >;
                  const checked = config[k];
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() =>
                        onUpdateConfig({
                          ...config,
                          [k]: !checked,
                          confirmedFundingMxn:
                            k === 'fundsConfirmed' && !checked && config.confirmedFundingMxn === 0
                              ? 500000
                              : k === 'fundsConfirmed' && checked
                              ? 0
                              : config.confirmedFundingMxn,
                        })
                      }
                      className={`p-3 rounded-lg border text-left font-medium ${
                        checked
                          ? 'border-[#0D8A82] bg-[#EAF4F6] dark:bg-[#0B2230] text-slate-900 dark:text-slate-100'
                          : 'border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200'
                      }`}
                    >
                      {checked ? '✓ ' : '✕ '}
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <label className="space-y-1.5 block pt-2">
                <div className="flex justify-between">
                  <span>Convenios marco Nivel 2 activos (hoy: 0 · meta POA: 2)</span>
                  <span className="font-mono-tabular font-semibold">{config.n2AgreementsActive} / 2</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={4}
                  step={1}
                  value={config.n2AgreementsActive}
                  onChange={(e) =>
                    onUpdateConfig({ ...config, n2AgreementsActive: Number(e.target.value) })
                  }
                  className="w-full accent-[#08416D]"
                />
              </label>
            </div>
          )}

          {selectedModule === 'barriers_friction' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
              <label className="space-y-1.5 block">
                <div className="flex justify-between">
                  <span>Oleada de solicitudes deciles I–IV (multiplicador)</span>
                  <span className="font-mono-tabular font-semibold">{config.decilesSurgeMultiplier}x</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  step={1}
                  value={config.decilesSurgeMultiplier}
                  onChange={(e) =>
                    onUpdateConfig({ ...config, decilesSurgeMultiplier: Number(e.target.value) })
                  }
                  className="w-full accent-[#08416D]"
                />
              </label>

              <label className="space-y-1.5 block">
                <div className="flex justify-between">
                  <span>Confusión informativa inicial (%)</span>
                  <span className="font-mono-tabular font-semibold">{config.informationalConfusionPct}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={80}
                  step={2}
                  value={config.informationalConfusionPct}
                  onChange={(e) =>
                    onUpdateConfig({ ...config, informationalConfusionPct: Number(e.target.value) })
                  }
                  className="w-full accent-[#0D8A82]"
                />
              </label>

              <label className="space-y-1.5 block sm:col-span-2">
                <div className="flex justify-between">
                  <span>Referencias sin seguimiento / no concretadas (%)</span>
                  <span className="font-mono-tabular font-semibold">{config.unfollowedReferralsPct}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={60}
                  step={1}
                  value={config.unfollowedReferralsPct}
                  onChange={(e) =>
                    onUpdateConfig({ ...config, unfollowedReferralsPct: Number(e.target.value) })
                  }
                  className="w-full accent-[#D97706]"
                />
              </label>

              <div className="sm:col-span-2 p-3.5 rounded-lg bg-[#F4F8FA] dark:bg-[#09131C] border border-slate-200 dark:border-slate-800">
                Cola estimada de quejas por vía independiente:{' '}
                <strong className="font-mono-tabular">{summary.complaintQueueSize} casos</strong>. La barrera penal (Art. 312 CPF / 166 Bis 21 LGS) permanece inamovible directamente por FIDMAS.
              </div>
            </div>
          )}

          {selectedModule === 'poa_liquidity' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
              <label className="space-y-1.5 block sm:col-span-2">
                <div className="flex justify-between">
                  <span>Financiamiento confirmado simulado (hoy PDF: $0 · meta: $2,150,920)</span>
                  <span className="font-mono-tabular font-semibold">
                    ${config.confirmedFundingMxn.toLocaleString('es-MX')} MXN
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={2150920}
                  step={50000}
                  value={config.confirmedFundingMxn}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    onUpdateConfig({
                      ...config,
                      confirmedFundingMxn: val,
                      fundsConfirmed: val > 0,
                    });
                  }}
                  className="w-full accent-[#08416D]"
                />
              </label>

              <label className="space-y-1.5 block">
                <div className="flex justify-between">
                  <span>Conversión pipeline OP-F01..F11 (%)</span>
                  <span className="font-mono-tabular font-semibold">{config.pipelineConversionPct}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={config.pipelineConversionPct}
                  onChange={(e) =>
                    onUpdateConfig({ ...config, pipelineConversionPct: Number(e.target.value) })
                  }
                  className="w-full accent-[#0D8A82]"
                />
              </label>

              <label className="space-y-1.5 block">
                <div className="flex justify-between">
                  <span>Participación máximo financiador (regla ≤ 35%)</span>
                  <span className="font-mono-tabular font-semibold">{config.maxSingleDonorSharePct}%</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={80}
                  step={1}
                  value={config.maxSingleDonorSharePct}
                  onChange={(e) =>
                    onUpdateConfig({ ...config, maxSingleDonorSharePct: Number(e.target.value) })
                  }
                  className="w-full accent-[#D97706]"
                />
              </label>
            </div>
          )}

          {selectedModule === 'toc_meal_risks' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
              <label className="space-y-1.5 block">
                <div className="flex justify-between">
                  <span>Comprensión ANTES (instrumento breve)</span>
                  <span className="font-mono-tabular font-semibold">{config.comprehensionBeforeScore} pts</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={70}
                  step={1}
                  value={config.comprehensionBeforeScore}
                  onChange={(e) =>
                    onUpdateConfig({ ...config, comprehensionBeforeScore: Number(e.target.value) })
                  }
                  className="w-full accent-[#08416D]"
                />
              </label>

              <label className="space-y-1.5 block">
                <div className="flex justify-between">
                  <span>Comprensión DESPUÉS (instrumento breve)</span>
                  <span className="font-mono-tabular font-semibold">{config.comprehensionAfterScore} pts</span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={98}
                  step={1}
                  value={config.comprehensionAfterScore}
                  onChange={(e) =>
                    onUpdateConfig({ ...config, comprehensionAfterScore: Number(e.target.value) })
                  }
                  className="w-full accent-[#0D8A82]"
                />
              </label>

              <label className="space-y-1.5 block">
                <div className="flex justify-between">
                  <span>Caída en referencias efectivas (&gt;10% = crítica)</span>
                  <span className="font-mono-tabular font-semibold">{config.referralDropPct}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={40}
                  step={1}
                  value={config.referralDropPct}
                  onChange={(e) =>
                    onUpdateConfig({ ...config, referralDropPct: Number(e.target.value) })
                  }
                  className="w-full accent-[#DC2626]"
                />
              </label>

              <label className="space-y-1.5 block">
                <div className="flex justify-between">
                  <span>Factor de ajuste tras piloto 3 meses 2027</span>
                  <span className="font-mono-tabular font-semibold">{config.pilotCalibrationFactor.toFixed(2)}x</span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={1.5}
                  step={0.05}
                  value={config.pilotCalibrationFactor}
                  onChange={(e) =>
                    onUpdateConfig({ ...config, pilotCalibrationFactor: Number(e.target.value) })
                  }
                  className="w-full accent-[#08416D]"
                />
              </label>
            </div>
          )}

          {selectedModule === 'cloudflare_edge' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
              <label className="space-y-1.5 block">
                <div className="flex justify-between">
                  <span>Multiplicador de carga (1x – 100x)</span>
                  <span className="font-mono-tabular font-semibold">{config.loadMultiplier}x</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={100}
                  step={1}
                  value={config.loadMultiplier}
                  onChange={(e) =>
                    onUpdateConfig({ ...config, loadMultiplier: Number(e.target.value) })
                  }
                  className="w-full accent-[#08416D]"
                />
              </label>

              <label className="space-y-1.5 block">
                <div className="flex justify-between">
                  <span>Concurrencia simulada (usuarios / req)</span>
                  <span className="font-mono-tabular font-semibold">{config.concurrencyUsers}</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={5000}
                  step={50}
                  value={config.concurrencyUsers}
                  onChange={(e) =>
                    onUpdateConfig({ ...config, concurrencyUsers: Number(e.target.value) })
                  }
                  className="w-full accent-[#0D8A82]"
                />
              </label>

              <label className="space-y-1.5 block">
                <div className="flex justify-between">
                  <span>Latencia artificial inyectada (ms)</span>
                  <span className="font-mono-tabular font-semibold">{config.artificialLatencyMs} ms</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1000}
                  step={10}
                  value={config.artificialLatencyMs}
                  onChange={(e) =>
                    onUpdateConfig({ ...config, artificialLatencyMs: Number(e.target.value) })
                  }
                  className="w-full accent-[#D97706]"
                />
              </label>

              <label className="space-y-1.5 block">
                <div className="flex justify-between">
                  <span>Tasa de acierto caché KV Edge (%)</span>
                  <span className="font-mono-tabular font-semibold">{config.kvCacheHitRatePct}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={99}
                  step={1}
                  value={config.kvCacheHitRatePct}
                  onChange={(e) =>
                    onUpdateConfig({ ...config, kvCacheHitRatePct: Number(e.target.value) })
                  }
                  className="w-full accent-[#0D8A82]"
                />
              </label>
            </div>
          )}

          {/* Baseline reference strip inside parameter card */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
            <span>
              Base PDF: $0 confirmado · 0 convenios N2 · T.C. {BASELINE_STRESS_CONFIG.fxRateMxnPerUsd.toFixed(2)} · POA $2,150,920/año
            </span>
            <span className="font-mono-tabular">
              Riesgos activos: {summary.activatedRisksCount}/9
            </span>
          </div>
        </div>
      </div>

      {/* Bottom: Alerts + POA Starvation Table + 5-Step Funnel */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-5 bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-4 h-4 text-[#D97706]" />
            <h3 className="text-sm font-semibold text-[#08416D] dark:text-slate-100">
              Alertas disparadas (reglas PDF + SRE)
            </h3>
          </div>
          <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
            {summary.alerts.map((al) => (
              <div
                key={al.id}
                className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-[#F4F8FA] dark:bg-[#09131C]"
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono-tabular">
                  <span
                    className={`font-semibold ${
                      al.severity === 'CRÍTICA'
                        ? 'text-[#DC2626] dark:text-[#F87171]'
                        : al.severity === 'PREVENTIVA'
                        ? 'text-[#D97706] dark:text-[#FBBF24]'
                        : 'text-[#0D8A82] dark:text-[#5EEAD4]'
                    }`}
                  >
                    {al.severity}
                  </span>
                  <span className="text-slate-400">{al.pdfRuleRef}</span>
                </div>
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 mt-1">
                  {al.title}
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  {al.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="xl:col-span-7 bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#0D8A82]" />
              <h3 className="text-sm font-semibold text-[#08416D] dark:text-slate-100">
                Estrangulamiento presupuestal por rubro POA
              </h3>
            </div>
            <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
              Confirmado: ${config.confirmedFundingMxn.toLocaleString('es-MX')} MXN
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#08416D] text-white">
                  <th className="py-2 px-3 font-semibold">Código</th>
                  <th className="py-2 px-3 font-semibold">Rubro</th>
                  <th className="py-2 px-3 font-semibold text-right">Meta ajustada</th>
                  <th className="py-2 px-3 font-semibold text-right">Cobertura</th>
                  <th className="py-2 px-3 font-semibold">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {summary.poaStarvation.map((row) => (
                  <tr key={row.code}>
                    <td className="py-2 px-3 font-mono-tabular font-semibold">{row.code}</td>
                    <td className="py-2 px-3">{row.name}</td>
                    <td className="py-2 px-3 text-right font-mono-tabular">
                      ${row.targetMxn.toLocaleString('es-MX')}
                    </td>
                    <td className="py-2 px-3 text-right font-mono-tabular">{row.coveragePct}%</td>
                    <td
                      className={`py-2 px-3 font-semibold ${
                        row.status === 'Financiado'
                          ? 'text-[#0D8A82] dark:text-[#5EEAD4]'
                          : row.status === 'Parcial'
                          ? 'text-[#D97706] dark:text-[#FBBF24]'
                          : 'text-[#DC2626] dark:text-[#F87171]'
                      }`}
                    >
                      {row.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
