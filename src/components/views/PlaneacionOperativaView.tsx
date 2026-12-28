import React, { useEffect } from 'react';
import { PoaBudgetChart } from '../charts/PoaBudgetChart';
import { SectionHeader } from '../common/ReportPrimitives';
import { BudgetStrangulationChart } from '../visuals/FunnelMatrix'; import { CampaignScheme } from '../visuals/CampaignScheme';
import { StressRunSummary } from '../../engine/stressEngine';
import { GlobalFilters } from '../../types/fidmas';

interface Props {
  filters: GlobalFilters;
  stressSummary: StressRunSummary;
  onResetFilters: () => void;
  focusSection?: string; onNavigate?: (view: string) => void;
}

const fmt = (n: number) => '$' + n.toLocaleString('en-US');

const metasAnuales = [
  { n: '60', label: 'orientaciones' },
  { n: '15', label: 'actas' },
  { n: '8', label: 'amparos' },
  { n: '3', label: 'paquetes de subsidio' },
  { n: '2', label: 'convenios' },
  { n: '4', label: 'talleres' },
  { n: '1', label: 'informe anual' },
];

const poaBudget = [
  { code: 'POA-FADM', label: 'Operación', amount: 870000 },
  { code: 'POA-F04', label: 'Paquetes', amount: 459080 },
  { code: 'POA-F03', label: 'Amparos y revisión', amount: 320000 },
  { code: 'POA-F01', label: 'Orientación y materiales', amount: 288000 },
  { code: 'POA-F06', label: 'MEAL / tecnología / datos', amount: 120000 },
  { code: 'POA-F07', label: 'Capacitación', amount: 36000 },
  { code: 'POA-F05', label: 'Directorio y convenios', amount: 30000 },
  { code: 'POA-F02', label: 'Actas', amount: 27840 },
];

const mix = [
  {
    year: '2027',
    segments: [
      { label: 'Institucional', amount: '$1,290,000', pct: 60, color: '#1e3a5f' },
      { label: 'Grandes donantes', amount: '$430,000', pct: 20, color: '#0f766e' },
      { label: 'Campañas', amount: '$260,000', pct: 12, color: '#b45309' },
      { label: 'Pequeños recurrentes', amount: '$170,920', pct: 8, color: '#64748b' },
    ],
  },
  {
    year: '2028',
    segments: [
      { label: 'Institucional', amount: '$1,075,000', pct: 50, color: '#1e3a5f' },
      { label: 'Grandes donantes', amount: '$645,000', pct: 30, color: '#0f766e' },
      { label: 'Campañas', amount: '$260,000', pct: 12, color: '#b45309' },
      { label: 'Pequeños recurrentes', amount: '$170,920', pct: 8, color: '#64748b' },
    ],
  },
  {
    year: '2029',
    segments: [
      { label: 'Institucional', amount: '$860,000', pct: 40, color: '#1e3a5f' },
      { label: 'Grandes donantes', amount: '$752,000', pct: 35, color: '#0f766e' },
      { label: 'Campañas', amount: '$323,000', pct: 15, color: '#b45309' },
      { label: 'Pequeños recurrentes', amount: '$215,920', pct: 10, color: '#64748b' },
    ],
  },
];

const mixTotals = [
  { label: 'Institucional', amount: '$3,225,000' },
  { label: 'Grandes donantes', amount: '$1,827,000' },
  { label: 'Campañas', amount: '$843,000' },
  { label: 'Pequeños recurrentes', amount: '$557,760' },
];

const unidades = [
  { label: '1 acta', cost: '$1,856' },
  { label: '1 orientación', cost: '$4,800' },
  { label: '1 caso paliativo', cost: '$5,000' },
  { label: '1 taller', cost: '$9,000' },
  { label: '1 amparo', cost: '$25,000' },
  { label: '1 paquete Colombia', cost: '$60,000' },
  { label: '1 paquete Suiza', cost: '$289,080' },
];

const campanas = [
  { n: '1', nombre: 'Mi voluntad, por escrito', meses: 'Feb–Mar', enfoque: 'Actas y orientación', y27: '$90,000', y28: '$90,000', y29: '$99,000' },
  { n: '2', nombre: 'Defensa que llega a tiempo', meses: 'May–Jun', enfoque: 'Amparos', y27: '$90,000', y28: '$90,000', y29: '$99,000' },
  { n: '3', nombre: 'Que nadie se quede fuera', meses: 'Sep–Oct', enfoque: 'Paquetes de subsidio (deciles I–IV)', y27: '$80,000', y28: '$80,000', y29: '$125,000' },
];

