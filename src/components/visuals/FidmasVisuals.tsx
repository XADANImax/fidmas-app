import React from 'react';
import { REPORT_META } from '../../data/fidmasData';
import { SectionHeader } from '../common/ReportPrimitives';

/* Glosario visible: términos que un público no técnico necesita */
/* para leer el informe sin perderse. Las definiciones explican */
/* el término; ninguna cifra proviene de fuera del PDF. */

export const GLOSSARY: Array<{ term: string; short: string }> = [
    {
          term: 'FIDMAS',
              short: 'El proyecto: orientación en lenguaje claro y referencias verificables para decidir sobre el final de la vida. No presta servicios clínicos ni legales directos.',
    },
      {
            term: 'TDA',
                short: 'Transboundary Diagnostic Analysis (Análisis Diagnóstico Transfronterizo): el método que analiza el problema en 4 dimensiones -jurídica, económica, informativa y de coordinación- y a través de los países del corredor.',
      },
        {
              term: 'POA',
                  short: 'Plan Operativo Anual: qué se hará en un año, con qué dinero y con qué metas. El POA Año 1 es de $2,150,920 MXN.',
                    },
                      {
                            term: 'MEAL',
                                short: 'Monitoreo, Evaluación, Aprendizaje y Rendición de cuentas: cómo se mide cada mes si el proyecto funciona y cómo se corrige.',
                      },
                        {
                              term: 'decil',
                                  short: 'Cada decil es una décima parte de la población según su ingreso. Los deciles I-IV son los de menor ingreso (ENIGH 2024) y son la prioridad de FIDMAS.',
                        },
                          {
                                term: 'p95',
                                    short: 'Percentil 95 de latencia: 95 de cada 100 respuestas tardan ese tiempo o menos. Si el p95 sube, casi todas las personas esperan más.',
                                      },
                                        {
                                              term: 'PII',
                                                  short: 'Personally Identifiable Information: datos personales que identifican a alguien. FIDMAS trabaja con cero PII: no guarda nombres ni contactos.',
                                        },
                                        ];

                                        export const GlossaryTerm: React.FC<{ term: string }> = ({ term }) => {
                                            const entry = GLOSSARY.find((g) => g.term === term);
                                              return (
                                                    <span
                                                          className="border-b border-dotted border-[#0D8A82] cursor-help font-semibold text-[#08416D] dark:text-[#6EC1E4]"
                                                                title={entry ? entry.short : term}
                                                                    >
                                                                          {term}
                                                                              </span>
                                              );
                                              };

                                              export const GlossaryBar: React.FC = () => (
                                                  <div className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
                                                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                                            Glosario - pasa el cursor sobre un término para ver qué significa
                                                                </p>
                                                                    <dl className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
                                                                          {GLOSSARY.map((g) => (
                                                                                    <div key={g.term}>
                                                                                              <dt className="text-sm font-bold text-[#08416D] dark:text-[#6EC1E4]">{g.term}</dt>
                                                                                                        <dd className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">{g.short}</dd>
                                                                                                                </div>
                                                                          ))}
                                                                              </dl>
                                                                                </div>
                                              );

                                                                          
                                                                          /* Portada visual: una frase en lenguaje llano + 3 cifras en tarjetas. */

                                                                          function MoneyBar({ label, value, max, tone }: { label: string; value: number; max: number; tone: string }) {
                                                                              const pct = max > 0 ? Math.max(2, Math.round((value / max) * 100)) : 0;
                                                                                return (
                                                                                      <div>
                                                                                            <div className="flex items-baseline justify-between gap-2">
                                                                                                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">{label}</span>
                                                                                                            <span className="text-sm font-bold tabular-nums text-slate-900 dark:text-white">
                                                                                                                      ${value.toLocaleString('es-MX')} MXN
                                                                                                                              </span>
                                                                                                                                    </div>
                                                                                                                                          <div className="mt-1 h-3 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                                                                                                                                                  <div className={'h-full rounded-full ' + tone} style={{ width: pct + '%' }} />
                                                                                                                                                        </div>
                                                                                                                                                            </div>
                                                                                                                                                              );
                                                                                                                                                              }

                                                                                                                                                              export const CoverVisual: React.FC = () => (
                                                                                                                                                                  <div className="bg-[#08416D] text-white rounded-xl p-6">
                                                                                                                                                                      <p className="text-xs font-bold uppercase tracking-wider text-teal-300">FIDMAS - Diagnóstico y Teoría del Cambio</p>
                                                                                                                                                                          <h2 className="mt-2 text-xl sm:text-2xl font-bold leading-snug">
                                                                                                                                                                                El acceso al final de la vida no debería depender del ingreso.
                                                                                                                                                                                    </h2>
                                                                                                                                                                                        <p className="mt-2 text-sm leading-relaxed text-teal-50">
                                                                                                                                                                                              FIDMAS orienta en lenguaje claro y refiere a profesionales verificados a personas de los deciles I-IV (ENIGH 2024), para que puedan decidir sobre el final de su vida con información y acompañamiento.
                                                                                                                                                                                                  </p>
                                                                                                                                                                                                      <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
                                                                                                                                                                                                            <div className="bg-white/10 rounded-lg p-3">
                                                                                                                                                                                                                    <p className="text-[11px] font-semibold uppercase tracking-wide text-teal-200">Financiamiento confirmado hoy</p>
                                                                                                                                                                                                                            <p className="mt-1 text-2xl font-bold tabular-nums">$0</p>
                                                                                                                                                                                                                                    <p className="text-[11px] text-teal-100">Por conseguir</p>
                                                                                                                                                                                                                                          </div>
                                                                                                                                                                                                                                                <div className="bg-white/10 rounded-lg p-3">
                                                                                                                                                                                                                                                        <p className="text-[11px] font-semibold uppercase tracking-wide text-teal-200">Plan anual 2027-2029</p>
                                                                                                                                                                                                                                                                <p className="mt-1 text-2xl font-bold tabular-nums">$2,150,920</p>
                                                                                                                                                                                                                                                                        <p className="text-[11px] text-teal-100">MXN por año, sin contingencia</p>
                                                                                                                                                                                                                                                                              </div>
                                                                                                                                                                                                                                                                                    <div className="bg-white/10 rounded-lg p-3">
                                                                                                                                                                                                                                                                                            <p className="text-[11px] font-semibold uppercase tracking-wide text-teal-200">Total del plan (3 años)</p>
                                                                                                                                                                                                                                                                                                    <p className="mt-1 text-2xl font-bold tabular-nums">$6,452,760</p>
                                                                                                                                                                                                                                                                                                            <p className="text-[11px] text-teal-100">MXN - tipo de cambio supuesto 17.50</p>
                                                                                                                                                                                                                                                                                                                  </div>
                                                                                                                                                                                                                                                                                                                      </div>
                                                                                                                                                                                                                                                                                                                        </div>
                                                                                                                                                              );

