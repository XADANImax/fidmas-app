import React from 'react';
import { SectionHeader } from '../common/ReportPrimitives';
import { PlaceholderSection } from '../visuals/FidmasVisuals';

const PIEZAS = [
  { n: '2.1', titulo: 'Identidad institucional' },
  { n: '2.2', titulo: 'Estrategia externa' },
  { n: '2.3', titulo: 'Estrategia interna' },
  { n: '2.4', titulo: 'Matriz estratégica' },
  { n: '2.5', titulo: 'Iniciativas estratégicas' },
];

const METAS = [
  { anio: '2027', meta: 2150920 },
  { anio: '2028', meta: 2150920 },
  { anio: '2029', meta: 2150920 },
];

const MEZCLA = [
  { anio: '2027', fuentes: [{ nombre: 'Institucionales', pct: 60, color: '#08416D' }, { nombre: 'Grandes donantes', pct: 20, color: '#0D8A82' }, { nombre: 'Campañas', pct: 12, color: '#38A3A5' }, { nombre: 'Pequeños recurrentes', pct: 8, color: '#A8DADC' }] },
  { anio: '2028', fuentes: [{ nombre: 'Institucionales', pct: 50, color: '#08416D' }, { nombre: 'Grandes donantes', pct: 30, color: '#0D8A82' }, { nombre: 'Campañas', pct: 12, color: '#38A3A5' }, { nombre: 'Pequeños recurrentes', pct: 8, color: '#A8DADC' }] },
  { anio: '2029', fuentes: [{ nombre: 'Institucionales', pct: 40, color: '#08416D' }, { nombre: 'Grandes donantes', pct: 35, color: '#0D8A82' }, { nombre: 'Campañas', pct: 15, color: '#38A3A5' }, { nombre: 'Pequeños recurrentes', pct: 10, color: '#A8DADC' }] },
];

const MESES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

const CAMPANAS_GANTT = [
  { nombre: 'Mi voluntad, por escrito', inicio: 2, fin: 3, color: '#08416D' },
  { nombre: 'Defensa que llega a tiempo', inicio: 5, fin: 6, color: '#0D8A82' },
  { nombre: 'Que nadie se quede fuera', inicio: 9, fin: 10, color: '#38A3A5' },
];

const money = (n: number) => '$' + n.toLocaleString('en-US');

