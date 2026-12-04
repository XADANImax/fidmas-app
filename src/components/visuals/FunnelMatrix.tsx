import React from 'react';
import { DUPLICATIONS_AND_GAPS, FIDMAS_FIVE_STEPS, FRAGMENTED_TRAMOS, POA_BUDGET_LINES, REPORT_META } from '../../data/fidmasData';
import { FiveStepItem, GlobalFilters } from '../../types/fidmas';
import { matchesFilters } from '../common/ReportPrimitives';

export interface StepThroughput {
    completed: number;
      incoming: number;
        dropOffPct: number;
        }

        export const Funnel5Pasos: React.FC<{ steps: FiveStepItem[]; throughputs: StepThroughput[] }> = ({ steps, throughputs }) => {
            const maxIncoming = Math.max(1, ...throughputs.map((t) => t.incoming));
              const worst = throughputs.reduce((acc, t, i) => (t.dropOffPct > (throughputs[acc] ? throughputs[acc].dropOffPct : -1) ? i : acc), 0);
                return (
                      <div className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                    Embudo del método FIDMAS - cuántos casos completan cada paso
                                          </p>
                                                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                                                        Cada barra muestra los casos que completan ese paso. La caída mayor se marca en rojo: ahí se pierde la mayor parte del flujo.
                                                              </p>
                                                                    <div className="mt-4 space-y-3">
                                                                            {steps.map((s, i) => {
                                                                                        const t = throughputs[i];
                                                                                                  const pct = t ? Math.max(3, Math.round((t.completed / maxIncoming) * 100)) : 0;
                                                                                                            const isWorst = i === worst && (t ? t.dropOffPct : 0) > 0;
                                                                                                                      return (
                                                                                                                                    <div key={s.step}>
                                                                                                                                                  <div className="flex items-baseline justify-between gap-2">
                                                                                                                                                                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                                                                                                                                                                                    Paso {s.step} - {s.title}
                                                                                                                                                                                                    </span>
                                                                                                                                                                                                                    <span className={'text-xs font-bold tabular-nums ' + (isWorst ? 'text-red-600 dark:text-red-400' : 'text-slate-900 dark:text-white')}>
                                                                                                                                                                                                                                      {t ? t.completed + ' de ' + t.incoming + ' (-' + t.dropOffPct + '%)' : 'sin datos'}
                                                                                                                                                                                                                                                      </span>
                                                                                                                                                                                                                                                                    </div>
                                                                                                                                                                                                                                                                                  <div className="mt-1 h-8 w-full rounded-lg bg-slate-100 dark:bg-slate-800 overflow-hidden">
                                                                                                                                                                                                                                                                                                  <div className={'h-full rounded-lg flex items-center px-2 ' + (isWorst ? 'bg-red-500' : 'bg-[#08416D] dark:bg-[#0D8A82]')} style={{ width: pct + '%' }}>
                                                                                                                                                                                                                                                                                                                    <span className="text-[11px] font-bold text-white truncate">{s.title}</span>
                                                                                                                                                                                                                                                                                                                                    </div>
                                                                                                                                                                                                                                                                                                                                                  </div>
                                                                                                                                                                                                                                                                                                                                                                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{s.description}</p>
                                                                                                                                                                                                                                                                                                                                                                              {isWorst && t && (
                                                                                                                                                                                                                                                                                                                                                                                                <p className="mt-1 text-xs font-semibold text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg px-3 py-2">
                                                                                                                                                                                                                                                                                                                                                                                                                  Aquí se pierde el flujo: en el paso {s.step} llegan {t.incoming} casos y solo {t.completed} pasan a la siguiente etapa. Es el cuello de botella del método.
                                                                                                                                                                                                                                                                                                                                                                                                                                  </p>
                                                                                                                                                                                                                                                                                                                                                                                                                                                )}
                                                                                                                                                                                                                                                                                                                                                                                                                                                            </div>
                                                                                                                      );
                                                                            })}
                                                                                  </div>
                                                                                      </div>
                                                                                        );
                                                                                        };