/* Gráfica de dinero para el Resumen: confirmado vs. plan vs. pipeline */

export const SummaryMoneyChart: React.FC = () => (
    <div className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              El dinero en una gráfica - MXN
                  </p>
                      <div className="mt-4 space-y-4">
                            <MoneyBar label="Financiamiento confirmado: $0 (por conseguir)" value={REPORT_META.confirmedTodayMxn} max={REPORT_META.annualPlanMxn} tone="bg-red-500" />
                                  <MoneyBar label="Plan anual 2027-2029" value={REPORT_META.annualPlanMxn} max={REPORT_META.annualPlanMxn} tone="bg-[#08416D] dark:bg-[#0D8A82]" />
                                        <MoneyBar label="Pipeline activo (OP-F01 a OP-F11)" value={REPORT_META.pipelineActiveMxn} max={REPORT_META.annualPlanMxn} tone="bg-[#0D8A82]" />
                                              <MoneyBar label="Pipeline ponderado" value={REPORT_META.pipelineWeightedMxn} max={REPORT_META.annualPlanMxn} tone="bg-amber-500" />
                                                  </div>
                                                      <p className="mt-4 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                                                            Plan plano 2027-2029, sin contingencia. La conversión del pipeline es 21.6% ($341,875 de $1,581,250). Ningún donante puede superar el 35% del plan.
                                                                </p>
                                                                  </div>
                                                                  );

                                                                  /* Línea de tiempo 2027-2029 con hitos del plan. */

                                                                  export const Timeline2027: React.FC = () => {
                                                                      const years = [
                                                                            {
                                                                                    year: '2027 - Año 1',
                                                                                          amount: '$2,150,920 MXN',
                                                                                                milestones: ['Meses 1-2: línea base', 'Meses 3-5: piloto (3 meses)', 'POA Año 1 en marcha'],
                                                                            },
                                                                                {
                                                                                        year: '2028 - Año 2',
                                                                                              amount: '$2,150,920 MXN',
                                                                                                    milestones: ['Metas ajustadas por el aprendizaje del piloto (MEAL)', 'POA Año 2 por definir a partir del PDF'],
                                                                                },
                                                                                    {
                                                                                            year: '2029 - Año 3',
                                                                                                  amount: '$2,150,920 MXN',
                                                                                                        milestones: ['Cierre del plan 2027-2029 ($6,452,760 en 3 años)', 'POA Año 3 por definir a partir del PDF'],
                                                                                    },
                                                                      ];
                                                                        return (
                                                                              <div className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
                                                                                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                                                                            Línea de tiempo 2027-2029 - hitos del plan
                                                                                                  </p>
                                                                                                        <div className="mt-4 relative">
                                                                                                                <div className="absolute left-0 right-0 top-2 h-0.5 bg-slate-200 dark:bg-slate-700" />
                                                                                                                        <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-4">
                                                                                                                                  {years.map((y) => (
                                                                                                                                                <div key={y.year}>
                                                                                                                                                              <div className="w-4 h-4 rounded-full bg-[#0D8A82] border-2 border-white dark:border-[#0E1C28] shadow" />
                                                                                                                                                                            <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">{y.year}</p>
                                                                                                                                                                                          <p className="text-xs font-semibold text-[#0D8A82] dark:text-[#5EEAD4]">{y.amount}</p>
                                                                                                                                                                                                        <ul className="mt-2 space-y-1">
                                                                                                                                                                                                                        {y.milestones.map((m) => (
                                                                                                                                                                                                                                            <li key={m} className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">- {m}</li>
                                                                                                                                                                                                                        ))}
                                                                                                                                                                                                                                      </ul>
                                                                                                                                                                                                                                                  </div>
                                                                                                                                  ))}
                                                                                                                                          </div>
                                                                                                                                                </div>
                                                                                                                                                    </div>
                                                                        );
                                                                        };

