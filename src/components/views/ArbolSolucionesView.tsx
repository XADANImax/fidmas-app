import React from 'react';
import { SectionHeader } from '../common/ReportPrimitives';

const CAUSAS = [
  { kicker: 'Causa penal', texto: 'Art. 312 CPF' },
  { kicker: 'Causa sanitaria', texto: 'Art. 166 Bis 21 LGS' },
  { kicker: 'Causa económica', texto: 'costo vía privada' },
  { kicker: 'Causa informativa', texto: 'confusión de figuras' },
];

const SOLUCIONES = [
  { kicker: 'Solución', texto: 'orientación no vinculante en lenguaje claro' },
  { kicker: 'Solución', texto: 'referencia verificable a profesional independiente' },
  { kicker: 'Solución', texto: 'documentación y seguimiento voluntario' },
];

const CRITERIOS = [
  { n: '1', texto: 'impacto en la comprensión (antes y después)' },
  { n: '2', texto: 'viabilidad (especialista, fondos, protocolo, responsable)' },
  { n: '3', texto: 'población prioritaria (deciles I–IV, ENIGH 2024)' },
];

function Comb({ flip }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true" className={`mx-auto h-6 w-full max-w-3xl ${flip ? 'rotate-180' : ''}`}>
      <path d="M50 0 V8 M16.7 8 H83.3 M16.7 8 V24 M50 8 V24 M83.3 8 V24" fill="none" stroke="#0D8A82" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
    </svg>
  );
}

export const ArbolSolucionesView: React.FC = () => (
  <div className="space-y-6">
    <SectionHeader
      kicker="3 - Árbol de soluciones"
      title="Del problema a la solución"
      subtitle="El árbol del problema vive en el diagnóstico. Aquí se convierte en árbol de soluciones: se muestran las 4 raíces del diagnóstico (p.3)."
    />
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <p className="text-xs font-bold uppercase tracking-wider text-[#08416D] dark:text-sky-300">1.1 · Árbol de soluciones</p>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">El espejo en positivo del árbol del problema: se muestran las 4 raíces del diagnóstico (p.3).</p>
      <p className="mt-4 text-center text-xs font-bold uppercase tracking-wider text-[#0D8A82]">Copa · Soluciones</p>
      <div className="mt-2 grid gap-3 md:grid-cols-3">
        {SOLUCIONES.map((s) => (
          <div key={s.texto} className="rounded-2xl border border-teal-200 bg-[#E6F4F3] p-4 dark:border-teal-800 dark:bg-[#0F2E2B]">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0D8A82]">{s.kicker}</p>
            <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">{s.texto}</p>
          </div>
        ))}
      </div>
      <Comb flip />
      <div className="mx-auto max-w-2xl rounded-2xl bg-[#08416D] p-5 text-center shadow-sm">
        <p className="text-xs font-bold uppercase tracking-wider text-sky-200">Tronco · Problema central</p>
        <p className="mt-1 text-lg font-bold text-white">El acceso al final de la vida no debería depender del ingreso</p>
      </div>
      <Comb />
      <p className="text-center text-xs font-bold uppercase tracking-wider text-[#08416D] dark:text-sky-300">Raíces · Causas del problema</p>
      <div className="mt-2 grid gap-3 md:grid-cols-4">
        {CAUSAS.map((c) => (
          <div key={c.texto} className="rounded-2xl border border-sky-200 bg-[#EAF2F8] p-4 dark:border-slate-700 dark:bg-[#12293A]">
            <p className="text-xs font-bold uppercase tracking-wider text-[#08416D] dark:text-sky-300">{c.kicker}</p>
            <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">{c.texto}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">Diagrama construido únicamente con los elementos ya listados en esta sección. El contenido detallado se define a partir del PDF.</p>
    </div>
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <p className="text-xs font-bold uppercase tracking-wider text-[#08416D] dark:text-sky-300">1.2 · Priorización</p>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Qué soluciones van primero y con qué criterio.</p>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {CRITERIOS.map((c) => (
          <div key={c.n} className="rounded-2xl border border-slate-200 bg-[#EAF4F8] p-4 dark:border-slate-700 dark:bg-[#12293A]">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0D8A82] text-sm font-bold text-white">{c.n}</span>
            <p className="mt-2 text-xs font-bold uppercase tracking-wider text-[#08416D] dark:text-sky-300">Criterio {c.n}</p>
            <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">{c.texto}</p>
            <div className="mt-3 h-2 rounded-full bg-[#0D8A82]" />
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">Los tres criterios se presentan sin jerarquía: el PDF no asigna un orden ni un peso a cada uno.</p>
    </div>
  </div>
);