export const PlaneacionEstrategicaView: React.FC = () => (
  <div className="space-y-6">
    <SectionHeader
      kicker="4 - Planeación estratégica"
      title="A dónde va FIDMAS y cómo llega"
      subtitle="La estrategia en cinco piezas: identidad, afuera, adentro, matriz e iniciativas. Cada pieza ordena una parte de la estrategia de FIDMAS."
    />
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <p className="text-xs font-bold uppercase tracking-wider text-[#08416D] dark:text-sky-300">Mapa de la estrategia · Cinco piezas</p>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">En orden: identidad → afuera → adentro → matriz → iniciativas. Cada pieza ordena una parte de la estrategia de FIDMAS.</p>
      <div className="mt-4 grid gap-3 md:grid-cols-5">
        {PIEZAS.map((p) => (
          <div key={p.n} className="rounded-2xl border border-sky-200 bg-[#EAF2F8] p-4 dark:border-slate-700 dark:bg-[#12293A]">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#08416D] text-xs font-bold text-white">{p.n}</span>
            <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">{p.titulo}</p>
            <p className="mt-2 inline-block rounded-full bg-teal-100 px-2 py-0.5 text-[11px] font-semibold text-teal-800 dark:bg-teal-900 dark:text-teal-200">En esta sección</p>
          </div>
        ))}
      </div>
    </div>
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <p className="text-xs font-bold uppercase tracking-wider text-[#08416D] dark:text-sky-300">Cifras del plan 2027–2029</p>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Metas, mezcla de fuentes y cronograma, tomados del Plan de procuración de fondos 2027-2029.</p>
      <p className="mt-5 text-sm font-bold text-slate-900 dark:text-white">Metas anuales de recaudación</p>
      <div className="mt-2 flex items-end gap-4">
        {METAS.map((m) => (
          <div key={m.anio} className="flex flex-1 flex-col items-center">
            <p className="text-sm font-bold text-[#08416D] dark:text-sky-300">{money(m.meta)}</p>
            <div className="mt-1 flex h-32 w-full items-end rounded-xl bg-[#EAF4F8] dark:bg-[#12293A]">
              <div className="w-full rounded-xl bg-[#0D8A82]" style={{ height: `${(m.meta / 2150920) * 100}%` }} />
            </div>
            <p className="mt-1 text-xs font-semibold text-slate-600 dark:text-slate-300">{m.anio}</p>
          </div>
        ))}
      </div>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Total 3 años: <strong className="text-slate-900 dark:text-white">{money(6452760)}</strong> · Fin del plan: 31 dic 2029.</p>
      <p className="mt-6 text-sm font-bold text-slate-900 dark:text-white">Mezcla de fuentes por año</p>
      <div className="mt-2 space-y-3">
        {MEZCLA.map((y) => (
          <div key={y.anio}>
            <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-300"><span>{y.anio}</span><span>100%</span></div>
            <div className="mt-1 flex h-8 w-full overflow-hidden rounded-xl">
              {y.fuentes.map((f) => (
                <div key={f.nombre} className="flex items-center justify-center text-[11px] font-bold text-white" style={{ width: `${f.pct}%`, backgroundColor: f.color }} title={`${f.nombre}: ${f.pct}%`}>{f.pct >= 12 ? `${f.pct}%` : ''}</div>
              ))}
            </div>
            <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
              {y.fuentes.map((f) => (
                <span key={f.nombre} className="inline-flex items-center gap-1 text-[11px] text-slate-600 dark:text-slate-300"><span className="inline-block h-2.5 w-2.5 rounded-full" style={{ backgroundColor: f.color }} />{f.nombre} · {f.pct}%</span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm font-bold text-slate-900 dark:text-white">Cronograma de campañas 2027</p>
      <div className="mt-2">
        <div className="flex items-center gap-2">
          <span className="w-44 shrink-0" />
          <div className="grid flex-1 grid-cols-12 text-center text-[10px] font-semibold text-slate-500 dark:text-slate-400">
            {MESES.map((mes) => (<span key={mes}>{mes}</span>))}
          </div>
        </div>
        {CAMPANAS_GANTT.map((c) => (
          <div key={c.nombre} className="mt-2 flex items-center gap-2">
            <span className="w-44 shrink-0 text-xs font-semibold leading-tight text-slate-700 dark:text-slate-200">{c.nombre}</span>
            <div className="relative h-6 flex-1 rounded-lg bg-slate-100 dark:bg-slate-800">
              <div className="absolute top-0 h-6 rounded-lg" style={{ left: `${((c.inicio - 1) / 12) * 100}%`, width: `${((c.fin - c.inicio + 1) / 12) * 100}%`, backgroundColor: c.color }} title={`${c.nombre}: meses ${c.inicio}–${c.fin}`} />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">Feb–Mar: «Mi voluntad, por escrito» · May–Jun: «Defensa que llega a tiempo» · Sep–Oct: «Que nadie se quede fuera» · Diciembre: sin campaña con meta propia.</p>
    </div>
      <section className="rounded-2xl border border-teal-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"><div className="flex items-center gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#08416D] text-sm font-bold text-white">2.1</span><div><h3 className="text-lg font-bold text-slate-900 dark:text-white">Identidad institucional</h3><p className="text-sm text-slate-600 dark:text-slate-300">Quién es FIDMAS y qué promete en cada orientación.</p></div></div><div className="mt-4 grid gap-3 md:grid-cols-3"><article className="rounded-2xl bg-gradient-to-br from-[#08416D] to-[#0D8A82] p-4 text-white"><p className="text-xs font-bold uppercase tracking-wider text-teal-100">Misión</p><p className="mt-2 text-sm leading-relaxed">Orientar en lenguaje claro, sin carácter vinculante, a personas de los deciles I-IV que enfrentan decisiones sobre el final de la vida, conectarlas con referencias verificables a profesionales independientes y documentar las barreras que les impiden decidir, protegiendo siempre sus datos.</p></article>
      <article className="rounded-2xl bg-[#EAF2F8] p-4 dark:bg-slate-800"><p className="text-xs font-bold uppercase tracking-wider text-[#0D8A82]">Visión</p><p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">Un México donde el acceso a información clara y a referencias verificables para decidir sobre el final de la vida no dependa del ingreso, y donde cada barrera documentada se convierta en evidencia para mejorar la respuesta institucional.</p></article>
      <article className="rounded-2xl bg-[#E6F4F1] p-4 dark:bg-slate-800"><p className="text-xs font-bold uppercase tracking-wider text-[#08416D] dark:text-teal-300">Valores</p><ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-slate-700 dark:text-slate-200"><li>Claridad y autonomía de cada persona.</li><li>Equidad: los deciles I-IV primero.</li><li>Verificabilidad de cada referencia.</li><li>Privacidad: cero PII, sin nombre ni contacto.</li><li>Independencia con límites claros: orientación no vinculante.</li><li>Transparencia en cifras y decisiones.</li></ul></article></div>
      <div className="mt-4 flex flex-wrap items-center gap-2"><span className="text-xs font-bold uppercase tracking-wider text-slate-500">Objetivos que guían la identidad</span><span className="rounded-full bg-[#08416D] px-3 py-1 text-xs font-semibold text-white">Orientación clara</span><span className="rounded-full bg-[#0D8A82] px-3 py-1 text-xs font-semibold text-white">Referencia verificable</span><span className="rounded-full bg-[#38A3A5] px-3 py-1 text-xs font-semibold text-white">Documentación de barreras</span><span className="rounded-full bg-[#57CC99] px-3 py-1 text-xs font-semibold text-white">Acceso equitativo I-IV</span><span className="rounded-full bg-[#08416D] px-3 py-1 text-xs font-semibold text-white">Protección de datos</span></div></section>
      <section className="rounded-2xl border border-teal-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"><div className="flex items-center gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0D8A82] text-sm font-bold text-white">2.2</span><div><h3 className="text-lg font-bold text-slate-900 dark:text-white">Estrategia externa</h3><p className="text-sm text-slate-600 dark:text-slate-300">Cómo se relaciona FIDMAS con su entorno: población, donantes, aliados y marco jurídico.</p></div></div><div className="mt-4 grid gap-3 md:grid-cols-3"><article className="rounded-2xl bg-gradient-to-br from-[#08416D] to-[#0D8A82] p-4 text-white"><p className="text-xs font-bold uppercase tracking-wider text-teal-100">Población prioritaria · deciles I-IV</p><p className="mt-2 text-sm leading-relaxed">Personas de los deciles I-IV (ENIGH 2024) que necesitan decidir sobre el final de su vida y hoy no pueden pagar la vía privada internacional. El origen de la orientación es Ciudad de México; los paquetes de subsidio se dirigen a Colombia y Suiza, y Países Bajos se estudia como referencia jurídica.</p><p className="mt-2 text-2xl font-bold">I-IV <span className="text-sm font-semibold text-teal-100">deciles prioritarios</span></p></article>
      <article className="rounded-2xl bg-[#EAF2F8] p-4 dark:bg-slate-800"><p className="text-xs font-bold uppercase tracking-wider text-[#0D8A82]">Donantes y aliados</p><p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">Cinco perfiles de donante guían la procuración: la profesional que ya pensó su voluntad, el aliado de derechos humanos, la empresa con causa, el familiar que acompaña y el donante recurrente de comunidad. Tres campañas los convocan: «Mi voluntad, por escrito», «Defensa que llega a tiempo» y «Que nadie se quede fuera».</p></article>
      <article className="rounded-2xl bg-[#E6F4F1] p-4 dark:bg-slate-800"><p className="text-xs font-bold uppercase tracking-wider text-[#08416D] dark:text-teal-300">Entorno jurídico</p><ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-slate-700 dark:text-slate-200"><li>México: Art. 312 CPF y Art. 166 Bis 21 LGS, con voluntad anticipada.</li><li>Colombia: sentencia C-233/21 y Resolución 971/2021.</li><li>Suiza: Art. 115 del Código Penal suizo.</li><li>Países Bajos: EuthanasieCode y RTE 2026, referencia jurisdiccional únicamente; no es destino FIDMAS.</li></ul></article></div>
      <div className="mt-4 flex flex-wrap items-center gap-2"><span className="text-xs font-bold uppercase tracking-wider text-slate-500">Ruta del donante</span><span className="rounded-full bg-[#08416D] px-3 py-1 text-xs font-semibold text-white">1 · Descubrimiento</span><span className="rounded-full bg-[#0D8A82] px-3 py-1 text-xs font-semibold text-white">2 · Confianza</span><span className="rounded-full bg-[#38A3A5] px-3 py-1 text-xs font-semibold text-white">3 · Primera aportación</span><span className="rounded-full bg-[#57CC99] px-3 py-1 text-xs font-semibold text-white">4 · Recurrencia</span><span className="rounded-full bg-[#08416D] px-3 py-1 text-xs font-semibold text-white">5 · Embajador</span></div></section>
    <section className="rounded-2xl border border-teal-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"><div className="flex items-center gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0D8A82] text-sm font-bold text-white">2.3</span><div><h3 className="text-lg font-bold text-slate-900 dark:text-white">Estrategia interna</h3><p className="text-sm text-slate-600 dark:text-slate-300">Equipo, procesos y regla de viabilidad que ordenan el trabajo interno de FIDMAS.</p></div></div><div className="mt-4 grid gap-3 md:grid-cols-3"><article className="rounded-2xl bg-gradient-to-br from-[#0D8A82] to-[#08416D] p-4 text-white"><h4 className="text-xs font-bold uppercase tracking-wider text-teal-100">Equipo y responsables</h4><ul className="mt-2 list-disc space-y-1 pl-4 text-sm leading-relaxed"><li>Dirección Ejecutiva — Xadani Donají Carrizal Martínez</li><li>Coordinación General y Procuración de Fondos — Constanza Carrizal Martínez, también representante legal</li><li>Administración y Finanzas — Isalia López</li><li>Especialistas externos independientes para la revisión profesional y jurídica</li></ul></article><article className="rounded-2xl bg-[#E4F2F8] p-4 dark:bg-slate-800"><h4 className="text-xs font-bold uppercase tracking-wider text-[#08416D] dark:text-teal-300">Procesos del método de 5 pasos</h4><ol className="mt-2 list-decimal space-y-1 pl-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200"><li>Escuchar y registrar sin datos personales</li><li>Orientar en lenguaje claro, sin carácter vinculante</li><li>Verificar la referencia antes de entregarla</li><li>Conectar con el profesional independiente adecuado</li><li>Dar seguimiento voluntario y documentar la barrera encontrada</li></ol></article><article className="rounded-2xl bg-[#E6F4F1] p-4 dark:bg-slate-800"><h4 className="text-xs font-bold uppercase tracking-wider text-[#0D8A82] dark:text-teal-300">Regla de viabilidad</h4><p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">Una actividad solo arranca cuando están completas sus cuatro condiciones: especialista disponible, fondos asignados, protocolo aprobado y responsable con suplente. Si falta una, la actividad se mantiene en fase de diseño y no se promete a las personas usuarias.</p></article></div></section>
    <section className="rounded-2xl border border-teal-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"><div className="flex items-center gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0D8A82] text-sm font-bold text-white">2.4</span><div><h3 className="text-lg font-bold text-slate-900 dark:text-white">Matriz estratégica</h3><p className="text-sm text-slate-600 dark:text-slate-300">Fortalezas, debilidades, oportunidades y amenazas que orientan la estrategia de FIDMAS.</p></div></div><div className="mt-4 grid gap-3 md:grid-cols-2"><article className="rounded-2xl bg-gradient-to-br from-[#0D8A82] to-[#08416D] p-4 text-white"><h4 className="text-xs font-bold uppercase tracking-wider text-teal-100">Fortalezas</h4><ul className="mt-2 list-disc space-y-1 pl-4 text-sm leading-relaxed"><li>Alcance claro de orientación no vinculante en lenguaje claro</li><li>Referencias verificables a profesionales independientes</li><li>Roles definidos: Dirección Ejecutiva, Coordinación General/Procuración y Administración y Finanzas</li><li>Plan de procuración 2027–2029 con metas y herramienta MEAL</li><li>Protección de datos con cero PII</li></ul></article><article className="rounded-2xl bg-[#E4F2F8] p-4 dark:bg-slate-800"><h4 className="text-xs font-bold uppercase tracking-wider text-[#08416D] dark:text-teal-300">Debilidades</h4><ul className="mt-2 list-disc space-y-1 pl-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200"><li>Financiamiento confirmado de $0 y brecha del Año 1 de $2,150,920</li><li>Base de donantes aún por construir</li><li>Dependencia de especialistas externos y convenios por formalizar</li><li>Capacidad operativa pequeña frente a las metas</li></ul></article><article className="rounded-2xl bg-[#E6F4F1] p-4 dark:bg-slate-800"><h4 className="text-xs font-bold uppercase tracking-wider text-[#0D8A82] dark:text-teal-300">Oportunidades</h4><ul className="mt-2 list-disc space-y-1 pl-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200"><li>Pipeline institucional activo de $1,581,250, con ponderado de $341,875</li><li>Campañas y grandes donantes del plan 2027–2029</li><li>Alianzas con academia y profesionales</li><li>Documentar barreras para generar evidencia</li><li>Referencias jurídicas de Colombia y Suiza como destinos regulados</li></ul></article><article className="rounded-2xl bg-gradient-to-br from-[#08416D] to-[#0D8A82] p-4 text-white"><h4 className="text-xs font-bold uppercase tracking-wider text-teal-100">Amenazas</h4><ul className="mt-2 list-disc space-y-1 pl-4 text-sm leading-relaxed"><li>Barreras legales de los artículos 312 CPF y 166 Bis 21 LGS</li><li>Desconfianza por lo sensible del tema</li><li>Variación del tipo de cambio en apoyos en USD</li><li>Elegibilidad y límites de financiadores</li><li>Riesgos de privacidad y reputación si falla una referencia</li></ul></article></div></section>
    <section className="rounded-2xl border border-teal-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"><div className="flex items-center gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0D8A82] text-sm font-bold text-white">2.5</span><div><h3 className="text-lg font-bold text-slate-900 dark:text-white">Iniciativas estratégicas</h3><p className="text-sm text-slate-600 dark:text-slate-300">Las iniciativas que ponen en marcha la estrategia.</p></div></div><div className="mt-4 grid gap-3 md:grid-cols-3"><article className="rounded-2xl bg-gradient-to-br from-[#0D8A82] to-[#08416D] p-4 text-white"><h4 className="text-xs font-bold uppercase tracking-wider text-teal-100">Iniciativa 1</h4><p className="mt-2 font-bold">Orientación clara y referencias verificables</p><p className="mt-2 text-sm leading-relaxed">Orientación en lenguaje claro y conexión con profesionales independientes. Metas del Año 1: 60 orientaciones y 15 actas.</p></article><article className="rounded-2xl bg-[#E4F2F8] p-4 dark:bg-slate-800"><h4 className="text-xs font-bold uppercase tracking-wider text-[#08416D] dark:text-teal-300">Iniciativa 2</h4><p className="mt-2 font-bold text-slate-900 dark:text-white">Evidencia y coordinación</p><p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">Documentar barreras, publicar 1 informe, formalizar 2 convenios y realizar 4 talleres para mejorar la respuesta institucional.</p></article><article className="rounded-2xl bg-[#E6F4F1] p-4 dark:bg-slate-800"><h4 className="text-xs font-bold uppercase tracking-wider text-[#0D8A82] dark:text-teal-300">Iniciativa 3</h4><p className="mt-2 font-bold text-slate-900 dark:text-white">Sostenibilidad y gobernanza</p><p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">Procuración diversificada sin que un financiador pase del 35%, seguimiento MEAL, protección de datos y continuidad operativa durante el plan 2027–2029.</p></article></div></section>
  </div>
);