/* Sección de contenido por definir (esquema vacío, sin inventar). */

export const PlaceholderSection: React.FC<{
    number: string;
      title: string;
        hint: string;
          boxes: string[];
          }> = ({ number, title, hint, boxes }) => (
              <div className="bg-white dark:bg-[#0E1C28] border border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-5">
                  <SectionHeader kicker={number} title={title} subtitle={hint} />
                      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            {boxes.map((b) => (
                                      <div key={b} className="rounded-lg border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 p-4 min-h-[84px] flex items-center justify-center text-center">
                                                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{b}</span>
                                                        </div>
                            ))}
                                </div>
                                    <p className="mt-3 text-xs text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg px-3 py-2">
                                          Contenido por definir a partir del PDF - este esquema está vacío a propósito: no se inventó su contenido.
                                              </p>
                                                </div>
                                                );

                                                /* Persona - App - Ayuda + privacidad en lenguaje llano. */

                                                export const PersonaAppAyuda: React.FC = () => {
                                                    const steps = [
                                                          {
                                                                  kicker: '1 - Persona',
                                                                        title: 'La persona',
                                                                              text: 'Una persona de los deciles I-IV (ENIGH 2024) que necesita decidir sobre el final de su vida y no sabe por dónde empezar.',
                                                          },
                                                              {
                                                                      kicker: '2 - App FIDMAS',
                                                                            title: 'La app',
                                                                                  text: 'Orientación en lenguaje claro, referencia verificable a un profesional independiente y seguimiento voluntario.',
                                                              },
                                                                  {
                                                                        kicker: '3 - Ayuda',
                                                                              title: 'La ayuda',
                                                                                    text: 'Comprensión medida antes y después, referencia concretada y documentación del caso.',
                                                                  },
                                                    ];
                                                      return (
                                                            <div className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
                                                                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                                                          Cómo funciona FIDMAS - en tres pasos
                                                                                </p>
                                                                                      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
                                                                                              {steps.map((s, i) => (
                                                                                                          <div key={s.kicker} className="relative rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-4">
                                                                                                                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#0D8A82] dark:text-[#5EEAD4]">{s.kicker}</p>
                                                                                                                                  <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">{s.title}</p>
                                                                                                                                              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{s.text}</p>
                                                                                                                                                          {i < steps.length - 1 && (
                                                                                                                                                                          <span className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 items-center justify-center rounded-full bg-[#08416D] text-white text-xs font-bold z-10">&rarr;</span>
                                                                                                                                                          )}
                                                                                                                                                                    </div>
                                                                                              ))}
                                                                                                    </div>
                                                                                                        </div>
                                                      );
                                                      };

                                                      export const PrivacyBlock: React.FC = () => (
                                                          <div className="bg-teal-50 dark:bg-teal-900/20 border border-teal-200 dark:border-teal-800 rounded-xl p-5">
                                                              <p className="text-sm font-bold text-teal-900 dark:text-teal-100">Tu privacidad, en palabras simples</p>
                                                                  <p className="mt-1 text-xs leading-relaxed text-teal-800 dark:text-teal-200">
                                                                        FIDMAS no guarda tus datos personales (cero PII): ni tu nombre, ni tu contacto, ni nada que te identifique. Solo cuenta cifras generales -cuántas personas llegan, cuántas comprenden y cuántas concretan su referencia- para saber si el proyecto funciona.
                                                                            </p>
                                                                              </div>
                                                                              );