const pipeline = [
  { code: 'OP-F01', fondo: 'Open Society', monto: '$500,000', notas: 'Continuo. Carta de indagación de 1–2 páginas.' },
  { code: 'OP-F02', fondo: 'The Conservation, Food & Health Foundation', monto: 'USD 30,000 ($525,000)', notas: 'Ciclo May–Jun 2027. Una propuesta por organización por año. Tope: 25% del presupuesto operativo. Sin costos indirectos. Pago en diciembre de 2027.' },
  { code: 'OP-F03', fondo: 'Fondo Noruego', monto: 'USD 15,000 ($262,500)', notas: '—' },
  { code: 'OP-F04', fondo: 'Front Line Defenders', monto: 'Hasta EUR 7,500 ($153,750)', notas: '—' },
  { code: 'OP-F05', fondo: 'Fondo de Acción Urgente', monto: 'Hasta USD 8,000 ($140,000)', notas: '—' },
];

const nivelesDonante = [
  { nivel: 'Aliado Fundador', monto: '$150,000+ por año' },
  { nivel: 'Aliado Estratégico', monto: '$60,000–$149,999 por año' },
  { nivel: 'Aliado Sostén', monto: '$30,000–$59,999 por año' },
];

const carteraMayores = [
  { year: '2027', donantes: '5 donantes', promedio: '$86,000 por donante' },
  { year: '2028', donantes: '8 donantes', promedio: '$80,625 por donante' },
  { year: '2029', donantes: '10 donantes', promedio: '$75,200 por donante' },
];

const indicadoresMeal = [
  { indicador: 'Orientaciones realizadas', meta: '60 por año' },
  { indicador: 'Actas realizadas', meta: '15 por año' },
  { indicador: 'Amparos realizados', meta: '8 por año' },
  { indicador: 'Paquetes de subsidio entregados', meta: '3 por año' },
  { indicador: 'Convenios firmados', meta: '2 por año' },
  { indicador: 'Talleres realizados', meta: '4 por año' },
  { indicador: 'Informe anual publicado', meta: '1 por año' },
  { indicador: 'Recaudación anual', meta: '$2,150,920 MXN' },
  { indicador: 'Concentración máxima por donante', meta: 'Máximo 35% del presupuesto anual ($752,822)' },
  { indicador: 'Pipeline institucional activo', meta: 'Meta institucional del año (2027: $1,290,000)' },
  { indicador: 'Donantes mayores activos', meta: '5 en 2027 · 8 en 2028 · 10 en 2029' },
  { indicador: 'Donantes recurrentes ($300/mes)', meta: '~48 en 2027–2028 · ~60 en 2029' },
];

const cadencia = [
  { cuando: 'Semanal', que: 'Tablero.' },
  { cuando: 'Mensual', que: 'Semáforo de una página.' },
  { cuando: 'Trimestral', que: 'Sesión de aprendizaje: continuar, corregir o abandonar.' },
  { cuando: 'Semestral', que: 'Sesión de cuentas.' },
  { cuando: 'Anual', que: 'Evaluación anual.' },
  { cuando: 'Oct–Dic 2029', que: 'Evaluación final (cierre del plan).' },
];

const personas = [
  { n: '1', nombre: 'Familiar con experiencia directa', motiva: 'Empatía y equidad', financia: 'Paquetes de subsidio, actas y orientación', canal: 'Recomendación y contacto directo', objecion: 'Desconfianza y dolor' },
  { n: '2', nombre: 'Profesional defensora, 30–50 años', motiva: 'Convicción en derechos humanos', financia: 'Amparos, directorio verificado e informes de barreras', canal: 'Redes profesionales y academia', objecion: 'Falta de evidencia jurídica' },
  { n: '3', nombre: 'Filántropa estratégica', motiva: 'Impacto sistémico y legado', financia: 'Estructura, reserva de 3 meses, gobernanza y auditoría', canal: 'Relación directa e informes', objecion: 'Forma jurídica sin verificar y sin trayectoria' },
  { n: '4', nombre: 'Joven digital, 25–40 años', motiva: 'Equidad y derechos', financia: 'Orientación y materiales claros', canal: 'Redes sociales', objecion: 'No entiende el tema / monto pequeño' },
  { n: '5', nombre: 'Financiador institucional', motiva: 'Cumplimiento y resultados medibles', financia: 'Actividades POA y MEAL', canal: 'Convocatorias OP-F01 a OP-F11', objecion: 'Elegibilidad' },
];

const bloquesValidacion = [
  'Perfil',
  'Vínculo personal',
  'Valores',
  'Conocimiento de FIDMAS',
  'Motivación y barreras',
  'Forma y canal',
];

