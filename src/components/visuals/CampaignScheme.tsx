import React from 'react';
const Card = ({ children, className }: { children: React.ReactNode; className?: string }) => ( <div className={`rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 ${className ?? ''}`}>{children}</div> ); const MiniHead = ({ kicker, title, desc }: { kicker: string; title: string; desc?: string }) => ( <div className="mb-3"> <p className="text-xs font-semibold uppercase tracking-widest text-teal-700 dark:text-teal-300">{kicker}</p> <h3 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h3> {desc ? <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{desc}</p> : null} </div> );

export type CampanaResumen = { n: string; nombre: string; meses: string; enfoque: string; y27: string; y28: string; y29: string };
export type UnidadResumen = { label: string; cost: string };

type Props = {
  campanas: CampanaResumen[];
  unidades: UnidadResumen[];
  onNavigate?: (view: string) => void;
};

const num = (s: string) => parseInt(s.replace(/[^0-9]/g, ''), 10) || 0;
const money = (n: number) => '$' + n.toLocaleString('en-US');

const DETALLE: Record<string, { persona: string; canales: string; mensaje: string; cta: string; nota: string }> = {
  '1': {
    persona: 'Persona 1 · Familiar con experiencia directa y Persona 4 · Joven digital (25–40 años)',
    canales: 'Referencia y contacto directo; redes sociales',
    mensaje: '«Mi voluntad, por escrito.» Que tu decisión quede clara, acompañada y respetada.',
    cta: 'Financia un acta por $1,856',
    nota: 'Campaña de lanzamiento: abre el año de procuración.',
  },
  '2': {
    persona: 'Persona 2 · Profesional defensora (30–50 años)',
    canales: 'Redes profesionales y academia',
    mensaje: '«Defensa que llega a tiempo.» Cuando el acceso se niega, la defensa no puede esperar.',
    cta: 'Financia un amparo por $25,000',
    nota: 'Coincide con la ventana OP-F02. Un amparo cuesta $25,000 de costo directo; con la revisión jurídica incluida, el costo promedio cargado es $40,000. (PRES-F12 $200,000 / 8; POA-F03 $320,000 / 8)',
  },
  '3': {
    persona: 'Persona 1 · Familiar con experiencia directa y Persona 3 · Filántropa estratégica',
    canales: 'Referencia y contacto directo; relación directa e informes',
    mensaje: '«Que nadie se quede fuera.» El costo no debería decidir quién recibe acompañamiento.',
    cta: 'Financia un paquete para Colombia por $60,000',
    nota: 'Paquetes de subsidio para deciles I–IV.',
  },
};

const EMBUDO = ['Atracción', 'Convencimiento', 'Primera donación (Puente)', 'Retención', 'Incremento', 'Recomendación'];
const MESES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

