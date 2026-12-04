import React, { useState } from 'react';
import {
  MEAL_BOARD_INDICATORS,
  OUTCOME_INDICATORS,
  OUTPUT_TARGETS,
  REPORT_META,
  RISK_HEAT_MATRIX,
  TOC_CHAIN_MAP,
} from '../../data/fidmasData';
import { StressRunSummary } from '../../engine/stressEngine';
import { GlobalFilters } from '../../types/fidmas';
import { PoaBudgetChart } from '../charts/PoaBudgetChart';
import { TocArrow, TocBeforeAfter } from '../visuals/FunnelMatrix';
import {
  CertaintyText,
  FilterEmptyNotice,
  matchesFilters,
  SectionHeader,
} from '../common/ReportPrimitives';

interface Props {
  filters: GlobalFilters;
  stressSummary: StressRunSummary;
  onResetFilters: () => void;
}

export const TeoriaCambioPoaView: React.FC<Props> = ({
  filters,
  stressSummary,
  onResetFilters,
}) => {
  const [selectedRiskId, setSelectedRiskId] = useState<string>('risk-5');

  const isStressActive = filters.escenario !== 'baseline';
  const visibleOutputs = OUTPUT_TARGETS.filter((o) =>
    matchesFilters({ eje: o.eje, certeza: o.certeza, bloque: 'II. Teoría del Cambio' }, filters)
  );
  const visibleOutcomes = OUTCOME_INDICATORS.filter((o) =>
    matchesFilters({ eje: o.eje, certeza: o.certeza, bloque: 'II. Teoría del Cambio' }, filters)
  );
  const visibleIndicators = MEAL_BOARD_INDICATORS.filter((i) =>
    matchesFilters({ eje: i.eje, certeza: i.certeza, bloque: 'II. Teoría del Cambio' }, filters)
  );

  const selectedRisk =
    RISK_HEAT_MATRIX.find((r) => r.id === selectedRiskId) ?? RISK_HEAT_MATRIX[0];

  return (
    <div className="space-y-10">
      {/* Page 11: Opportunity, Differentiator & POA Budget */}
      <section>
        <SectionHeader
          kicker="Bloque I–II · Pág. 11"
          title="Oportunidad, diferenciador y presupuesto POA (Año 1)"
          subtitle="Pipeline activo OP-F01 a OP-F11: $1,581,250 MXN (ponderado $341,875 MXN) frente a un requerimiento de $2,150,920 MXN/año."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-[#0D8A82] text-white rounded-xl p-6">
            <h3 className="font-display text-2xl font-semibold italic">Oportunidad</h3>
            <ul className="mt-3 space-y-2 text-sm text-teal-50 list-disc pl-5">
              <li>Ventana de deliberación abierta en la SCJN (98/2026).</li>
              <li>Figuras legales ya vigentes y subusadas: paliativos y voluntad anticipada.</li>
              <li>Demanda de evidencia: nadie publica barreras con método, cada año.</li>
              <li>
                Financiamiento que busca exactamente esto: orientación, derechos y datos (pipeline OP-F01 a OP-F11: activo $1,581,250, ponderado $341,875).
              </li>
            </ul>
          </div>

          <div className="bg-[#08416D] text-white rounded-xl p-6">
            <h3 className="font-display text-2xl font-semibold italic">Diferenciador</h3>
            <p className="mt-3 text-sm text-slate-100 leading-relaxed">
              <strong>Un solo proceso</strong> que articula información comprensible + orientación inicial + referencia verificable + documentación de barreras.
            </p>
            <p className="mt-3 text-sm text-teal-100 leading-relaxed">
              Y una segunda diferencia, de credibilidad: <strong>decir los límites por escrito antes de captar un peso</strong>.
            </p>
          </div>
        </div>

        <PoaBudgetChart
          starvationData={stressSummary.poaStarvation}
          isStressActive={isStressActive}
          fxRate={stressSummary.config.fxRateMxnPerUsd}
        />
      </section>

      {/* Page 12 & 16: Full ToC Chain & Final Map */}
      <section>
        <SectionHeader
          kicker="Bloque II · Págs. 12 y 16"
          title="Teoría del Cambio — cadena completa y mapa final"
          subtitle="Si una flecha no se puede mostrar con un registro, esa flecha todavía no existe: está en diseño."
        />

        <div className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-6">
          <div className="bg-[#08416D] text-white rounded-xl p-5 text-center">
            <p className="text-[11px] font-mono-tabular uppercase tracking-widest text-teal-200">
              Cambio esperado · Meta del plan
            </p>
            <p className="font-display text-lg font-medium mt-1.5 max-w-3xl mx-auto">
              {TOC_CHAIN_MAP.expectedChange}
            </p>
          </div>

          <TocArrow />
          {/* Inputs */}
          <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-[#F4F8FA] dark:bg-[#09131C] text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#08416D] dark:text-[#6EC1E4]">
              Insumos base
            </p>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-1.5">
              {TOC_CHAIN_MAP.insumos.join(' · ')}
            </p>
          </div>

          <TocArrow />
          {/* 3 Ejes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {TOC_CHAIN_MAP.ejes.map((item, idx) => (
              <div
                key={item.eje}
                className={`p-5 rounded-xl text-white ${
                  idx === 1 ? 'bg-[#0D8A82]' : 'bg-[#08416D]'
                }`}
              >
                <p className="font-mono-tabular text-xs uppercase tracking-wider text-teal-100">
                  {item.eje}
                </p>
                <p className="text-sm mt-2 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>

          <TocArrow />
          {/* Activities -> Outputs -> Outcomes -> Impact */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800">
              <p className="font-mono-tabular text-xs font-semibold text-[#08416D] dark:text-[#6EC1E4]">
                ACTIVIDADES
              </p>
              <ul className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4">
                <li>Revisar materiales (POA-F01)</li>
                <li>Orientar y referir</li>
                <li>Actas y amparo apoyado (F02–F03)</li>
                <li>Directorio y convenios (F05)</li>
                <li>Capacitar (F07) y medir (F06)</li>
              </ul>
            </div>

            <div className="p-4 rounded-lg bg-[#0D8A82] text-white">
              <p className="font-mono-tabular text-xs font-semibold text-teal-100">
                OUTPUTS / AÑO
              </p>
              <p className="text-xs mt-2 leading-relaxed">
                60 orientaciones · 15 actas · 8 amparos · 3 paquetes · 2 convenios · 4 talleres · 1 informe.
              </p>
            </div>

            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800">
              <p className="font-mono-tabular text-xs font-semibold text-[#08416D] dark:text-[#6EC1E4]">
                OUTCOMES
              </p>
              <ul className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4">
                <li>Comprensión antes &gt; después</li>
                <li>Referencias que sí se concretan</li>
                <li>Confía y vuelve / recomienda</li>
                <li>La barrera queda documentada</li>
              </ul>
            </div>

            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-[#F4F8FA] dark:bg-[#09131C]">
              <p className="font-mono-tabular text-xs font-semibold text-[#0D8A82] dark:text-[#5EEAD4]">
                IMPACTO
              </p>
              <p className="text-xs text-slate-700 dark:text-slate-300 mt-2 leading-relaxed">
                Evidencia útil para la deliberación pública y un acceso a información y referencias menos dependiente del ingreso.
              </p>
            </div>
          </div>

          <TocBeforeAfter before={stressSummary.config.comprehensionBeforeScore} after={stressSummary.config.comprehensionAfterScore} />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800">
              <p className="text-xs font-semibold text-[#08416D] dark:text-[#6EC1E4] uppercase tracking-wider">
                Base del mapa — Supuestos (si caen, la cadena se rompe)
              </p>
              <ul className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4">
                {TOC_CHAIN_MAP.supuestos.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-[#F4F8FA] dark:bg-[#09131C]">
              <p className="text-xs font-semibold text-[#0D8A82] dark:text-[#5EEAD4] uppercase tracking-wider">
                Bucle de aprendizaje MEAL
              </p>
              <p className="text-xs text-slate-700 dark:text-slate-300 mt-2 leading-relaxed">
                {TOC_CHAIN_MAP.learningLoop}
              </p>
              <p className="text-xs font-semibold text-[#08416D] dark:text-slate-100 mt-3">
                {TOC_CHAIN_MAP.goldenRule}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Page 13: Outputs vs Outcomes */}
      <section>
        <SectionHeader
          kicker="Bloque II · Pág. 13"
          title="Outputs y outcomes — no son lo mismo"
          subtitle="Regla: un output no prueba un outcome. 60 orientaciones no demuestran 60 comprensiones."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <h3 className="font-display text-lg font-semibold text-[#08416D] dark:text-slate-100 mb-3">
              Outputs · se cuentan (POA Año 1)
            </h3>
            {visibleOutputs.length === 0 ? (
              <FilterEmptyNotice onResetFilters={onResetFilters} contextLabel="outputs" />
            ) : (
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-[#08416D] text-white">
                    <th className="py-2 px-3 font-semibold">Producto (por año)</th>
                    <th className="py-2 px-3 font-semibold text-right">Meta</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {visibleOutputs.map((o) => (
                    <tr key={o.id}>
                      <td className="py-2.5 px-3 text-slate-800 dark:text-slate-200">{o.product}</td>
                      <td className="py-2.5 px-3 text-right font-mono-tabular font-semibold text-[#08416D] dark:text-[#6EC1E4]">
                        {o.meta} {o.unitNote ? `(${o.unitNote})` : ''}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-3">
              Metas repetidas por año en el plan plano. Quedaron como “por fijar tras piloto de 3 meses”.
            </p>
          </div>

          <div className="bg-[#0D8A82] text-white rounded-xl p-5">
            <h3 className="font-display text-lg font-semibold mb-3">
              Outcomes · cambian a la persona
            </h3>
            {visibleOutcomes.length === 0 ? (
              <p className="text-xs text-teal-50">Sin outcomes para el filtro seleccionado.</p>
            ) : (
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-white/25 text-teal-100">
                    <th className="py-2 pr-3 font-semibold">Resultado</th>
                    <th className="py-2 pl-3 font-semibold">Se observa en</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/15">
                  {visibleOutcomes.map((o) => (
                    <tr key={o.id}>
                      <td className="py-2.5 pr-3 font-semibold">{o.result}</td>
                      <td className="py-2.5 pl-3 text-teal-50">{o.observedIn}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            <p className="text-xs text-teal-100 mt-4 pt-3 border-t border-white/20">
              <strong>Lo que salió de la cadena:</strong> IPO &gt; 80%, absorción del 100% para I–IV, cero carpetas penales y jurisprudencia obligatoria. Quedan como contexto, no como promesa medible.
            </p>
          </div>
        </div>
      </section>

      {/* Page 14: Risk Heat Matrix & External Factors */}
      <section>
        <SectionHeader
          kicker="Bloque II · Pág. 14"
          title="Riesgos de la teoría — matriz de calor y factores externos"
          subtitle="Contención tipo: protocolo, suplencias, panel de al menos 3 proveedores por categoría y reserva."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <div className="grid grid-cols-3 gap-3">
              {RISK_HEAT_MATRIX.map((risk) => {
                const bg =
                  risk.level === 'Escalamiento inmediato'
                    ? 'bg-[#08416D] text-white border-[#063254]'
                    : risk.level === 'Plan de contención'
                    ? 'bg-[#0D8A82] text-white border-[#0A7069]'
                    : 'bg-[#2BB3B1] text-white border-[#1F9997]';

                const isActivated = stressSummary.activatedRisks.some((a) => a.id === risk.id);
                const isSelected = selectedRisk.id === risk.id;

                return (
                  <button
                    key={risk.id}
                    type="button"
                    onClick={() => setSelectedRiskId(risk.id)}
                    className={`p-4 rounded-lg border text-center transition-all ${bg} ${
                      isSelected ? 'ring-2 ring-offset-2 ring-[#08416D] dark:ring-[#5EEAD4]' : 'opacity-95 hover:opacity-100'
                    }`}
                  >
                    <span className="block font-display text-sm font-semibold leading-snug">
                      {risk.name}
                    </span>
                    <span className="block text-[10px] font-mono-tabular mt-1.5 opacity-90">
                      {isActivated ? 'ACTIVO EN ESTRÉS' : risk.level}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-4">
              Azul verdoso claro: manejable · Azul medio: plan de contención · Azul oscuro: escalamiento inmediato al órgano de gobierno.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
            <div>
              <CertaintyText tag={selectedRisk.certeza} eje={selectedRisk.eje} page={14} />
              <h4 className="font-display text-lg font-semibold text-[#08416D] dark:text-slate-100 mt-1">
                {selectedRisk.name}
              </h4>
              <p className="text-xs font-semibold text-[#0D8A82] dark:text-[#5EEAD4] mt-0.5">
                Nivel: {selectedRisk.level}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                {selectedRisk.containment}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                Factores externos fuera de control
              </p>
              <ul className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4">
                {TOC_CHAIN_MAP.externalFactors.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Page 15: MEAL Indicators Board */}
      <section>
        <SectionHeader
          kicker="Bloque II · Pág. 15"
          title="Indicadores de cambio — el tablero MEAL"
          subtitle="Línea base nueva — por verificar. Se construye en los meses 1–2 y el piloto de los meses 3–5 de 2027. Sin línea base no hay meta absoluta: fijarla antes sería inventarla."
        />

        <div className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-6">
          {visibleIndicators.length === 0 ? (
            <FilterEmptyNotice onResetFilters={onResetFilters} contextLabel="el tablero de indicadores" />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-[#08416D] text-white">
                    <th className="py-2.5 px-3 font-semibold">Indicador</th>
                    <th className="py-2.5 px-3 font-semibold">Tipo</th>
                    <th className="py-2.5 px-3 font-semibold">Fórmula / lectura</th>
                    <th className="py-2.5 px-3 font-semibold">Frecuencia</th>
                    <th className="py-2.5 px-3 font-semibold">Semáforo</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {visibleIndicators.map((ind) => (
                    <tr key={ind.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-3 font-semibold text-slate-900 dark:text-slate-100">
                        {ind.indicator}
                      </td>
                      <td className="py-3 px-3 font-mono-tabular text-[#0D8A82] dark:text-[#5EEAD4]">
                        {ind.type}
                      </td>
                      <td className="py-3 px-3 text-slate-700 dark:text-slate-300">{ind.formula}</td>
                      <td className="py-3 px-3 text-slate-600 dark:text-slate-400">
                        {ind.frequency}
                      </td>
                      <td className="py-3 px-3 font-medium text-slate-800 dark:text-slate-200">
                        {ind.semaphore}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