export const DuplicationMatrix: React.FC<{ filters: GlobalFilters }> = ({ filters }) => {
    const rows = DUPLICATIONS_AND_GAPS.filter((r) => matchesFilters(filters, 'I. Problema', r.eje, r.certeza));
      const ejes = ['Bioético', 'Jurídico', 'Fiduciario', 'Transversal'] as const;
        return (
              <div className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Matriz de duplicaciones y vacíos - qué se repite y qué falta
                                  </p>
                                        <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                                                Cada celda es un tema del diagnóstico. Ámbar = se duplica (dos o más actores hacen lo mismo). Rojo = vacío (nadie lo atiende).
                                                      </p>
                                                            <div className="mt-4 overflow-x-auto">
                                                                    <table className="w-full text-left text-xs border-collapse">
                                                                              <thead>
                                                                                          <tr className="border-b border-slate-200 dark:border-slate-700">
                                                                                                        <th className="py-2 pr-2 font-semibold text-slate-700 dark:text-slate-200">Tema</th>
                                                                                                                      {ejes.map((e) => (
                                                                                                                                        <th key={e} className="py-2 px-2 font-semibold text-center text-slate-700 dark:text-slate-200">{e}</th>
                                                                                                                      ))}
                                                                                                                                  </tr>
                                                                                                                                            </thead>
                                                                                                                                                      <tbody>
                                                                                                                                                                  {rows.map((r) => (
                                                                                                                                                                                  <tr key={r.id} className="border-b border-slate-100 dark:border-slate-800 align-top">
                                                                                                                                                                                                  <td className="py-2 pr-2 font-medium text-slate-800 dark:text-slate-100">
                                                                                                                                                                                                                    {r.item}
                                                                                                                                                                                                                                      <span className="block text-[11px] font-normal text-slate-500 dark:text-slate-400">{r.effectOrAffected}</span>
                                                                                                                                                                                                                                                      </td>
                                                                                                                                                                                                                                                                      {ejes.map((e) => {
                                                                                                                                                                                                                                                                                          const isEje = r.eje === e;
                                                                                                                                                                                                                                                                                                            const isDup = isEje && r.kind === 'Duplicación';
                                                                                                                                                                                                                                                                                                                              const isGap = isEje && r.kind === 'Vacío';
                                                                                                                                                                                                                                                                                                                                                return (
                                                                                                                                                                                                                                                                                                                                                                      <td key={e} className="py-2 px-2 text-center">
                                                                                                                                                                                                                                                                                                                                                                                            {isDup && (
                                                                                                                                                                                                                                                                                                                                                                                                                      <span className="inline-block rounded-md bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 font-bold px-2 py-1">DUP</span>
                                                                                                                                                                                                                                                                                                                                                                                            )}
                                                                                                                                                                                                                                                                                                                                                                                                                  {isGap && (
                                                                                                                                                                                                                                                                                                                                                                                                                                            <span className="inline-block rounded-md bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 font-bold px-2 py-1">VACÍO</span>
                                                                                                                                                                                                                                                                                                                                                                                                                  )}
                                                                                                                                                                                                                                                                                                                                                                                                                                        {!isEje && <span className="text-slate-300 dark:text-slate-600">-</span>}
                                                                                                                                                                                                                                                                                                                                                                                                                                                            </td>
                                                                                                                                                                                                                                                                                                                                                );
                                                                                                                                                                                                                                                                      })}
                                                                                                                                                                                                                                                                                    </tr>
                                                                                                                                                                  ))}
                                                                                                                                                                            </tbody>
                                                                                                                                                                                    </table>
                                                                                                                                                                                          </div>
                                                                                                                                                                                                <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-slate-500 dark:text-slate-400">
                                                                                                                                                                                                        <span><span className="inline-block rounded bg-amber-100 text-amber-800 font-bold px-1.5 py-0.5">DUP</span> Duplicación: trabajo repetido entre actores.</span>
                                                                                                                                                                                                                <span><span className="inline-block rounded bg-red-100 text-red-700 font-bold px-1.5 py-0.5">VACÍO</span> Vacío: nadie atiende ese tema.</span>
                                                                                                                                                                                                                        <span>Tramos fragmentados: {FRAGMENTED_TRAMOS.map((t) => t.id).join(' · ')}</span>
                                                                                                                                                                                                                              </div>
                                                                                                                                                                                                                                  </div>
                                                                                                                                                                                                                                    );
                                                                                                                                                                                                                                    };