const etapasRuta = [
  { n: '1', nombre: 'Atracción', piensa: 'Conoce FIDMAS por recomendación o por su canal.', hace: 'Difunde por el canal de cada persona.', senal: 'Primer contacto.' },
  { n: '2', nombre: 'Convencimiento', piensa: 'Evalúa si confía en FIDMAS.', hace: 'Muestra evidencia y responde objeciones.', senal: 'Decide donar.' },
  { n: 'PUENTE', nombre: 'Primera donación', piensa: 'Hace su primera aportación.', hace: 'Confirma y agradece en 24–48 h.', senal: 'Donación registrada.' },
  { n: '3', nombre: 'Retención', piensa: 'Espera saber qué pasó con su donación.', hace: 'Envía informe a los 30 días y luego informe trimestral.', senal: 'Sigue donando; compromiso anual por escrito.' },
  { n: '4', nombre: 'Incremento', piensa: 'Considera dar más.', hace: 'Solo lo pide después de informar (regla de oro).', senal: 'Aumenta su aporte o renueva su compromiso.' },
  { n: '5', nombre: 'Recomendación', piensa: 'Confía y recomienda FIDMAS.', hace: 'Ofrece sesión semestral de cuentas.', senal: 'Atrae a una persona nueva: el ciclo se repite.' },
];

const rutaPorPersona = [
  { persona: '1 · Familiar con experiencia directa', atrae: 'Recomendación y contacto directo', convence: 'Ver que su aporte paga actas, orientación o paquetes', recomienda: 'Informe a los 30 días y resultado visible' },
  { persona: '2 · Profesional defensora', atrae: 'Redes profesionales y academia', convence: 'Evidencia jurídica: amparos, directorio verificado e informes', recomienda: 'Resultados verificables' },
  { persona: '3 · Filántropa estratégica', atrae: 'Relación directa e informes', convence: 'Gobernanza, auditoría y reserva de 3 meses', recomienda: 'Informes y cuentas claras' },
  { persona: '4 · Joven digital', atrae: 'Redes sociales', convence: 'Materiales claros y orientación concreta', recomienda: 'Entender el tema y ver el impacto' },
  { persona: '5 · Financiador institucional', atrae: 'Convocatorias OP-F01 a OP-F11', convence: 'Cumplimiento y resultados medibles (POA y MEAL)', recomienda: 'Cumplimiento y resultados documentados' },
];

const adminTabs = [
  { tab: 'INSTRUCCIONES', uso: 'Cómo usar el archivo de administración.' },
  { tab: 'RUTA_ACCIONES', uso: '25 acciones numeradas de la ruta del donante.' },
  { tab: 'REGISTRO_DONANTES', uso: '100 filas para registrar donantes.' },
  { tab: 'TABLERO', uso: 'Semáforos y avance de la ruta.' },
  { tab: 'POR_PERSONA', uso: 'Seguimiento por persona.' },
  { tab: 'CALENDARIO', uso: 'Momentos relativos de cada acción.' },
];

const Card = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={`rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 ${className ?? ''}`}>{children}</div>
);

const MiniHead = ({ kicker, title, desc }: { kicker: string; title: string; desc?: string }) => (
  <div className="mb-3">
    <p className="text-xs font-semibold uppercase tracking-widest text-teal-700 dark:text-teal-300">{kicker}</p>
    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h3>
    {desc ? <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{desc}</p> : null}
  </div>
);

const thCls = 'border-b border-slate-200 px-2 py-2 text-left font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200';
const tdCls = 'border-b border-slate-100 px-2 py-2 align-top text-slate-700 dark:border-slate-800 dark:text-slate-300';

const MetasStrip = () => (
  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
    {metasAnuales.map((m) => (
      <div key={m.label} className="rounded-xl bg-slate-50 p-3 text-center dark:bg-slate-800">
        <p className="text-2xl font-bold text-slate-900 dark:text-white">{m.n}</p>
        <p className="text-xs text-slate-600 dark:text-slate-300">{m.label}</p>
      </div>
    ))}
  </div>
);

const PoaBarChart = () => (
  <div className="space-y-3">
    {poaBudget.map((b) => (
      <div key={b.code}>
        <div className="flex items-baseline justify-between gap-2 text-sm">
          <span className="font-medium text-slate-800 dark:text-slate-200">{b.code} · {b.label}</span>
          <span className="font-semibold text-slate-900 dark:text-white">{fmt(b.amount)}</span>
        </div>
        <div className="mt-1 h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div className="h-full rounded-full bg-teal-600" style={{ width: `${(b.amount / 870000) * 100}%` }} />
        </div>
      </div>
    ))}
    <p className="pt-1 text-sm font-semibold text-slate-900 dark:text-white">Total anual: {fmt(2150920)} MXN</p>
  </div>
);

