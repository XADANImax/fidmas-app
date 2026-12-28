import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  BookOpen,
  Cloud,
  Compass,
  FileText,
  GitBranch,
  HandCoins,
  Menu,
  Moon,
  RotateCcw,
  Sun,
  Users,
  X,
} from 'lucide-react';
import { REPORT_META } from './data/fidmasData';
import {
  BASELINE_STRESS_CONFIG,
  runStressSimulation,
  SCENARIO_PRESETS,
  StressConfig,
} from './engine/stressEngine';
import {
  Bloque,
  CertaintyTag,
  Eje,
  GlobalFilters,
  StressScenarioId,
  ViewId,
} from './types/fidmas';
import { ResumenAlcanceView } from './components/views/ResumenAlcanceView';
import { DiagnosticoTdaView } from './components/views/DiagnosticoTdaView';
import { ActoresMetodoBarrerasView } from './components/views/ActoresMetodoBarrerasView';
import { TeoriaCambioPoaView } from './components/views/TeoriaCambioPoaView';
import { FuentesOxfordView } from './components/views/FuentesOxfordView';
import { StressLabView } from './components/views/StressLabView';
import { CloudflareArchitectureView } from './components/views/CloudflareArchitectureView';
import { ArbolSolucionesView } from './components/views/ArbolSolucionesView';
import { PlaneacionEstrategicaView } from './components/views/PlaneacionEstrategicaView';
import { PlaneacionOperativaView } from './components/views/PlaneacionOperativaView';
import { GobernanzaView } from './components/views/GobernanzaView'; import DesarrolloProcuracionView from './components/views/DesarrolloProcuracionView';

type NavItem = { id: ViewId; label: string; pages: string; icon: React.FC<{ className?: string }> };
const NAV_GROUPS: Array<{ title: string; items: NavItem[] }> = [
  { title: '1 - Identificar el problema', items: [
    { id: 'resumen', label: 'Resumen y Alcance', pages: 'Págs. 1-2', icon: FileText },
    { id: 'diagnostico', label: 'Diagnóstico TDA y Alcance', pages: 'Págs. 3-5', icon: Compass },
    { id: 'actores', label: 'Actores, 5 Pasos y Barreras', pages: 'Págs. 6-10', icon: Users },
  ] },
  { title: '2 - Teoría del cambio', items: [
    { id: 'teoria', label: 'POA, Teoría del Cambio y MEAL', pages: 'Págs. 11-16', icon: GitBranch },
  ] },
  { title: '3 - Árbol de soluciones', items: [
    { id: 'arbol', label: 'Árbol de soluciones', pages: '1.1-1.2', icon: GitBranch },
  ] },
  { title: '4 - Planeación estratégica', items: [
    { id: 'planeacionEstrategica', label: 'Planeación estratégica', pages: '2.1-2.5', icon: Compass },
  ] },
  { title: '5 - Planeación operativa anual', items: [
    { id: 'planeacionOperativa', label: 'Planeación operativa anual', pages: '3.1-3.4', icon: FileText },
      { id: 'procuracion', label: 'Plan de procuración de fondos', pages: '2027-2029', icon: HandCoins },
  ] },
  { title: '6 - Gobernanza / Desarrollo institucional', items: [
    { id: 'gobernanza', label: 'Gobernanza institucional', pages: '4.1-4.7', icon: Users }, { id: 'desarrolloProcuracion', label: 'Desarrollo institucional — Procuración de fondos', pages: '6.1', icon: HandCoins },
  ] },
  { title: '7 - Laboratorio de Estrés', items: [
    { id: 'estres', label: 'Laboratorio de Estrés', pages: '6 Módulos', icon: Activity },
  ] },
  { title: 'Anexo técnico', items: [
    { id: 'fuentes', label: 'Índice de Fuentes (Oxford)', pages: 'Pág. 17', icon: BookOpen },
    { id: 'cloudflare', label: 'Arquitectura Cloudflare', pages: 'Edge / KV', icon: Cloud },
  ] },
];
const NAV_ITEMS: NavItem[] = NAV_GROUPS.flatMap((g) => g.items);