export const BudgetStrangulationChart: React.FC = () => {
    const lines = [...POA_BUDGET_LINES].sort((a, b) => a.starvationOrder - b.starvationOrder);
      const max = Math.max(1, ...lines.map((l) => l.amountMxn));
        const fmt = (n: number) => '$' + n.toLocaleString('es-MX') + ' MXN';
          return (
                <div className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                              Presupuesto POA Año 1: lo que se necesita vs. lo confirmado
                                    </p>
                                          <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                                                  Plan anual: {fmt(REPORT_META.annualPlanMxn)}. Financiamiento confirmado: {fmt(REPORT_META.confirmedTodayMxn)} (por conseguir). Cada barra es un rubro que hoy tiene 0 % cubierto: por eso se dice que el presupuesto está estrangulado.
                                                        </p>
                                                              <div className="mt-4 space-y-3">
                                                                      {lines.map((l) => {
                                                                                  const pct = Math.max(2, Math.round((l.amountMxn / max) * 100));
                                                                                            return (
                                                                                                          <div key={l.code}>
                                                                                                                        <div className="flex items-baseline justify-between gap-2">
                                                                                                                                        <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                                                                                                                                                          {l.code} - {l.name}
                                                                                                                                                                          </span>
                                                                                                                                                                                          <span className="text-xs font-bold tabular-nums text-slate-900 dark:text-white">{fmt(l.amountMxn)}</span>
                                                                                                                                                                                                        </div>
                                                                                                                                                                                                                      <div className="mt-1 h-6 w-full rounded-lg bg-slate-100 dark:bg-slate-800 overflow-hidden relative">
                                                                                                                                                                                                                                      <div className="h-full rounded-lg bg-red-400 dark:bg-red-500" style={{ width: pct + '%' }} />
                                                                                                                                                                                                                                                      <span className="absolute inset-y-0 right-2 flex items-center text-[11px] font-bold text-red-700 dark:text-red-300">0 % cubierto - Estrangulado ($0)</span>
                                                                                                                                                                                                                                                                    </div>
                                                                                                                                                                                                                                                                                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{l.annualTargetNote}</p>
                                                                                                                                                                                                                                                                                              </div>
                                                                                            );
                                                                      })}
                                                                            </div>
                                                                                  <p className="mt-4 text-xs font-semibold text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg px-3 py-2">
                                                                                          Ningún rubro tiene financiamiento confirmado hoy. El plan de 3 años ({fmt(REPORT_META.threeYearPlanMxn)}) depende por completo de la procuración de fondos.
                                                                                                </p>
                                                                                                    </div>
          );
          };

export const TocArrow: React.FC<{ label?: string }> = ({ label }) => (
    <div className="flex flex-col items-center py-1">
        <div className="text-[#08416D] dark:text-[#0D8A82] text-2xl leading-none font-bold">&darr;</div>
            {label && <span className="mt-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">{label}</span>}
              </div>
              );

              export const TocBeforeAfter: React.FC<{ before: number; after: number }> = ({ before, after }) => {
                  const max = Math.max(100, before, after);
                    return (
                          <div className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
                                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                        Antes y después: comprensión de la persona
                                              </p>
                                                    <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                                                            Lo que mide FIDMAS no es una promesa, es comprensión: cuánto entiende la persona antes de la orientación y cuánto después.
                                                                  </p>
                                                                        <div className="mt-4 space-y-3">
                                                                                <div>
                                                                                          <div className="flex items-baseline justify-between gap-2">
                                                                                                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">Antes de la orientación</span>
                                                                                                                  <span className="text-xs font-bold tabular-nums text-slate-900 dark:text-white">{before} / 100</span>
                                                                                                                            </div>
                                                                                                                                      <div className="mt-1 h-6 w-full rounded-lg bg-slate-100 dark:bg-slate-800 overflow-hidden">
                                                                                                                                                  <div className="h-full rounded-lg bg-slate-400 dark:bg-slate-500" style={{ width: Math.max(2, Math.round((before / max) * 100)) + '%' }} />
                                                                                                                                                            </div>
                                                                                                                                                                    </div>
                                                                                                                                                                            <div>
                                                                                                                                                                                      <div className="flex items-baseline justify-between gap-2">
                                                                                                                                                                                                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">Después de la orientación</span>
                                                                                                                                                                                                              <span className="text-xs font-bold tabular-nums text-slate-900 dark:text-white">{after} / 100</span>
                                                                                                                                                                                                                        </div>
                                                                                                                                                                                                                                  <div className="mt-1 h-6 w-full rounded-lg bg-slate-100 dark:bg-slate-800 overflow-hidden">
                                                                                                                                                                                                                                              <div className="h-full rounded-lg bg-[#08416D] dark:bg-[#0D8A82]" style={{ width: Math.max(2, Math.round((after / max) * 100)) + '%' }} />
                                                                                                                                                                                                                                                        </div>
                                                                                                                                                                                                                                                                </div>
                                                                                                                                                                                                                                                                      </div>
                                                                                                                                                                                                                                                                            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-3">
                                                                                                                                                                                                                                                                                    Regla de oro: si una flecha no se puede mostrar con un registro, esa flecha todavía no existe: está en diseño.
                                                                                                                                                                                                                                                                                          </p>
                                                                                                                                                                                                                                                                                              </div>
                                                                                                                                                                                                                                                                                                );
                                                                                                                                                                                                                                                                                                };

                    