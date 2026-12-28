import React, { useState } from 'react';
import {
  CORRIDOR_JURISDICTIONS,
  ENIGH_DECILES,
  PROBLEM_TREE,
  SCJN_KEY_FACT,
  TDA_DIMENSIONS,
} from '../../data/fidmasData';
import { StressRunSummary } from '../../engine/stressEngine';
import { GlobalFilters } from '../../types/fidmas';
import {
  CertaintyText,
  FilterEmptyNotice,
  matchesFilters,
  SectionHeader,
} from '../common/ReportPrimitives';
import { CorridorMap } from '../visuals/CorridorMap';

interface Props {
  filters: GlobalFilters;
  stressSummary: StressRunSummary;
  onResetFilters: () => void;
}

export const DiagnosticoTdaView: React.FC<Props> = ({
  filters,
  stressSummary,
  onResetFilters,
}) => {
  const [selectedJurisdictionId, setSelectedJurisdictionId] = useState<string>('mx');

  const roots = PROBLEM_TREE.filter(
    (n) => n.category === 'Raíz' && matchesFilters(n, filters)
  );
  const central = PROBLEM_TREE.find((n) => n.category === 'Central');
  const effects = PROBLEM_TREE.filter(
    (n) => n.category === 'Efecto' && matchesFilters(n, filters)
  );
  const dimensions = TDA_DIMENSIONS.filter((d) => matchesFilters(d, filters));
  const jurisdictions = CORRIDOR_JURISDICTIONS.filter((j) =>
    matchesFilters(j, filters)
  );

  const activeJurisdiction =
    jurisdictions.find((j) => j.id === selectedJurisdictionId) ??
    jurisdictions[0] ??
    CORRIDOR_JURISDICTIONS[0];

  const isStressActive = filters.escenario !== 'baseline';

  return (
    <div className="space-y-10">
      {/* Section 1: Problem Tree & ENIGH 2024 Deciles */}
      <section>
        <SectionHeader
          kicker="Bloque I · Pág. 3"
          title="El problema, en un árbol"
          subtitle="Causas estructurales (raíces), problema central y efectos observables sobre las familias en México."
        />

        <div className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-6">
          {/* Roots */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              Causas — las raíces
            </p>
            {roots.length === 0 ? (
              <FilterEmptyNotice onResetFilters={onResetFilters} contextLabel="las raíces del problema" />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {roots.map((node) => (
                  <div
                    key={node.id}
                    className="border border-slate-200 dark:border-slate-800 rounded-lg p-4 bg-[#F4F8FA] dark:bg-[#09131C]"
                  >
                    <CertaintyText tag={node.certeza} eje={node.eje} page={node.page} />
                    <h3 className="font-display text-lg font-semibold text-[#08416D] dark:text-slate-100 mt-1.5">
                      {node.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                      {node.detail}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Central Problem */}
          {central && matchesFilters(central, filters) && (
            <div className="bg-[#08416D] text-white rounded-xl p-6 text-center">
              <p className="text-[11px] font-mono-tabular uppercase tracking-widest text-teal-200">
                Problema central · {central.certeza}
              </p>
              <p className="font-display text-lg sm:text-xl font-medium mt-2 max-w-3xl mx-auto leading-relaxed">
                {central.detail}
              </p>
            </div>
          )}

          {/* Effects */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              Efectos — la copa
            </p>
            {effects.length === 0 ? (
              <FilterEmptyNotice onResetFilters={onResetFilters} contextLabel="los efectos del problema" />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {effects.map((node) => (
                  <div
                    key={node.id}
                    className="border border-slate-200 dark:border-slate-800 rounded-lg p-4"
                  >
                    <CertaintyText tag={node.certeza} eje={node.eje} page={node.page} />
                    <h4 className="font-display text-base font-semibold text-[#08416D] dark:text-slate-100 mt-1.5">
                      {node.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                      {node.detail}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ENIGH 2024 Deciles I-IV */}
          <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <p className="text-xs font-semibold text-[#08416D] dark:text-slate-200">
                PRIORIDAD FIDMAS — deciles I–IV
              </p>
              <p className="text-xs text-[#0D8A82] dark:text-[#5EEAD4] font-medium">
                Acceso privado hoy → Decil X
              </p>
            </div>
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
              {ENIGH_DECILES.map((d, idx) => (
                <div
                  key={d.decil}
                  className={`rounded-lg py-4 px-2 text-center border transition-colors ${
                    d.priority
                      ? 'bg-[#08416D] text-white border-[#063254]'
                      : idx < 7
                      ? 'bg-[#0D8A82]/85 text-white border-[#0A7069]'
                      : 'bg-[#0D8A82] text-white border-[#0A7069]'
                  }`}
                  title={d.accessLabel}
                >
                  <span className="font-display text-base font-semibold">{d.decil}</span>
                  <span className="block text-[10px] opacity-85 mt-1 truncate">
                    {d.priority ? 'Prioridad' : idx >= 8 ? 'Privado' : 'Sin ruta'}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 leading-relaxed">
              <strong>Figura 1. Deciles de ingreso (ENIGH 2024).</strong> La prioridad I–IV es criterio del proyecto; no es una estadística de acceso clínico. El costo decide quién accede: FIDMAS ataca la barrera informativa y de referencia, no promete el servicio final.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Transboundary scope */}
      <section>
        <SectionHeader
          kicker="Bloque I · Pág. 4"
          title="Transboundary Diagnostic Analysis — el mapa"
          subtitle="El diagnóstico es transfronterizo porque la causa está en un país y parte de la respuesta regulada está en otros tres. FIDMAS opera en el origen; no ejecuta en destino."
        />

        <div className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Alcance geográfico transfronterizo — la persona se mueve, el derecho no viaja con ella
            </p>
            {isStressActive && (
              <span className="font-mono-tabular text-xs font-semibold text-amber-700 dark:text-amber-300">
                Destinos viables simulados: {stressSummary.viableRoutesPct}% · T.C. {stressSummary.config.fxRateMxnPerUsd.toFixed(2)}
              </span>
            )}
          </div>

          <CorridorMap />
      {/* SCJN Key Fact */}
          <div className="bg-[#EAF4F6] dark:bg-[#0B2230] border border-[#B8DCE2] dark:border-[#1B4258] rounded-lg p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <h4 className="font-display text-lg font-semibold text-[#08416D] dark:text-[#7CE0D8]">
                El dato transfronterizo decisivo
              </h4>
              <CertaintyText tag="HECHO VERIFICADO" eje="Jurídico" page={4} />
            </div>
            <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
              {SCJN_KEY_FACT.summary} ({SCJN_KEY_FACT.court}, {SCJN_KEY_FACT.date}).
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: 4-Dimension TDA */}
      <section>
        <SectionHeader
          kicker="Bloque I · Pág. 5"
          title="TDA — diagnóstico en cuatro dimensiones"
          subtitle="Descomposición jurídica, económica, informativa y de coordinación en el país de origen."
        />

        {dimensions.length === 0 ? (
          <FilterEmptyNotice onResetFilters={onResetFilters} contextLabel="las 4 dimensiones del TDA" />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {dimensions.map((dim) => (
              <article
                key={dim.id}
                className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-display text-3xl font-semibold text-[#08416D] dark:text-[#6EC1E4]">
                    {dim.number}
                  </span>
                  <CertaintyText tag={dim.certeza} eje={dim.eje} page={dim.page} />
                </div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#0D8A82] dark:text-[#5EEAD4] mt-2">
                  {dim.title}
                </h3>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-1.5">
                  Diagnóstico: {dim.diagnosis}
                </p>
                <ul className="mt-3 space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4">
                  {dim.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}

        <div className="mt-6 bg-[#08416D] text-white rounded-xl p-6 text-center">
          <p className="text-[11px] font-mono-tabular uppercase tracking-widest text-teal-200">
            Conclusión TDA · Pág. 5
          </p>
          <p className="font-display text-lg sm:text-xl font-medium mt-2 max-w-3xl mx-auto">
            El problema transfronterizo no se resuelve moviendo personas: se reduce moviendo{' '}
            <strong>información verificada, referencias oportunas y evidencia</strong> en el país de origen.
          </p>
        </div>
      </section>
    </div>
  );
};
