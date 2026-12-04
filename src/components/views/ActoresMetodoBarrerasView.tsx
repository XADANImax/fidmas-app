import React, { useState } from 'react';
import {
  ACTOR_DIRECTORY,
  BARRIERS_MATRIX,
  DUPLICATIONS_AND_GAPS,
  FIDMAS_FIVE_STEPS,
  FRAGMENTED_TRAMOS,
  METHOD_RULES,
  VIABILITY_CONDITIONS,
} from '../../data/fidmasData';
import { StressRunSummary } from '../../engine/stressEngine';
import { GlobalFilters } from '../../types/fidmas';
import { ActorScatterChart } from '../charts/ActorScatterChart';
import {
  CertaintyText,
  FilterEmptyNotice,
  matchesFilters,
  SectionHeader,
} from '../common/ReportPrimitives';
import { DuplicationMatrix, Funnel5Pasos } from '../visuals/FunnelMatrix';

interface Props {
  filters: GlobalFilters;
  stressSummary: StressRunSummary;
  onResetFilters: () => void;
}

export const ActoresMetodoBarrerasView: React.FC<Props> = ({
  filters,
  stressSummary,
  onResetFilters,
}) => {
  const [localViability, setLocalViability] = useState<Record<string, boolean>>({
    especialista: true,
    fondos: false, // $0 MXN confirmado hoy en el PDF
    protocolo: true,
    responsable_suplente: true,
  });

  const allLocalConditionsMet = Object.values(localViability).every(Boolean);

  const visibleActorsTable = ACTOR_DIRECTORY.filter((a) =>
    matchesFilters({ eje: a.eje, certeza: a.certeza, bloque: 'I. Problema' }, filters)
  );

  const visibleDuplications = DUPLICATIONS_AND_GAPS.filter(
    (d) =>
      d.kind === 'Duplicación' &&
      matchesFilters({ eje: d.eje, certeza: d.certeza, bloque: 'I. Problema' }, filters)
  );
  const visibleGaps = DUPLICATIONS_AND_GAPS.filter(
    (d) =>
      d.kind === 'Vacío' &&
      matchesFilters({ eje: d.eje, certeza: d.certeza, bloque: 'I. Problema' }, filters)
  );

  const visibleBarriers = BARRIERS_MATRIX.filter((b) =>
    matchesFilters({ eje: b.eje, certeza: b.certeza, bloque: 'I. Problema' }, filters)
  );

  return (
    <div className="space-y-10">
      {/* Page 6: Scatter Quadrant */}
      <section>
        <SectionHeader
          kicker="Bloque I · Págs. 6–7"
          title="Actores: incidencia, alineación y directorio existente"
          subtitle="La existencia de un actor no implica convenio vigente con FIDMAS: hoy hay 0 convenios firmados y $0 confirmado."
        />
        <ActorScatterChart filters={filters} />
      </section>

      {/* Page 7: Actors Directory Table */}
      <section className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h3 className="font-display text-xl font-semibold text-[#08416D] dark:text-slate-100">
            Actores existentes — qué hacen, a quién, dónde
          </h3>
          <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
            0 convenios firmados · $0 MXN confirmado hoy
          </span>
        </div>

        {visibleActorsTable.length === 0 ? (
          <FilterEmptyNotice onResetFilters={onResetFilters} contextLabel="el directorio de actores" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#08416D] text-white">
                  <th className="py-2.5 px-3 font-semibold">Actor</th>
                  <th className="py-2.5 px-3 font-semibold">Qué hace</th>
                  <th className="py-2.5 px-3 font-semibold">A quién atiende</th>
                  <th className="py-2.5 px-3 font-semibold">Dónde trabaja</th>
                  <th className="py-2.5 px-3 font-semibold">Certeza</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {visibleActorsTable.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-3 px-3 font-semibold text-slate-900 dark:text-slate-100">
                      {row.actor}
                    </td>
                    <td className="py-3 px-3 text-slate-700 dark:text-slate-300">
                      {row.whatItDoes}
                    </td>
                    <td className="py-3 px-3 text-slate-600 dark:text-slate-300">
                      {row.whoItServes}
                    </td>
                    <td className="py-3 px-3 text-slate-600 dark:text-slate-400">
                      {row.whereItOperates}
                    </td>
                    <td className="py-3 px-3 font-mono-tabular text-[11px] text-[#08416D] dark:text-[#6EC1E4]">
                      {row.certeza}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Page 8: Fragmented vs 5-Step FIDMAS Method + Viability Gate */}
      <section>
        <SectionHeader
          kicker="Bloque I · Pág. 8"
          title="Método — cómo trabaja cada uno, y cómo trabajaría FIDMAS"
          subtitle="Cada método existente es correcto en su tramo. El problema es el espacio entre tramos: ahí se pierde la persona."
        />

        <div className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              El método que ya existe: fragmentado
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {FRAGMENTED_TRAMOS.map((t) => (
                <div
                  key={t.id}
                  className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-[#F4F8FA] dark:bg-[#09131C]"
                >
                  <p className="font-mono-tabular text-xs font-semibold text-[#08416D] dark:text-[#6EC1E4]">
                    {t.title}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                    {t.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0D8A82] dark:text-[#5EEAD4]">
                El método FIDMAS: un solo proceso, cinco pasos
              </p>
              <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
                Escenario activo: {stressSummary.serviceOperationalState}
              </span>
            </div>

            </div>
          <Funnel5Pasos steps={FIDMAS_FIVE_STEPS} throughputs={stressSummary.stepThroughputs} />
      {/* Method Rules & Interactive Viability Rule Tester */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4 border-t border-slate-200 dark:border-slate-800">
            <div className="p-5 rounded-lg border border-slate-200 dark:border-slate-800">
              <h4 className="font-display text-lg font-semibold text-[#08416D] dark:text-slate-100">
                Reglas del método
              </h4>
              <ul className="mt-3 space-y-2 text-xs text-slate-700 dark:text-slate-300 list-disc pl-4">
                {METHOD_RULES.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-lg border border-slate-200 dark:border-slate-800 bg-[#F4F8FA] dark:bg-[#09131C]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-display text-lg font-semibold text-[#08416D] dark:text-slate-100">
                  Regla de viabilidad (verificador interactivo)
                </h4>
                <span
                  className={`font-mono-tabular text-xs font-semibold ${
                    allLocalConditionsMet
                      ? 'text-[#0D8A82] dark:text-[#5EEAD4]'
                      : 'text-[#B45309] dark:text-[#FBBF24]'
                  }`}
                >
                  {allLocalConditionsMet ? 'OPERATIVO (4/4)' : 'EN FASE DE DISEÑO'}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                Ningún servicio se anuncia sin especialista, fondos, protocolo y responsable + suplente. Si una condición cae, vuelve a fase de diseño.
              </p>
              <div className="grid grid-cols-2 gap-2 mt-3">
                {VIABILITY_CONDITIONS.map((cond) => {
                  const checked = localViability[cond.key];
                  return (
                    <button
                      key={cond.key}
                      type="button"
                      onClick={() =>
                        setLocalViability((prev) => ({
                          ...prev,
                          [cond.key]: !prev[cond.key],
                        }))
                      }
                      className={`px-3 py-2 rounded-lg border text-left text-xs font-medium transition-colors ${
                        checked
                          ? 'bg-white dark:bg-[#0E1C28] border-[#0D8A82] text-slate-900 dark:text-slate-100'
                          : 'bg-amber-50 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200'
                      }`}
                    >
                      {checked ? '✓ ' : '✕ '}
                      {cond.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Page 9: Duplications & Gaps */}
      <section>
        <SectionHeader
          kicker="Bloque I · Pág. 9"
          title="Duplicaciones y vacíos — el hueco en una matriz"
          subtitle="No falta información suelta: falta el proceso que la verifica, la entrega con límites claros y sigue lo que pasa después."
        />

      <DuplicationMatrix filters={filters} />
      </section>

      {/* Page 10: Barriers Matrix */}
      <section>
        <SectionHeader
          kicker="Bloque I · Pág. 10"
          title="Barreras — severidad y qué las mueve"
          subtitle="Honestidad de barreras: FIDMAS no puede bajar la barrera penal por sí misma ni pagar la vía completa de todas las personas. Su zona de control real es la barrera informativa y la de coordinación."
        />

        <div className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-6">
          {visibleBarriers.length === 0 ? (
            <FilterEmptyNotice onResetFilters={onResetFilters} contextLabel="la matriz de barreras" />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-[#08416D] text-white">
                    <th className="py-2.5 px-3 font-semibold">Barrera</th>
                    <th className="py-2.5 px-3 font-semibold">Severidad</th>
                    <th className="py-2.5 px-3 font-semibold">¿La mueve FIDMAS?</th>
                    <th className="py-2.5 px-3 font-semibold">Cómo se atiende</th>
                    <th className="py-2.5 px-3 font-semibold">Certeza</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {visibleBarriers.map((b) => (
                    <tr key={b.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-3">
                        <span className="font-semibold text-slate-900 dark:text-slate-100 block">
                          {b.barrier}
                        </span>
                        <span className="text-slate-500 dark:text-slate-400">{b.detail}</span>
                      </td>
                      <td className="py-3 px-3 font-mono-tabular font-semibold text-slate-800 dark:text-slate-200">
                        {b.severity}
                      </td>
                      <td className="py-3 px-3 font-semibold text-[#08416D] dark:text-[#5EEAD4]">
                        {b.movedByFidmas}
                      </td>
                      <td className="py-3 px-3 text-slate-700 dark:text-slate-300">
                        {b.howAddressed}
                      </td>
                      <td className="py-3 px-3 font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400">
                        {b.certeza}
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