const INITIAL_FILTERS: GlobalFilters = {
  bloque: 'Todos',
  eje: 'Todos',
  certeza: 'Todas',
  escenario: 'baseline',
};

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>('resumen');
  const [filters, setFilters] = useState<GlobalFilters>(INITIAL_FILTERS);
  const [stressConfig, setStressConfig] = useState<StressConfig>(BASELINE_STRESS_CONFIG);
  const [tickOffset, setTickOffset] = useState(0);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const stressSummary = useMemo(
    () => runStressSimulation(stressConfig, tickOffset),
    [stressConfig, tickOffset]
  );

  const handleScenarioChange = (scenarioId: StressScenarioId) => {
    setFilters((prev) => ({ ...prev, escenario: scenarioId }));
    setStressConfig({
      ...BASELINE_STRESS_CONFIG,
      ...SCENARIO_PRESETS[scenarioId].patch,
      activeModules: {
        ...BASELINE_STRESS_CONFIG.activeModules,
      },
    });
  };

  const handleResetAll = () => {
    setFilters(INITIAL_FILTERS);
    setStressConfig(BASELINE_STRESS_CONFIG);
    setTickOffset(0);
  };

  const handleResetFiltersOnly = () => {
    setFilters((prev) => ({
      ...INITIAL_FILTERS,
      escenario: prev.escenario,
    }));
  };

  const activeNavItem = NAV_ITEMS.find((n) => n.id === activeView) ?? NAV_ITEMS[0];

  return (
    <div className="min-h-screen flex bg-[#F4F8FA] text-[#0F2436] dark:bg-[#09131C] dark:text-[#E8F1F5]">
      {/* Mobile Sidebar Backdrop */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
          onClick={() => setMobileNavOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Left Sidebar Navigation (260px) */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-[264px] shrink-0 bg-white dark:bg-[#0E1C28] border-r border-slate-200 dark:border-slate-800 flex flex-col transition-transform duration-200 lg:translate-x-0 ${
          mobileNavOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="px-5 py-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div>
            <span className="font-display text-xl font-semibold tracking-tight text-[#08416D] dark:text-white">
              FIDMAS
            </span>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              Diagnóstico y Teoría del Cambio
            </p>
          </div>
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Cerrar navegación"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-4" aria-label="Secciones del informe">
          {NAV_GROUPS.map((group) => (
    <div key={group.title}>
      <p className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
        {group.title}
      </p>
      <div className="space-y-1">
        {group.items.map((item) => {
            const Icon = item.icon;
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveView(item.id);
                  setMobileNavOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-left text-xs transition-colors ${
                  active
                    ? 'bg-[#08416D] text-white font-semibold dark:bg-[#0D8A82]'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 font-medium'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </span>
                <span
                  className={`font-mono-tabular text-[10px] shrink-0 ${
                    active ? 'text-teal-100' : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {item.pages}
                </span>
              </button>
            );
          })}
              </div>    </div>  ))}</nav>

        <div className="p-4 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 space-y-2">
          <div className="flex items-center justify-between font-mono-tabular">
            <span>Financiamiento confirmado</span>
            <span className="font-semibold text-slate-800 dark:text-slate-200">$0 (por conseguir)</span>
          </div>
          <div className="flex items-center justify-between font-mono-tabular">
            <span>Plan anual 2027–29</span>
            <span className="font-semibold text-[#0D8A82] dark:text-[#5EEAD4]">$2,150,920</span>
          </div>
          <a
            href="/assets/aistudio/fidmas-diagnostico-teoria-cambio_ab1b9671.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="block pt-1 text-[#08416D] dark:text-[#6EC1E4] hover:underline font-medium"
          >
            Ver PDF fuente original (17 págs.) →
          </a>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar Contract: Breadcrumb on left, concise primary controls on right */}
        <header className="sticky top-0 z-30 bg-white/95 dark:bg-[#0E1C28]/95 backdrop-blur border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Abrir menú"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2 text-xs sm:text-sm min-w-0">
              <span className="font-semibold text-[#08416D] dark:text-white whitespace-nowrap shrink-0">
                FIDMAS
              </span>
              <span className="text-slate-400" aria-hidden="true">
                /
              </span>
              <span className="text-slate-600 dark:text-slate-300 truncate">
                {activeNavItem.label}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsDark((d) => !d)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
              aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{isDark ? 'Claro' : 'Oscuro'}</span>
            </button>

            <button
              type="button"
              onClick={handleResetAll}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-[#08416D] text-white hover:bg-[#063254] dark:bg-[#0D8A82] dark:hover:bg-[#0A7069] transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restablecer base PDF</span>
            </button>
          </div>
        </header>

        {/* Global Filters Workspace Toolbar */}
        <div className="bg-white/60 dark:bg-[#0E1C28]/60 border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 lg:px-8 py-3">
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 text-xs">
            <label className="flex flex-col gap-1">
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Bloque del informe
              </span>
              <select
                value={filters.bloque}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, bloque: e.target.value as 'Todos' | Bloque }))
                }
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#09131C] text-slate-800 dark:text-slate-100"
              >
                <option value="Todos">Todos los bloques</option>
                <option value="I. Problema">I. Identificar el problema (Págs. 3–11)</option>
                <option value="II. Teoría del Cambio">II. Teoría del Cambio (Págs. 12–16)</option>
                <option value="III. Fuentes">III. Fuentes Oxford (Pág. 17)</option>
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Eje transversal
              </span>
              <select
                value={filters.eje}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, eje: e.target.value as 'Todos' | Eje }))
                }
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#09131C] text-slate-800 dark:text-slate-100"
              >
                <option value="Todos">Todos los ejes</option>
                <option value="Bioético">Eje Bioético</option>
                <option value="Jurídico">Eje Jurídico</option>
                <option value="Fiduciario">Eje Fiduciario</option>
                <option value="Transversal">Transversal</option>
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Etiqueta de certeza
              </span>
              <select
                value={filters.certeza}
                onChange={(e) =>
                  setFilters((f) => ({
                    ...f,
                    certeza: e.target.value as 'Todas' | CertaintyTag,
                  }))
                }
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#09131C] text-slate-800 dark:text-slate-100"
              >
                <option value="Todas">Todas las etiquetas</option>
                <option value="HECHO VERIFICADO">HECHO VERIFICADO</option>
                <option value="META DEL PLAN">META DEL PLAN</option>
                <option value="PROPUESTA A VALIDAR">PROPUESTA A VALIDAR</option>
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Escenario de estrés
              </span>
              <select
                value={filters.escenario}
                onChange={(e) => handleScenarioChange(e.target.value as StressScenarioId)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#09131C] text-slate-800 dark:text-slate-100 font-medium"
              >
                {(Object.keys(SCENARIO_PRESETS) as StressScenarioId[]).map((id) => (
                  <option key={id} value={id}>
                    {SCENARIO_PRESETS[id].label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* Viewport Container */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-8">
          <div className="max-w-7xl mx-auto">
            {activeView === 'resumen' && (
              <ResumenAlcanceView
                filters={filters}
                stressSummary={stressSummary}
                onResetFilters={handleResetFiltersOnly}
                onNavigateStress={() => setActiveView('estres')}
              />
            )}

            {activeView === 'diagnostico' && (
              <DiagnosticoTdaView
                filters={filters}
                stressSummary={stressSummary}
                onResetFilters={handleResetFiltersOnly}
              />
            )}

            {activeView === 'actores' && (
              <ActoresMetodoBarrerasView
                filters={filters}
                stressSummary={stressSummary}
                onResetFilters={handleResetFiltersOnly}
              />
            )}

            {activeView === 'teoria' && (
              <TeoriaCambioPoaView
                filters={filters}
                stressSummary={stressSummary}
                onResetFilters={handleResetFiltersOnly}
              />
            )}

            {activeView === 'fuentes' && (
              <FuentesOxfordView filters={filters} onResetFilters={handleResetFiltersOnly} />
            )}

            {activeView === 'estres' && (
              <StressLabView
                config={stressConfig}
                summary={stressSummary}
                onUpdateConfig={(next) => setStressConfig(next)}
                onApplyPreset={handleScenarioChange}
                onResetBaseline={handleResetAll}
                onTickSimulation={(t) => setTickOffset(t)}
              />
            )}

            {activeView === 'cloudflare' && <CloudflareArchitectureView />}
      {activeView === 'arbol' && <ArbolSolucionesView />}
      {activeView === 'planeacionEstrategica' && <PlaneacionEstrategicaView />}
      {activeView === 'planeacionOperativa' && (
        <PlaneacionOperativaView
          filters={filters}
          stressSummary={stressSummary}
          onResetFilters={handleResetFiltersOnly} onNavigate={() => setActiveView('desarrolloProcuracion')}
        />
      )}
      {activeView === 'procuracion' && (
          <PlaneacionOperativaView
            filters={filters}
            stressSummary={stressSummary}
            onResetFilters={handleResetFiltersOnly} onNavigate={() => setActiveView('desarrolloProcuracion')}
            focusSection="procuracion"
          />
        )}
        {activeView === 'gobernanza' && <GobernanzaView />} {activeView === 'desarrolloProcuracion' && <DesarrolloProcuracionView onNavigate={() => setActiveView('procuracion')} />}
          </div>
        </main>

        {/* Quiet Institutional Footer */}
        <footer className="border-t border-slate-200 dark:border-slate-800 px-4 sm:px-6 lg:px-8 py-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>
              {REPORT_META.institution} · {REPORT_META.author}
            </span>
            <span>
              Entrega 2 acota alcance de Entrega 1 · FIDMAS no presta servicios clínicos ni legales directos
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
