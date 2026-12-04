import React, { useState } from 'react';
import {
  CERTAINTY_DEFINITIONS,
  HERO_KPIS,
  READING_CHAIN,
  REPORT_META,
  THREE_CORRECTIONS,
} from '../../data/fidmasData';
import { StressRunSummary } from '../../engine/stressEngine';
import { CertaintyTag, GlobalFilters } from '../../types/fidmas';
import {
  CertaintyText,
  FilterEmptyNotice,
  matchesFilters,
  SectionHeader,
} from '../common/ReportPrimitives';
import { CoverVisual, GlossaryBar, PersonaAppAyuda, PrivacyBlock, SummaryMoneyChart, Timeline2027 } from '../visuals/FidmasVisuals';

interface Props {
  filters: GlobalFilters;
  stressSummary: StressRunSummary;
  onResetFilters: () => void;
  onNavigateStress: () => void;
}

export const ResumenAlcanceView: React.FC<Props> = ({
  filters,
  stressSummary,
  onResetFilters,
  onNavigateStress,
}) => {
  const [activeCertainty, setActiveCertainty] = useState<CertaintyTag>('HECHO VERIFICADO');

  const visibleKpis = HERO_KPIS.filter((k) => matchesFilters(k, filters));
  const visibleCorrections = THREE_CORRECTIONS.filter((c) =>
    matchesFilters({ eje: c.eje, certeza: c.certeza, bloque: 'I. Problema' }, filters)
  );

  const isStressActive = filters.escenario !== 'baseline';

  return (
    <div className="space-y-10">
      {/* Editorial Hero Banner */}
      <section className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-wider uppercase text-[#0D8A82] dark:text-[#5EEAD4]">
              Informe Visual · Estilo Índice Internacional · Págs. 1–2
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#08416D] dark:text-slate-50 leading-[1.12] mt-2 text-balance">
              {REPORT_META.subtitle}
            </h1>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              {REPORT_META.lead}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
              <span>{REPORT_META.institution}</span>
              <span aria-hidden="true">·</span>
              <span>Autoría: {REPORT_META.author}</span>
              <span aria-hidden="true">·</span>
              <span>{REPORT_META.totalPages} páginas</span>
            </div>
          </div>

          <div className="lg:w-72 shrink-0 border border-slate-200 dark:border-slate-800 rounded-lg p-4 bg-[#F4F8FA] dark:bg-[#09131C]">
            <p className="text-xs font-semibold text-[#08416D] dark:text-[#6EC1E4]">
              Estado del simulador activo
            </p>
            <p className="font-mono-tabular text-sm font-semibold text-slate-900 dark:text-slate-100 mt-1">
              {stressSummary.serviceOperationalState}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
              Brecha vs. POA: <span className="font-mono-tabular font-medium">${stressSummary.fundingGapMxn.toLocaleString('es-MX')} MXN</span> · Fricción: <span className="font-mono-tabular font-medium">{stressSummary.frictionRatePct}%</span>
            </p>
            <button
              type="button"
              onClick={onNavigateStress}
              className="mt-3 w-full px-3 py-2 text-xs font-semibold rounded-lg bg-[#08416D] text-white hover:bg-[#063254] dark:bg-[#0D8A82] dark:hover:bg-[#0A7069] transition-colors whitespace-nowrap"
            >
              Abrir Laboratorio de Estrés
            </button>
          </div>
        </div>

        {/* Scope Notice (Entrega 2) */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="bg-[#EAF4F6] dark:bg-[#0B2230] border border-[#B8DCE2] dark:border-[#1B4258] rounded-lg p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <h2 className="font-display text-lg font-semibold text-[#08416D] dark:text-[#7CE0D8]">
                Alcance acotado — léelo primero
              </h2>
              <CertaintyText tag="HECHO VERIFICADO" eje="Transversal" page={1} />
            </div>
            <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
              {REPORT_META.scopeStatement} Este informe usa ese alcance, y las metas reales del POA del Año 1.
            </p>
          </div>
        </div>
      </section>

      <CoverVisual />
      <GlossaryBar />
      <section>
        <SectionHeader
          kicker="Estado financiero y prioridad"
          title="Cifras base del diagnóstico (Entrega 2)"
          subtitle="Distinción estricta entre fondos confirmados hoy ($0 MXN) y metas del plan plano y terminal 2027–2029."
        />

        {visibleKpis.length === 0 ? (
          <FilterEmptyNotice onResetFilters={onResetFilters} contextLabel="KPIs ejecutivos" />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {visibleKpis.map((kpi) => (
              <article
                key={kpi.id}
                className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <CertaintyText tag={kpi.certeza} eje={kpi.eje} page={kpi.page} />
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-3">
                    {kpi.label}
                  </p>
                  <p className="font-mono-tabular text-2xl sm:text-3xl font-semibold text-[#08416D] dark:text-white mt-1">
                    {kpi.value}
                  </p>
                  <p className="text-xs font-medium text-[#0D8A82] dark:text-[#5EEAD4] mt-1">
                    {kpi.sublabel}
                  </p>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 leading-relaxed">
                  {kpi.note}
                </p>
              </article>
            ))}
          </div>
        )}

        {isStressActive && (
          <div className="mt-4 border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 rounded-lg px-4 py-3 text-xs text-amber-900 dark:text-amber-200 flex flex-wrap items-center justify-between gap-2">
            <span>
              Escenario de estrés activo: financiamiento simulado de{' '}
              <strong className="font-mono-tabular">
                ${stressSummary.config.confirmedFundingMxn.toLocaleString('es-MX')} MXN
              </strong>{' '}
              · T.C.{' '}
              <strong className="font-mono-tabular">
                {stressSummary.config.fxRateMxnPerUsd.toFixed(2)}
              </strong>{' '}
              · Rutas viables{' '}
              <strong className="font-mono-tabular">{stressSummary.viableRoutesPct}%</strong>.
            </span>
          </div>
        )}
      </section>

      <SummaryMoneyChart />
      {/* Three Core Corrections */}
      <section>
        <SectionHeader
          kicker="Rigor de la Entrega 2"
          title="Las tres correcciones que sostienen todo el documento"
          subtitle="La Entrega 2 corrige promesas incontrolables de la Entrega 1 y acota la medición a lo que FIDMAS sí ejecuta."
        />

        {visibleCorrections.length === 0 ? (
          <FilterEmptyNotice onResetFilters={onResetFilters} contextLabel="las tres correcciones" />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {visibleCorrections.map((item) => {
              const isPositive = item.type === 'SÍ';
              return (
                <article
                  key={item.id}
                  className={`rounded-xl p-6 border ${
                    isPositive
                      ? 'bg-[#0D8A82] text-white border-[#0A7069]'
                      : 'bg-white dark:bg-[#0E1C28] border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono-tabular mb-2">
                    <span
                      className={
                        isPositive
                          ? 'text-teal-100 font-semibold'
                          : 'text-[#B91C1C] dark:text-[#F87171] font-semibold'
                      }
                    >
                      {item.certeza} · Pág. {item.page}
                    </span>
                    <span className={isPositive ? 'text-teal-100' : 'text-slate-400'}>
                      Eje {item.eje}
                    </span>
                  </div>
                  <h3
                    className={`font-display text-xl font-semibold ${
                      isPositive ? 'text-white' : 'text-[#08416D] dark:text-slate-100'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      isPositive ? 'text-teal-50' : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* 60-Second Reading Chain + Certainty Legend */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-6">
          <h3 className="font-display text-xl font-semibold text-[#08416D] dark:text-slate-100">
            Cómo leer este informe en 60 segundos
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            {READING_CHAIN.map((node, i) => (
              <div
                key={node.step}
                className={`p-4 rounded-lg border ${
                  i === 0
                    ? 'bg-[#08416D] text-white border-[#063254]'
                    : i === 1
                    ? 'bg-[#0D8A82] text-white border-[#0A7069]'
                    : 'bg-[#F4F8FA] dark:bg-[#09131C] border-slate-200 dark:border-slate-800'
                }`}
              >
                <p
                  className={`font-mono-tabular text-xs font-semibold ${
                    i < 2 ? 'text-teal-100' : 'text-[#0D8A82] dark:text-[#5EEAD4]'
                  }`}
                >
                  {node.step}
                </p>
                <p
                  className={`text-sm mt-1.5 leading-relaxed ${
                    i < 2 ? 'text-white' : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {node.summary}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                  <th className="py-2 pr-3 font-semibold">Bloque</th>
                  <th className="py-2 px-3 font-semibold">Páginas</th>
                  <th className="py-2 pl-3 font-semibold">Pregunta que responde</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-slate-700 dark:text-slate-300">
                <tr>
                  <td className="py-2.5 pr-3 font-semibold">I. Identificar el problema</td>
                  <td className="py-2.5 px-3 font-mono-tabular">3–11</td>
                  <td className="py-2.5 pl-3">¿Cuál es el problema, quién ya actúa y dónde está el hueco?</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-3 font-semibold">II. Teoría del Cambio</td>
                  <td className="py-2.5 px-3 font-mono-tabular">12–16</td>
                  <td className="py-2.5 pl-3">¿Qué cambia, por qué, bajo qué supuestos y cómo se mide?</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-3 font-semibold">III. Fuentes</td>
                  <td className="py-2.5 px-3 font-mono-tabular">17</td>
                  <td className="py-2.5 pl-3">¿De dónde sale cada afirmación? Índice Oxford con subíndices.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <Timeline2027 />
      {/* Interactive Certainty Legend */}
        <div className="lg:col-span-5 bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-display text-xl font-semibold text-[#08416D] dark:text-slate-100">
              Leyenda interactiva de certeza
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Cada afirmación del dashboard separa hechos verificados, metas por conseguir y supuestos sujetos al piloto de 2027.
            </p>

            <div className="flex flex-wrap gap-1.5 mt-4 p-1 bg-slate-100 dark:bg-slate-900 rounded-lg">
              {(Object.keys(CERTAINTY_DEFINITIONS) as CertaintyTag[]).map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setActiveCertainty(tag)}
                  className={`flex-1 px-2.5 py-2 text-[11px] font-mono-tabular font-semibold rounded-md transition-colors whitespace-nowrap ${
                    activeCertainty === tag
                      ? 'bg-white dark:bg-[#0E1C28] text-[#08416D] dark:text-[#5EEAD4] shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>

            <div className="mt-4 p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-[#F4F8FA] dark:bg-[#09131C]">
              <CertaintyText tag={activeCertainty} />
              <p className="text-sm text-slate-800 dark:text-slate-200 mt-2 leading-relaxed">
                {CERTAINTY_DEFINITIONS[activeCertainty].description}
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            <strong className="text-slate-700 dark:text-slate-200">Nota de uso (Pág. 17):</strong>{' '}
            {REPORT_META.usageNote}
          </div>
        </div>
      </section>
      <PersonaAppAyuda />
      <PrivacyBlock />
    </div>
  );
};