function Bloque({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-[#EAF4F8] dark:bg-[#12293A] p-4">
      <p className="text-xs font-bold uppercase tracking-wider text-[#08416D] dark:text-sky-300">{titulo}</p>
      <div className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{children}</div>
    </div>
  );
}

export const CampaignScheme: React.FC<Props> = ({ campanas, unidades, onNavigate }) => {
  const c1 = campanas[0];
  const c2 = campanas[1];
  const c3 = campanas[2];
  if (!c1) return null;
  const total1 = num(c1.y27) + num(c1.y28) + num(c1.y29);
  const totalCampanas = campanas.reduce((a, c) => a + num(c.y27) + num(c.y28) + num(c.y29), 0);
  const maxAnio = Math.max(num(c1.y27), num(c1.y28), num(c1.y29), 1);
  const d1 = DETALLE['1'];
  const acta = unidades.find((u) => u.label.toLowerCase().includes('acta'));
  const orientacion = unidades.find((u) => u.label.toLowerCase().includes('orient'));
  return (
    <div id="esquema-campanas" className="mt-4">
      <Card>
        <MiniHead kicker="Esquema de lanzamiento" title="«Mi voluntad, por escrito» — esquema completo de campaña" desc="Esquema de marketing para la campaña 1, construido solo con cifras y piezas del plan aprobado. Las personas de cada perfil y las tres campañas se presentan con su mensaje, canal y ruta del donante; el financiamiento confirmado es $0." />
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <Bloque titulo="Objetivo">
            <p>Recaudar <strong>{c1.y27}</strong> en 2027, <strong>{c1.y28}</strong> en 2028 y <strong>{c1.y29}</strong> en 2029 para {c1.enfoque.toLowerCase()}. Total a 3 años: <strong>{money(total1)}</strong>, de {money(totalCampanas)} de las tres campañas.</p>
          </Bloque>
          <Bloque titulo="Persona compradora (target)">
            <p>{d1.persona}.</p>
            <p className="mt-1 text-xs text-slate-500">Persona 1 financia paquetes, actas y orientación; Persona 4, orientación y materiales, con $300/mes (Desarrollo 6.1).</p>
          </Bloque>
          <Bloque titulo="Mensaje central">
            <p className="font-semibold text-[#08416D] dark:text-sky-300">{d1.mensaje}</p>
            <p className="mt-1">Llamada a la acción: <strong>{d1.cta}</strong>.</p>
          </Bloque>
          <Bloque titulo="Canales">
            <p>{d1.canales}.</p>
            <p className="mt-1 text-xs text-slate-500">Canales de las personas 1 y 4 en Desarrollo institucional — Procuración 6.1.</p>
          </Bloque>
        </div>
        <div className="mt-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#08416D] dark:text-sky-300">Embudo — Ruta del donante</p>
          <div className="mt-2 space-y-1.5">
            {EMBUDO.map((etapa, i) => (
              <div key={etapa} className="flex items-center gap-2">
                <span className="w-6 shrink-0 text-center text-xs font-bold text-[#08416D]">{i + 1}</span>
                <div className="h-7 rounded-xl bg-gradient-to-r from-[#08416D] to-[#0F766E] flex items-center px-3 text-xs font-semibold text-white" style={{ width: `${100 - i * 13}%` }}>{etapa}</div>
              </div>
            ))}
          </div>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">La etapa 3 es la primera donación (Puente); la etapa 6, Recomendación, vuelve a alimentar la Atracción. Cultivación de 90 días y agradecimiento en 24–48 h (Desarrollo 6.1).</p>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#08416D] dark:text-sky-300">Cronograma — 3 campañas al año, de 6 a 8 semanas cada una</p>
            <div className="mt-3 grid grid-cols-12 gap-1 text-center text-[10px] font-semibold">
              {MESES.map((m, i) => {
                const enC1 = i === 1 || i === 2;
                const enC2 = i === 4 || i === 5;
                const enC3 = i === 8 || i === 9;
                return (
                  <div key={m} className={`rounded-lg py-2 ${enC1 ? 'bg-[#08416D] text-white' : enC2 ? 'bg-[#0F766E] text-white' : enC3 ? 'bg-[#0E7490] text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>{m}</div>
                );
              })}
            </div>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">Feb–Mar: «Mi voluntad, por escrito» · May–Jun: «Defensa que llega a tiempo» · Sep–Oct: «Que nadie se quede fuera» · Diciembre: sin campaña.</p>
          </div>
          <div className="rounded-2xl bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#08416D] dark:text-sky-300">Presupuesto (meta de recaudación) — Campaña 1</p>
            <div className="mt-3 space-y-2">
              {[{ anio: '2027', v: c1.y27 }, { anio: '2028', v: c1.y28 }, { anio: '2029', v: c1.y29 }].map((r) => (
                <div key={r.anio} className="flex items-center gap-2 text-sm">
                  <span className="w-10 font-semibold">{r.anio}</span>
                  <div className="h-5 rounded-lg bg-[#0F766E]" style={{ width: `${(num(r.v) / maxAnio) * 70}%` }} />
                  <span className="font-bold">{r.v}</span>
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">Total 3 años: <strong>{money(total1)}</strong>. Unidades del plan: 1 acta {acta ? acta.cost : '$1,856'}; 1 orientación {orientacion ? orientacion.cost : '$4,800'}.</p>
          </div>
        </div>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-sm">
            <thead><tr className="bg-[#EAF4F8] dark:bg-[#12293A] text-left text-xs uppercase tracking-wider text-[#08416D] dark:text-sky-300"><th className="px-3 py-2">KPI de la campaña</th><th className="px-3 py-2">Meta</th><th className="px-3 py-2">Semáforo MEAL</th></tr></thead>
            <tbody className="text-slate-700 dark:text-slate-300">
              <tr className="border-t border-slate-200 dark:border-slate-800"><td className="px-3 py-2">Recaudado vs. meta de la campaña</td><td className="px-3 py-2 font-semibold">{c1.y27} en 2027</td><td className="px-3 py-2">Verde ≥90% · Amarillo 70–89% · Rojo &lt;70%</td></tr>
              <tr className="border-t border-slate-200 dark:border-slate-800"><td className="px-3 py-2">Donantes que repiten (retención)</td><td className="px-3 py-2 font-semibold">Retención, etapa 4 de la Ruta del donante</td><td className="px-3 py-2">Verde ≥90% · Amarillo 70–89% · Rojo &lt;70%</td></tr>
              <tr className="border-t border-slate-200 dark:border-slate-800"><td className="px-3 py-2">Comprensión antes / después + referencia verificable</td><td className="px-3 py-2 font-semibold">Medir y destacar, con seguimiento documentado</td><td className="px-3 py-2">Corrección de la Entrega 2 (no IPO &gt;80% ni 100% de subsidio)</td></tr>
              <tr className="border-t border-slate-200 dark:border-slate-800"><td className="px-3 py-2">Recaudación anual del plan</td><td className="px-3 py-2 font-semibold">$2,150,920 / año</td><td className="px-3 py-2">Meta del plan 2027–2029</td></tr>
            </tbody>
          </table>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl bg-[#E6F4F1] dark:bg-[#0F2A2A] p-4">
          <p className="text-sm font-semibold text-[#0F766E] dark:text-teal-300">Landing de la campaña 1: «Mi voluntad, por escrito»</p>
          {onNavigate ? (
            <button type="button" onClick={() => onNavigate('desarrolloProcuracion')} className="rounded-full bg-[#08416D] px-4 py-2 text-sm font-bold text-white hover:bg-[#0F766E]">Ver la landing en Desarrollo institucional — Procuración 6.1 (sección 7)</button>
          ) : (
            <p className="text-sm text-slate-600 dark:text-slate-400">Ver la landing en Desarrollo institucional — Procuración 6.1, sección 7 «Páginas de campaña».</p>
          )}
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {[c2, c3].map((c) => {
            if (!c) return null;
            const d = DETALLE[c.n];
            const total = num(c.y27) + num(c.y28) + num(c.y29);
            return (
              <div key={c.n} className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Campaña {c.n} — resumen del mismo esquema</p>
                <p className="mt-1 text-base font-bold text-[#08416D] dark:text-sky-300">{c.nombre}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">{d.mensaje} {d.nota}</p>
                <dl className="mt-2 space-y-1 text-sm text-slate-700 dark:text-slate-300">
                  <div className="flex justify-between gap-2"><dt className="font-semibold">Objetivo</dt><dd className="text-right">{c.y27} · {c.y28} · {c.y29} (total {money(total)})</dd></div>
                  <div className="flex justify-between gap-2"><dt className="font-semibold">Persona</dt><dd className="text-right">{d.persona}</dd></div>
                  <div className="flex justify-between gap-2"><dt className="font-semibold">Mensaje</dt><dd className="text-right">{d.mensaje}</dd></div><div className="flex justify-between gap-2"><dt className="font-semibold">Canales</dt><dd className="text-right">{d.canales}</dd></div><div className="flex justify-between gap-2"><dt className="font-semibold">Embudo</dt><dd className="text-right">Atracción → Convencimiento → Primera donación (Puente) → Retención → Incremento → Recomendación</dd></div>
                  <div className="flex justify-between gap-2"><dt className="font-semibold">Cronograma</dt><dd className="text-right">{c.meses} · {c.enfoque}</dd></div>
                  <div className="flex justify-between gap-2"><dt className="font-semibold">CTA</dt><dd className="text-right">{d.cta}</dd></div>
                  <div className="flex justify-between gap-2"><dt className="font-semibold">Presupuesto</dt><dd className="text-right">{c.y27} (2027) · {c.y28} (2028) · {c.y29} (2029) = {money(total)}</dd></div><div className="flex justify-between gap-2"><dt className="font-semibold">KPI</dt><dd className="text-right">Recaudado vs. meta · Verde ≥90%</dd></div>
                </dl>
                {onNavigate && (
                  <button type="button" onClick={() => onNavigate('desarrolloProcuracion')} className="mt-3 rounded-full border border-[#08416D] px-3 py-1.5 text-xs font-bold text-[#08416D] dark:text-sky-300">Ver su landing en Desarrollo 6.1</button>
                )}
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">Fuente: cifras del plan (campañas, unidades y mezcla de fuentes) y piezas de Desarrollo 6.1 (personas, Ruta del donante, landing mockups). Ninguna cifra se recalcula ni se inventa aquí; los totales son sumas de las cifras dadas.</p>
      </Card>
    </div>
  );
};