const StageBox = ({ n, name }: { n: string; name: string }) => (
  <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-center dark:border-slate-700 dark:bg-slate-800">
    <p className="text-xs font-semibold uppercase tracking-widest text-teal-700 dark:text-teal-300">Etapa {n}</p>
    <p className="text-sm font-bold text-slate-900 dark:text-white">{name}</p>
  </div>
);

const MixYear = ({ year, segments }: { year: string; segments: { label: string; amount: string; pct: number; color: string }[] }) => (
  <div>
    <p className="mb-1 text-sm font-bold text-slate-900 dark:text-white">{year} · Total {fmt(2150920)} MXN</p>
    <div className="flex h-8 w-full overflow-hidden rounded-full">
      {segments.map((s) => (
        <div key={s.label} title={`${s.label}: ${s.amount} (${s.pct}%)`} className="h-full" style={{ width: `${s.pct}%`, backgroundColor: s.color }} />
      ))}
    </div>
    <div className="mt-2 grid grid-cols-2 gap-1 text-xs sm:grid-cols-4">
      {segments.map((s) => (
        <p key={s.label} className="text-slate-700 dark:text-slate-300"><span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: s.color }} />{s.label}: {s.amount} ({s.pct}%)</p>
      ))}
    </div>
  </div>
);

export const PlaneacionOperativaView: React.FC<Props> = ({ filters, stressSummary, focusSection, onNavigate }) => {
  const isStressActive = filters.escenario !== 'baseline';
  useEffect(() => {
    if (!focusSection) return;
    const el = document.getElementById(focusSection);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [focusSection]);
  return (
    <div className="space-y-6">
      <SectionHeader
        kicker="5 - Planeación operativa anual"
        title="El plan, año por año"
        subtitle="POA Año 1 con su presupuesto, los años 2 y 3, el seguimiento MEAL y la procuración de fondos. Plan plano 2027–2029: $2,150,920 MXN por año."
      />
      <section>
        <SectionHeader kicker="3.1" title="POA Año 1" subtitle="Presupuesto del primer año: $2,150,920 MXN. Metas anuales: 60 orientaciones, 15 actas, 8 amparos, 3 paquetes de subsidio, 2 convenios, 4 talleres y 1 informe anual." />
        <PoaBudgetChart
          starvationData={stressSummary.poaStarvation}
          isStressActive={isStressActive}
          fxRate={stressSummary.config.fxRateMxnPerUsd}
        />
        <div className="mt-4">
          <Card>
            <MiniHead kicker="Metas anuales" title="Metas del Año 1 (se repiten cada año)" desc="Son metas por año, como en el plan. El plan es plano: el mismo presupuesto y las mismas metas cada año." />
            <MetasStrip />
          </Card>
        </div>
      </section>
      <section>
        <SectionHeader kicker="3.2" title="POA Año 2" subtitle="Repite el Año 1: el plan es plano. Mismo presupuesto anual de $2,150,920 MXN y mismas metas por año." />
        <Card>
          <MiniHead kicker="2028 · Construir sobre la base" title="Metas del Año 2" desc="2028: retener y aumentar. Mismas metas que el Año 1, porque el plan es plano (metas por año, como en el plan)." />
          <MetasStrip />
          <p className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">Presupuesto Año 2: {fmt(2150920)} MXN</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Mezcla de fuentes 2028: institucional $1,075,000 (50%), grandes donantes $645,000 (30%), campañas $260,000 (12%), pequeños recurrentes $170,920 (8%). Donantes mayores: 8, con un promedio de $80,625 por donante.</p>
        </Card>
      </section>
      <section>
        <SectionHeader kicker="3.3" title="POA Año 3" subtitle="Repite el Año 1: el plan es plano. Mismo presupuesto anual de $2,150,920 MXN y mismas metas por año. Cierre del plan 2027–2029 ($6,452,760 MXN)." />
        <Card>
          <MiniHead kicker="2029 · Cerrar bien" title="Metas del Año 3" desc="2029: cerrar bien. El plan es terminal y termina el 31 de diciembre de 2029. Mismas metas que el Año 1, porque el plan es plano." />
          <MetasStrip />
          <p className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">Presupuesto Año 3: {fmt(2150920)} MXN</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Mezcla de fuentes 2029: institucional $860,000 (40%), grandes donantes $752,000 (35%), campañas $323,000 (15%), pequeños recurrentes $215,920 (10%). Donantes mayores: 10, con un promedio de $75,200 por donante.</p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Último trimestre de 2029 (cierre): evaluación final, auditoría final, informe final, cierre de convenios, archivo protegido de datos y entrega del directorio. En 2029, solo propuestas con desembolso dentro de 2029.</p>
        </Card>
      </section>
      <section>
        <SectionHeader kicker="3.4" title="Seguimiento" subtitle="Herramienta MEAL: 9 pestañas y 12 indicadores con línea base $0 / 0%. Nada se registra como confirmado hasta que ocurre." />
        <Card>
          <MiniHead kicker="Herramienta MEAL" title="12 indicadores con línea base $0 / 0%" desc="Semáforos: verde 90% o más del plan; amarillo 70–89%; rojo menos de 70% o un financiador por encima del 35%. Los 12 indicadores parten de línea base $0 / 0%." />
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr>
                  <th className={thCls}>Indicador</th>
                  <th className={thCls}>Meta</th>
                  <th className={thCls}>Línea base</th>
                  <th className={thCls}>Estado</th>
                </tr>
              </thead>
              <tbody>
                {indicadoresMeal.map((row) => (
                  <tr key={row.indicador}>
                    <td className={tdCls}>{row.indicador}</td>
                    <td className={tdCls}>{row.meta}</td>
                    <td className={tdCls}>$0 / 0%</td>
                    <td className={tdCls}>Sin medición todavía</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-emerald-100 px-2 py-1 font-semibold text-emerald-800">Verde: 90% o más del plan</span>
            <span className="rounded-full bg-amber-100 px-2 py-1 font-semibold text-amber-800">Amarillo: 70–89% del plan</span>
            <span className="rounded-full bg-red-100 px-2 py-1 font-semibold text-red-800">Rojo: menos de 70% o un financiador por encima del 35%</span>
          </div>
        </Card>
        <div className="mt-4">
          <Card>
            <MiniHead kicker="Cadencia de revisión" title="Cuándo se revisa el plan" desc="La herramienta MEAL tiene 9 pestañas. La sesión trimestral de aprendizaje decide: continuar, corregir o abandonar." />
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr>
                    <th className={thCls}>Cuándo</th>
                    <th className={thCls}>Qué se revisa</th>
                  </tr>
                </thead>
                <tbody>
                  {cadencia.map((c) => (
                    <tr key={c.cuando}>
                      <td className={tdCls}>{c.cuando}</td>
                      <td className={tdCls}>{c.que}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </section>
      <section>
        <SectionHeader kicker="Presupuestos" title="Presupuestos: lo que se necesita vs. lo confirmado" subtitle="El mismo plan anual, visto por rubro: todos los rubros suman $2,150,920 MXN por año." />
        <BudgetStrangulationChart />
        <div className="mt-4">
          <Card>
            <MiniHead kicker="Brecha" title="Financiamiento confirmado hoy: $0" desc="La brecha por cubrir cada año es de $2,150,920 MXN. Total 2027–2029: $6,452,760 MXN ($7,098,036 MXN con 10% de contingencia)." />
            <PoaBarChart />
          </Card>
        </div>
      </section>
      <section>
        <SectionHeader kicker="Buyer personas" title="Buyer personas" subtitle="5 personas: perfiles de donante con su motivación, canal y objeción; financiamiento confirmado hoy: $0." />
        <div className="grid gap-3 md:grid-cols-2">
          {personas.map((p) => (
            <Card key={p.n}>
              <p className="text-xs font-semibold uppercase tracking-widest text-teal-700 dark:text-teal-300">Persona {p.n}</p>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{p.nombre}</h3>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-300"><span className="font-semibold">La motiva: </span>{p.motiva}</p>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-300"><span className="font-semibold">Financia: </span>{p.financia}</p>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-300"><span className="font-semibold">Canal: </span>{p.canal}</p>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-300"><span className="font-semibold">Objeción: </span>{p.objecion}</p>
            </Card>
          ))}
        </div>
        <div className="mt-4">
          <Card>
            <MiniHead kicker="Matriz de comparación" title="Las 5 personas, lado a lado" desc="Las cinco personas con su motivación, lo que financian, su canal y su objeción." />
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr>
                    <th className={thCls}>Persona</th>
                    <th className={thCls}>La motiva</th>
                    <th className={thCls}>Financia</th>
                    <th className={thCls}>Canal</th>
                    <th className={thCls}>Objeción</th>
                  </tr>
                </thead>
                <tbody>
                  {personas.map((p) => (
                    <tr key={p.n}>
                      <td className={tdCls}>{p.n} · {p.nombre}</td>
                      <td className={tdCls}>{p.motiva}</td>
                      <td className={tdCls}>{p.financia}</td>
                      <td className={tdCls}>{p.canal}</td>
                      <td className={tdCls}>{p.objecion}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
        <div className="mt-4">
          <Card>
            <MiniHead kicker="Método de validación" title="20 preguntas en 6 bloques" desc="Método en 6 pasos. Las preguntas se agrupan en 6 bloques; el total es de 20 preguntas de validación." />
            <div className="flex flex-wrap gap-2">
              {bloquesValidacion.map((b) => (
                <span key={b} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">{b}</span>
              ))}
            </div>
          </Card>
        </div>
      </section>
      <section>
        <SectionHeader kicker="Ruta del donante" title="Ruta del donante" subtitle="Modelo de trabajo: 5 etapas en ciclo, con un puente (la primera donación). Todavía no hay donantes reales ni montos inventados." />
        <Card>
          <MiniHead kicker="Diagrama del ciclo" title="5 etapas y un puente" desc="La etapa 5 alimenta la etapa 1: el ciclo se repite. Regla de oro: nunca pedir la siguiente etapa sin completar la anterior; no pedir aumento sin informar; no pedir recomendación sin confianza." />
          <div className="flex flex-wrap items-center gap-2">
            <StageBox n="1" name="Atracción" />
            <span className="text-slate-400">→</span>
            <StageBox n="2" name="Convencimiento" />
            <span className="text-slate-400">→</span>
            <span className="rounded-full bg-amber-100 px-3 py-2 text-xs font-bold text-amber-800 dark:bg-amber-900 dark:text-amber-100">PUENTE · Primera donación</span>
            <span className="text-slate-400">→</span>
            <StageBox n="3" name="Retención" />
            <span className="text-slate-400">→</span>
            <StageBox n="4" name="Incremento" />
            <span className="text-slate-400">→</span>
            <StageBox n="5" name="Recomendación" />
          </div>
          <div className="mt-3 rounded-xl bg-teal-50 p-3 text-center text-sm font-medium text-teal-900 dark:bg-teal-950 dark:text-teal-100">↩ La etapa 5 (Recomendación) alimenta la etapa 1 (Atracción): el ciclo se repite.</div>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Retención: informe a los 30 días, informe trimestral y sesión semestral de cuentas. Momentos relativos: 48 h después del primer contacto; 24–48 h después de donar; informe a los 30 días; informe trimestral.</p>
        </Card>
        <div className="mt-4">
          <Card>
            <MiniHead kicker="Tabla por etapa" title="Qué piensa la persona, qué hace FIDMAS y la señal de avance" desc="Modelo de trabajo, sin donantes reales todavía." />
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr>
                    <th className={thCls}>Etapa</th>
                    <th className={thCls}>Qué piensa la persona</th>
                    <th className={thCls}>Qué hace FIDMAS</th>
                    <th className={thCls}>Señal de avance</th>
                  </tr>
                </thead>
                <tbody>
                  {etapasRuta.map((e) => (
                    <tr key={e.n}>
                      <td className={tdCls}>{e.n === 'PUENTE' ? 'PUENTE' : `Etapa ${e.n}`} · {e.nombre}</td>
                      <td className={tdCls}>{e.piensa}</td>
                      <td className={tdCls}>{e.hace}</td>
                      <td className={tdCls}>{e.senal}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
        <div className="mt-4">
          <Card>
            <MiniHead kicker="Ruta por persona" title="Qué atrae, convence y hace recomendar a cada persona" desc="Derivado de las 5 buyer personas." />
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr>
                    <th className={thCls}>Persona</th>
                    <th className={thCls}>Qué la atrae</th>
                    <th className={thCls}>Qué la convence</th>
                    <th className={thCls}>Qué la hace recomendar</th>
                  </tr>
                </thead>
                <tbody>
                  {rutaPorPersona.map((r) => (
                    <tr key={r.persona}>
                      <td className={tdCls}>{r.persona}</td>
                      <td className={tdCls}>{r.atrae}</td>
                      <td className={tdCls}>{r.convence}</td>
                      <td className={tdCls}>{r.recomienda}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
        <div className="mt-4">
          <Card>
            <MiniHead kicker="Administración de la ruta" title="Archivo de administración: 6 pestañas" desc="Estructura del archivo Ruta del Donante - Administración." />
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr>
                    <th className={thCls}>Pestaña</th>
                    <th className={thCls}>Contenido</th>
                  </tr>
                </thead>
                <tbody>
                  {adminTabs.map((t) => (
                    <tr key={t.tab}>
                      <td className={tdCls}>{t.tab}</td>
                      <td className={tdCls}>{t.uso}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </section>
      <section id="procuracion" className="scroll-mt-24">
        <SectionHeader kicker="Plan de procuración de fondos" title="Plan de procuración de fondos" subtitle="Plan plano y terminal 2027–2029. Meta anual: $2,150,920 MXN. Financiamiento confirmado hoy: $0." />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Card><p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Meta anual</p><p className="mt-1 text-xl font-bold text-slate-900 dark:text-white">$2,150,920 MXN</p><p className="text-xs text-slate-600 dark:text-slate-300">Sin contingencia; $2,366,012 con 10% de contingencia.</p></Card>
          <Card><p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Total 3 años</p><p className="mt-1 text-xl font-bold text-slate-900 dark:text-white">$6,452,760 MXN</p><p className="text-xs text-slate-600 dark:text-slate-300">$7,098,036 con 10% de contingencia.</p></Card>
          <Card><p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Financiamiento confirmado hoy</p><p className="mt-1 text-xl font-bold text-slate-900 dark:text-white">$0</p><p className="text-xs text-slate-600 dark:text-slate-300">Brecha: $2,150,920 por año.</p></Card>
          <Card><p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Fin del plan</p><p className="mt-1 text-xl font-bold text-slate-900 dark:text-white">31 Dic 2029</p><p className="text-xs text-slate-600 dark:text-slate-300">El último trimestre de 2029 es de cierre.</p></Card>
        </div>
        <div className="mt-4">
          <Card>
            <MiniHead kicker="Reglas del plan" title="Reglas que no se negocian" desc="Plan plano y terminal, con el alcance acotado." />
            <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700 dark:text-slate-300">
              <li>Presupuesto plano: $2,150,920 MXN cada año, sin contingencia ($2,366,012 con 10% de contingencia).</li>
              <li>Plan terminal: termina el 31 de diciembre de 2029; el último trimestre de 2029 es de cierre (evaluación final, auditoría final, informe final, cierre de convenios, archivo protegido de datos y entrega del directorio).</li>
              <li>Ningún financiador puede concentrar más del 35% del presupuesto anual ($752,822 por año).</li>
              <li>Todo se registra como planificado: nada se anota como confirmado, enviado o recibido hasta que ocurre.</li>
              <li>Alcance acotado: no se prestan servicios clínicos, no se llevan casos en tribunales como abogado, no se garantizan resultados judiciales o clínicos ni inmunidad penal.</li>
            </ul>
            <p className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">Metas anuales (cada año)</p>
            <div className="mt-2"><MetasStrip /></div>
          </Card>
        </div>
        <div className="mt-4">
          <Card>
            <MiniHead kicker="Presupuesto por POA" title="De dónde sale la meta anual" desc="Los 8 POA suman $2,150,920 MXN por año." />
            <PoaBarChart />
          </Card>
        </div>
        <div className="mt-4">
          <Card>
            <MiniHead kicker="Mezcla de fuentes" title="De dónde viene el dinero, por año" desc="La mezcla cambia cada año: lo institucional baja del 60% al 40% y los grandes donantes suben del 20% al 35%." />
            <div className="space-y-4">
              {mix.map((m) => (
                <MixYear key={m.year} year={m.year} segments={m.segments} />
              ))}
            </div>
            <p className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">Totales a 3 años</p>
            <div className="mt-1 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
              {mixTotals.map((t) => (
                <p key={t.label} className="text-slate-700 dark:text-slate-300">{t.label}: <span className="font-semibold text-slate-900 dark:text-white">{t.amount}</span></p>
              ))}
            </div>
          </Card>
        </div>
        <div className="mt-4">
          <Card>
            <MiniHead kicker="Donantes mayores" title="Niveles, cartera y ciclo de cultivo" desc="Donantes mayores de las personas 1, 2 y 3. Ciclo de cultivo: 90 días en la ruta del donante (5 etapas)." />
            <div className="grid gap-2 sm:grid-cols-3">
              {nivelesDonante.map((n) => (
                <div key={n.nivel} className="rounded-xl bg-slate-50 p-3 text-center dark:bg-slate-800">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{n.nivel}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{n.monto}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr>
                    <th className={thCls}>Año</th>
                    <th className={thCls}>Cartera</th>
                    <th className={thCls}>Promedio por donante</th>
                  </tr>
                </thead>
                <tbody>
                  {carteraMayores.map((c) => (
                    <tr key={c.year}>
                      <td className={tdCls}>{c.year}</td>
                      <td className={tdCls}>{c.donantes}</td>
                      <td className={tdCls}>{c.promedio}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Recurrente significa un compromiso anual confirmado por escrito; sin él, la persona cuenta como prospecto, no como ingreso proyectado.</p>
          </Card>
        </div>
        <div className="mt-4">
          <Card>
            <MiniHead kicker="Menú de unidades financiables" title="Cuánto cuesta cada unidad" desc="Costos unitarios reales del plan." />
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {unidades.map((u) => (
                <div key={u.label} className="rounded-xl bg-slate-50 p-3 text-center dark:bg-slate-800">
                  <p className="text-sm text-slate-600 dark:text-slate-300">{u.label}</p>
                  <p className="text-lg font-bold text-slate-900 dark:text-white">{u.cost}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 rounded-xl bg-teal-50 p-3 text-sm font-semibold text-teal-900 dark:bg-teal-900/40 dark:text-teal-100">Un amparo cuesta $25,000 de costo directo; con la revisión jurídica incluida, el costo promedio cargado es $40,000. (PRES-F12 $200,000 / 8; POA-F03 $320,000 / 8)</p><p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Base de pequeños recurrentes, $300 al mes por donante: ~48 donantes = $170,920 por año (2027–2028); ~60 donantes = $215,920 (2029).</p>
          </Card>
        </div>
        <div className="mt-4">
          <Card>
            <MiniHead kicker="Campañas" title="3 campañas por año, de 6 a 8 semanas cada una" desc="La campaña 2 coincide con la ventana OP-F02 (may–jun 2027). La acción de cierre y recomendación de diciembre no tiene meta propia." />
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr>
                    <th className={thCls}>Campaña</th>
                    <th className={thCls}>Meses</th>
                    <th className={thCls}>Enfoque</th>
                    <th className={thCls}>2027</th>
                    <th className={thCls}>2028</th>
                    <th className={thCls}>2029</th>
                  </tr>
                </thead>
                <tbody>
                  {campanas.map((c) => (
                    <tr key={c.n}>
                      <td className={tdCls}>{c.n} · {c.nombre}</td>
                      <td className={tdCls}>{c.meses}</td>
                      <td className={tdCls}>{c.enfoque}</td>
                      <td className={tdCls}>{c.y27}</td>
                      <td className={tdCls}>{c.y28}</td>
                      <td className={tdCls}>{c.y29}</td>
                    </tr>
                  ))}
                  <tr>
                    <td className={tdCls}>Total de campañas</td>
                    <td className={tdCls}>—</td>
                    <td className={tdCls}>—</td>
                    <td className={tdCls}>$260,000</td>
                    <td className={tdCls}>$260,000</td>
                    <td className={tdCls}>$323,000</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        </div>
        <div className="mt-4">
          <Card>
            <CampaignScheme campanas={campanas} unidades={unidades} onNavigate={onNavigate} /> <MiniHead kicker="Pipeline institucional" title="Pipeline activo: $1,581,250 · Ponderado: $341,875" desc="La meta institucional de 2027 ($1,290,000) equivale al 81.6% del pipeline activo." />
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr>
                    <th className={thCls}>Código</th>
                    <th className={thCls}>Financiador</th>
                    <th className={thCls}>Monto</th>
                    <th className={thCls}>Ciclo y condiciones</th>
                  </tr>
                </thead>
                <tbody>
                  {pipeline.map((p) => (
                    <tr key={p.code}>
                      <td className={tdCls}>{p.code}</td>
                      <td className={tdCls}>{p.fondo}</td>
                      <td className={tdCls}>{p.monto}</td>
                      <td className={tdCls}>{p.notas}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Regla de regeneración: un pipeline sano es de al menos 150% de la meta institucional del año siguiente ($1,612,500 a fin de 2027 para 2028; $1,290,000 a fin de 2028 para 2029). En 2029, solo propuestas con desembolso dentro de 2029.</p>
          </Card>
        </div>
        <div className="mt-4">
          <Card>
            <MiniHead kicker="MEAL" title="Seguimiento de la procuración" desc="12 indicadores con línea base $0 / 0% y semáforos (verde 90% o más del plan; amarillo 70–89%; rojo menos de 70% o un financiador por encima del 35%). La sesión trimestral de aprendizaje decide: continuar, corregir o abandonar. Ver el detalle en 3.4 Seguimiento." />
            <div className="grid gap-2 sm:grid-cols-3">
              <div className="rounded-xl bg-slate-50 p-3 text-center dark:bg-slate-800">
                <p className="text-sm font-bold text-slate-900 dark:text-white">2027</p>
                <p className="text-sm text-slate-600 dark:text-slate-300">Construir la base (piloto de 3 meses, primeras donaciones, validar las personas).</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 text-center dark:bg-slate-800">
                <p className="text-sm font-bold text-slate-900 dark:text-white">2028</p>
                <p className="text-sm text-slate-600 dark:text-slate-300">Retener y aumentar.</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 text-center dark:bg-slate-800">
                <p className="text-sm font-bold text-slate-900 dark:text-white">2029</p>
                <p className="text-sm text-slate-600 dark:text-slate-300">Cerrar bien (terminal).</p>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};
