import React, { useState } from 'react';
import { StressConfig, StressRunSummary } from '../../engine/stressEngine';
import { StressScenarioId } from '../../types/fidmas';
import { REPORT_META } from '../../data/fidmasData';

interface Props {
  config: StressConfig;
  summary: StressRunSummary;
  onUpdateConfig: (next: StressConfig) => void;
  onApplyPreset: (scenarioId: StressScenarioId) => void;
  onResetBaseline: () => void;
  onTickSimulation: (tick: number) => void;
}

type Op = 'ninguno' | 'reducir' | 'retrasar' | 'gasto' | 'extra' | 'demanda' | 'fx';
interface Shock { op: Op; linea: string; cantidad: number; unidad: 'pct' | 'mxn'; inicio: number; duracion: number; permanente: boolean; }
const shockVacio = (): Shock => ({ op: 'ninguno', linea: 'opf01', cantidad: 0, unidad: 'pct', inicio: 1, duracion: 12, permanente: true });

const GASTO_ANUAL = 2150920;
const GASTO_MES = GASTO_ANUAL / 12;
const POA = [
  { id: 'fadm', nombre: 'POA-FADM Administración', anual: 870000 },
  { id: 'f04', nombre: 'POA-F04', anual: 459080 },
  { id: 'f03', nombre: 'POA-F03', anual: 320000 },
  { id: 'f01', nombre: 'POA-F01', anual: 288000 },
  { id: 'f06', nombre: 'POA-F06', anual: 120000 },
  { id: 'f07', nombre: 'POA-F07', anual: 36000 },
  { id: 'f05', nombre: 'POA-F05', anual: 30000 },
  { id: 'f02', nombre: 'POA-F02', anual: 27840 },
];
const INGRESOS = [
  { id: 'opf01', nombre: 'OP-F01 Open Society (solicitado/potencial, carta aún no enviada)', monto: 500000 },
  { id: 'opf02', nombre: 'OP-F02 The Conservation, Food & Health Foundation USD 30,000 (solicitado/potencial, ciclo mayo–junio 2027, pago diciembre 2027, sin overhead)', monto: 525000 },
  { id: 'opf03', nombre: 'OP-F03 Fondo Noruego (solicitado/potencial)', monto: 262500 },
  { id: 'opf04', nombre: 'OP-F04 Front Line Defenders (solicitado/potencial)', monto: 153750 },
  { id: 'opf05', nombre: 'OP-F05 FAU-LAC (solicitado/potencial)', monto: 140000 },
  { id: 'inst', nombre: 'Fuente plan 2027 institucional (meta por conseguir)', monto: 1290000 },
  { id: 'grandes', nombre: 'Fuente plan 2027 grandes donantes (meta por conseguir)', monto: 430000 },
  { id: 'camp', nombre: 'Fuente plan 2027 campañas (meta por conseguir)', monto: 260000 },
  { id: 'recurr', nombre: 'Fuente plan 2027 pequeños recurrentes (meta por conseguir)', monto: 170920 },
];
const ACTIVIDADES = [
  { id: 'talleres', nombre: 'Talleres', meta: 4, unidadMeta: 'talleres', poa: 'f05' },
  { id: 'informe', nombre: 'Informe / MEAL', meta: 1, unidadMeta: 'informe', poa: 'f02' },
  { id: 'convenios', nombre: 'Directorio / convenios', meta: 2, unidadMeta: 'convenios', poa: 'f07' },
  { id: 'paquetes', nombre: 'Paquetes', meta: 3, unidadMeta: 'paquetes', poa: 'f06' },
  { id: 'amparos', nombre: 'Amparos', meta: 8, unidadMeta: 'amparos', poa: 'f04' },
  { id: 'actas', nombre: 'Actas', meta: 15, unidadMeta: 'actas', poa: 'f03' },
  { id: 'orientacion', nombre: 'Orientación y referencias', meta: 60, unidadMeta: 'orientaciones', poa: 'f01' },
];
const CAMPANAS = [
  { id: 'voluntad', nombre: '«Mi voluntad, por escrito» feb–mar 2027', monto: 90000, mesOriginal: 3 },
  { id: 'defensa', nombre: '«Defensa que llega a tiempo» may–jun 2027', monto: 90000, mesOriginal: 6 },
  { id: 'nadie', nombre: '«Que nadie se quede fuera» sep–oct 2027', monto: 80000, mesOriginal: 10 },
];
const MESES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
const fmt = (n: number) => (Math.round(n) < 0 ? '-$' : '$') + Math.abs(Math.round(n)).toLocaleString('es-MX');
const fmt2 = (n: number) => '$' + n.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const poaMes = (id: string) => (POA.find((p) => p.id === id)?.anual || 0) / 12;
const poaAnual = (id: string) => POA.find((p) => p.id === id)?.anual || 0;
const clampMes = (n: number) => Math.min(12, Math.max(1, Math.round(n || 1)));

const inputCls = 'mt-1 w-full rounded-xl border border-teal-100 bg-white px-3 py-2 text-sm text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100';
const labelCls = 'block text-xs font-bold uppercase tracking-wider text-[#08416D] dark:text-teal-300';

export const StressLabView: React.FC<Props> = ({ onResetBaseline }) => {
  const [shocks, setShocks] = useState<Shock[]>([shockVacio(), shockVacio()]);
  const [recorte, setRecorte] = useState({ linea: 'fadm', pct: 0, inicio: 1 });
  const [pausa, setPausa] = useState({ actividad: 'talleres', pct: 0, inicio: 1 });
  const [campana, setCampana] = useState({ id: 'ninguna', activacion: 1 });

  const setShock = (i: number, patch: Partial<Shock>) => setShocks((prev) => prev.map((s, j) => {
    if (j !== i) return s;
    const next = { ...s, ...patch };
    if (patch.op) {
      if (patch.op === 'reducir' || patch.op === 'retrasar') next.linea = 'opf01';
      if (patch.op === 'fx') { next.linea = 'opf02'; next.cantidad = 17.5; }
      if (patch.op === 'gasto' || patch.op === 'extra') next.linea = 'fadm';
      if (patch.op === 'demanda') next.linea = 'orientacion';
      if (patch.op !== 'fx' && s.op === 'fx') next.cantidad = 0;
    }
    next.inicio = clampMes(next.inicio);
    next.duracion = Math.min(12, Math.max(1, Math.round(next.duracion || 1)));
    return next;
  }));

  const reset = () => {
    setShocks([shockVacio(), shockVacio()]);
    setRecorte({ linea: 'fadm', pct: 0, inicio: 1 });
    setPausa({ actividad: 'talleres', pct: 0, inicio: 1 });
    setCampana({ id: 'ninguna', activacion: 1 });
    onResetBaseline();
  };

  const ingresoAntes = Array(13).fill(0);
  const ingresoDespues = Array(13).fill(0);
  const gastoAntes = Array(13).fill(GASTO_MES);
  const gastoDespues = Array(13).fill(GASTO_MES);
  const notas: string[] = [];

  const lineasIngreso = Array.from(new Set(shocks.filter((s) => s.op === 'reducir' || s.op === 'retrasar' || s.op === 'fx').map((s) => s.linea)));
  lineasIngreso.forEach((id) => {
    const linea = INGRESOS.find((x) => x.id === id);
    if (!linea) return;
    const relacionados = shocks.filter((s) => s.linea === id && (s.op === 'reducir' || s.op === 'retrasar' || s.op === 'fx'));
    const mesAntes = Math.min(...relacionados.map((s) => s.inicio));
    ingresoAntes[mesAntes] += linea.monto;
    let monto = linea.monto;
    let mesDespues = mesAntes;
    relacionados.forEach((s) => {
      if (s.op === 'reducir') monto = s.unidad === 'pct' ? monto * (1 - Math.min(100, Math.max(0, s.cantidad)) / 100) : Math.max(0, monto - Math.max(0, s.cantidad));
      if (s.op === 'retrasar') mesDespues += Math.max(0, Math.round(s.cantidad));
      if (s.op === 'fx') monto = 30000 * Math.max(0, s.cantidad);
    });
    if (mesDespues <= 12) ingresoDespues[mesDespues] += monto;
    else notas.push(linea.nombre.split(' (')[0] + ': el desembolso retrasado cae fuera del horizonte de 12 meses y no entra como caja en 2027.');
  });

  shocks.forEach((s) => {
    const fin = s.permanente ? 12 : Math.min(12, s.inicio + s.duracion - 1);
    if (s.op === 'gasto') {
      const extraMes = s.unidad === 'pct' ? poaMes(s.linea) * Math.max(0, s.cantidad) / 100 : Math.max(0, s.cantidad);
      for (let m = s.inicio; m <= fin; m++) gastoDespues[m] += extraMes;
    }
    if (s.op === 'extra') gastoDespues[s.inicio] += Math.max(0, s.cantidad);
    if (s.op === 'demanda') {
      const act = ACTIVIDADES.find((a) => a.id === s.linea);
      if (act) for (let m = s.inicio; m <= fin; m++) gastoDespues[m] += poaMes(act.poa) * Math.max(0, s.cantidad) / 100;
    }
  });

  const liberadoRecorteMes = poaMes(recorte.linea) * Math.min(100, Math.max(0, recorte.pct)) / 100;
  if (recorte.pct > 0) for (let m = clampMes(recorte.inicio); m <= 12; m++) gastoDespues[m] -= liberadoRecorteMes;
  const actPausa = ACTIVIDADES.find((a) => a.id === pausa.actividad) || ACTIVIDADES[0];
  const liberadoPausaMes = poaMes(actPausa.poa) * Math.min(100, Math.max(0, pausa.pct)) / 100;
  if (pausa.pct > 0) for (let m = clampMes(pausa.inicio); m <= 12; m++) gastoDespues[m] -= liberadoPausaMes;
  const metaPausaPerdida = actPausa.meta * Math.min(100, Math.max(0, pausa.pct)) / 100 * (13 - clampMes(pausa.inicio)) / 12;

  const camp = CAMPANAS.find((c) => c.id === campana.id);
  const mesCampanaDespues = clampMes(campana.activacion) + 2;
  if (camp) {
    ingresoAntes[camp.mesOriginal] += camp.monto;
    if (mesCampanaDespues <= 12) ingresoDespues[mesCampanaDespues] += camp.monto;
    else notas.push('La campaña acelerada entraría fuera del horizonte de 12 meses y no suma caja en 2027.');
  }

  const filas = MESES.map((nombre, i) => {
    const m = i + 1;
    return { mes: m, nombre, flujoAntes: ingresoAntes[m] - gastoAntes[m], flujoDespues: ingresoDespues[m] - gastoDespues[m] };
  });
  let acumAntes = 0; let acumDespues = 0;
  const filasSaldo = filas.map((f) => { acumAntes += f.flujoAntes; acumDespues += f.flujoDespues; return { ...f, saldoAntes: acumAntes, saldoDespues: acumDespues }; });
  const mesCritico = (clave: 'saldoAntes' | 'saldoDespues') => { const f = filasSaldo.find((x) => x[clave] < 0); return f ? f.mes : null; };
  const criticoAntes = mesCritico('saldoAntes');
  const criticoDespues = mesCritico('saldoDespues');
  const brecha = (clave: 'saldoAntes' | 'saldoDespues') => Math.max(0, -Math.min(...filasSaldo.map((f) => f[clave])));
  const brechaAntes = brecha('saldoAntes');
  const brechaDespues = brecha('saldoDespues');
  const brechaNueva = brechaDespues - brechaAntes;
  const semaforo = brechaDespues === 0 ? { texto: 'VERDE', cls: 'bg-emerald-600' } : (criticoDespues === 1 || brechaNueva > GASTO_ANUAL * 0.25) ? { texto: 'ROJO', cls: 'bg-red-600' } : { texto: 'AMARILLO', cls: 'bg-amber-500' };

  let faltante = brechaDespues;
  const ordenRecorte = [...ACTIVIDADES.map((a) => ({ nombre: a.nombre, meta: a.meta, unidadMeta: a.unidadMeta, costoAnual: poaAnual(a.poa) })), { nombre: 'Administración (POA-FADM, al final)', meta: 0, unidadMeta: '', costoAnual: poaAnual('fadm') }].map((a) => {
    const recorteNecesario = Math.min(a.costoAnual, Math.max(0, faltante));
    faltante -= recorteNecesario;
    const metaPerdida = a.costoAnual > 0 ? a.meta * recorteNecesario / a.costoAnual : 0;
    return { ...a, recorteNecesario, metaPerdida };
  });

  const resumenChoque = (s: Shock, i: number) => {
    if (s.op === 'ninguno') return 'Choque ' + (i + 1) + ': inactivo (cero).';
    const nombreLinea = (INGRESOS.find((x) => x.id === s.linea)?.nombre || POA.find((x) => x.id === s.linea)?.nombre || ACTIVIDADES.find((x) => x.id === s.linea)?.nombre || s.linea).split(' (')[0];
    const dur = (s.op === 'gasto' || s.op === 'demanda') ? (s.permanente ? ', permanente en el horizonte' : ', duración ' + s.duracion + ' meses') : '';
    if (s.op === 'fx') return 'Choque ' + (i + 1) + ': tipo de cambio OP-F02, antes USD 30,000 a 17.50 = ' + fmt(525000) + ', después a ' + s.cantidad + ' = ' + fmt(30000 * s.cantidad) + ', mes ' + s.inicio + '.';
    if (s.op === 'retrasar') return 'Choque ' + (i + 1) + ': retrasar ' + nombreLinea + ' ' + s.cantidad + ' meses desde el mes ' + s.inicio + '.';
    const cant = s.op === 'extra' ? fmt(s.cantidad) : s.op === 'demanda' ? s.cantidad + '%' : s.unidad === 'pct' ? s.cantidad + '%' : fmt(s.cantidad);
    return 'Choque ' + (i + 1) + ': ' + s.op + ' ' + nombreLinea + ' en ' + cant + ' desde el mes ' + s.inicio + dur + '.';
  };

  const opcionesLinea = (s: Shock) => {
    if (s.op === 'reducir' || s.op === 'retrasar') return INGRESOS.map((x) => <option key={x.id} value={x.id}>{x.nombre} — {fmt(x.monto)}</option>);
    if (s.op === 'fx') return <option value="opf02">OP-F02 The Conservation, Food & Health Foundation — USD 30,000</option>;
    if (s.op === 'demanda') return ACTIVIDADES.map((a) => <option key={a.id} value={a.id}>{a.nombre} — meta Año 1: {a.meta} {a.unidadMeta}</option>);
    return POA.map((p) => <option key={p.id} value={p.id}>{p.nombre} — {fmt(p.anual)}/año</option>);
  };

  return (
    <div className="space-y-4">
      <section className="rounded-2xl bg-gradient-to-br from-[#0D8A82] to-[#08416D] p-5 text-white shadow-sm">
        <p className="text-xs font-bold uppercase tracking-wider text-teal-100">Laboratorio de Estrés · Consola configurable</p>
        <h2 className="mt-1 text-2xl font-bold">Prueba de estrés configurable — Año 1, 2027</h2>
        <p className="mt-2 text-sm leading-relaxed">Horizonte: 12 meses del Año 1, 2027. Escenario del plan: gasto anual {fmt(GASTO_ANUAL)} con supuesto declarado «gasto uniforme mensual» = {fmt2(GASTO_MES)}/mes. Con financiamiento confirmado de $0, el mes crítico base puede ser el mes 1; no se maquilla.</p>
      </section>

      <section className="rounded-2xl border border-teal-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Base declarada (datos reales)</h3>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <article className="rounded-2xl bg-[#E6F4F1] p-4 dark:bg-slate-800">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0D8A82] dark:text-teal-300">Gasto del plan por líneas POA</h4>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-slate-700 dark:text-slate-200">
              {POA.map((p) => <li key={p.id}>{p.nombre}: {fmt(p.anual)}/año ({fmt2(p.anual / 12)}/mes)</li>)}
            </ul>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">Metas Año 1: 60 orientaciones, 15 actas, 8 amparos, 3 paquetes, 2 convenios, 4 talleres, 1 informe.</p>
          </article>
          <article className="rounded-2xl bg-[#E4F2F8] p-4 dark:bg-slate-800">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#08416D] dark:text-teal-300">Financiamiento y estados del dinero</h4>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-slate-700 dark:text-slate-200">
              <li>Financiamiento confirmado hoy: {fmt(REPORT_META.confirmedTodayMxn)}; recibido: $0; ejercido: $0.</li>
              <li>Solicitado/potencial no es caja. Pipeline activo {fmt(REPORT_META.pipelineActiveMxn)}, ponderado {fmt(REPORT_META.pipelineWeightedMxn)}, tope {REPORT_META.donorCapRulePct}% por financiador, tipo de cambio de planeación {REPORT_META.fxAssumption.toFixed(2)} MXN/USD.</li>
              <li>Solicitado, aprobado, confirmado, recibido y ejercido son estados distintos; restringido y no restringido también.</li>
              <li>Un choque sobre dinero solicitado o confirmado no recibido no se trata como caja que ya estaba.</li>
              <li>Modelo de ingreso: cada financiador/fuente seleccionada se modela como desembolso potencial único en el mes que elija la persona usuaria; antes del choque entra completo en ese mes y después entra reducido o retrasado. No se inventan fechas de desembolso: el mes lo pone el control.</li>
              <li>Aumentar demanda en % aumenta proporcionalmente el costo mensual de la actividad elegida durante la duración (supuesto declarado; cada actividad se costea con su línea POA asociada).</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="rounded-2xl border border-teal-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Choques (parten en cero, combinables)</h3>
          <div className="flex gap-2">
            {shocks.length < 3 && <button type="button" onClick={() => setShocks((p) => [...p, shockVacio()])} className="rounded-full bg-[#0D8A82] px-4 py-2 text-sm font-bold text-white">Agregar tercer choque</button>}
            <button type="button" onClick={reset} className="rounded-full bg-[#08416D] px-4 py-2 text-sm font-bold text-white">Reset: choques y palancas a cero</button>
          </div>
        </div>
        <div className="mt-4 grid gap-3 lg:grid-cols-2">
          {shocks.map((s, i) => (
            <article key={i} className="rounded-2xl bg-gradient-to-br from-[#E6F4F1] to-[#E4F2F8] p-4 dark:from-slate-800 dark:to-slate-800">
              <h4 className="font-bold text-slate-900 dark:text-white">Choque {i + 1}</h4>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <label className={labelCls}>Operación
                  <select aria-label={'Operación choque ' + (i + 1)} className={inputCls} value={s.op} onChange={(e) => setShock(i, { op: e.target.value as Op })}>
                    <option value="ninguno">Sin choque (inactivo)</option>
                    <option value="reducir">Reducir / eliminar ingreso o financiador</option>
                    <option value="retrasar">Retrasar ingreso N meses</option>
                    <option value="gasto">Aumentar rubro de gasto</option>
                    <option value="extra">Gasto extraordinario único en un mes</option>
                    <option value="demanda">Aumentar demanda de beneficiarios/casos</option>
                    <option value="fx">Mover tipo de cambio para OP-F02 en USD</option>
                  </select>
                </label>
                <label className={labelCls}>Línea a la que pega
                  <select aria-label={'Línea choque ' + (i + 1)} className={inputCls} value={s.linea} onChange={(e) => setShock(i, { linea: e.target.value })}>{opcionesLinea(s)}</select>
                </label>
                <label className={labelCls}>{s.op === 'retrasar' ? 'Cuánto: meses de retraso' : s.op === 'fx' ? 'Cuánto: nueva tasa MXN/USD' : s.op === 'extra' ? 'Cuánto: monto único en pesos' : 'Cuánto'}
                  <input aria-label={'Cantidad choque ' + (i + 1)} className={inputCls} type="number" min="0" step={s.op === 'fx' ? '0.01' : '1'} value={s.cantidad} onChange={(e) => setShock(i, { cantidad: parseFloat(e.target.value) || 0 })} />
                </label>
                {(s.op === 'reducir' || s.op === 'gasto') && (
                  <label className={labelCls}>Unidad
                    <select aria-label={'Unidad choque ' + (i + 1)} className={inputCls} value={s.unidad} onChange={(e) => setShock(i, { unidad: e.target.value as 'pct' | 'mxn' })}>
                      <option value="pct">% </option>
                      <option value="mxn">{s.op === 'gasto' ? 'Pesos por mes' : 'Pesos'}</option>
                    </select>
                  </label>
                )}
                <label className={labelCls}>Mes de inicio (1–12)
                  <input aria-label={'Mes de inicio choque ' + (i + 1)} className={inputCls} type="number" min="1" max="12" value={s.inicio} onChange={(e) => setShock(i, { inicio: parseInt(e.target.value) || 1 })} />
                </label>
                {(s.op === 'gasto' || s.op === 'demanda') ? (
                  <div>
                    <label className={labelCls}>Duración en meses
                      <input aria-label={'Duración choque ' + (i + 1)} className={inputCls} type="number" min="1" max="12" value={s.duracion} disabled={s.permanente} onChange={(e) => setShock(i, { duracion: parseInt(e.target.value) || 1 })} />
                    </label>
                    <label className="mt-2 flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
                      <input type="checkbox" checked={s.permanente} onChange={(e) => setShock(i, { permanente: e.target.checked })} /> Permanente en el horizonte
                    </label>
                  </div>
                ) : <p className="text-sm text-slate-600 dark:text-slate-300">Duración: no aplica, es un desembolso o gasto único en el mes elegido.</p>}
              </div>
              {s.op === 'fx' && <p className="mt-3 text-sm font-bold text-[#08416D] dark:text-teal-200">OP-F02 USD 30,000: antes a 17.50 = {fmt(525000)}; después a {s.cantidad} = {fmt(30000 * s.cantidad)}.</p>}
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-teal-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Palancas de respuesta (en vivo, sin inventar dinero)</h3>
        <div className="mt-4 grid gap-3 lg:grid-cols-3">
          <article className="rounded-2xl bg-[#E4F2F8] p-4 dark:bg-slate-800">
            <h4 className="font-bold text-slate-900 dark:text-white">Recortar un rubro POA</h4>
            <label className={labelCls + ' mt-3'}>Rubro
              <select aria-label="Rubro POA a recortar" className={inputCls} value={recorte.linea} onChange={(e) => setRecorte({ ...recorte, linea: e.target.value })}>{POA.map((p) => <option key={p.id} value={p.id}>{p.nombre} — {fmt(p.anual)}/año</option>)}</select>
            </label>
            <label className={labelCls + ' mt-3'}>Recorte %
              <input aria-label="Porcentaje de recorte POA" className={inputCls} type="number" min="0" max="100" value={recorte.pct} onChange={(e) => setRecorte({ ...recorte, pct: parseFloat(e.target.value) || 0 })} />
            </label>
            <label className={labelCls + ' mt-3'}>Desde el mes
              <input aria-label="Mes de inicio del recorte" className={inputCls} type="number" min="1" max="12" value={recorte.inicio} onChange={(e) => setRecorte({ ...recorte, inicio: clampMes(parseInt(e.target.value) || 1) })} />
            </label>
            <p className="mt-3 text-sm text-slate-700 dark:text-slate-200">Dinero liberado: {fmt(liberadoRecorteMes)}/mes desde el mes {clampMes(recorte.inicio)}.</p>
          </article>
          <article className="rounded-2xl bg-[#E6F4F1] p-4 dark:bg-slate-800">
            <h4 className="font-bold text-slate-900 dark:text-white">Pausar / reducir una actividad</h4>
            <label className={labelCls + ' mt-3'}>Actividad
              <select aria-label="Actividad a pausar" className={inputCls} value={pausa.actividad} onChange={(e) => setPausa({ ...pausa, actividad: e.target.value })}>{ACTIVIDADES.map((a) => <option key={a.id} value={a.id}>{a.nombre} — meta {a.meta} {a.unidadMeta}</option>)}</select>
            </label>
            <label className={labelCls + ' mt-3'}>Reducción %
              <input aria-label="Porcentaje de pausa de actividad" className={inputCls} type="number" min="0" max="100" value={pausa.pct} onChange={(e) => setPausa({ ...pausa, pct: parseFloat(e.target.value) || 0 })} />
            </label>
            <label className={labelCls + ' mt-3'}>Desde el mes
              <input aria-label="Mes de inicio de la pausa" className={inputCls} type="number" min="1" max="12" value={pausa.inicio} onChange={(e) => setPausa({ ...pausa, inicio: clampMes(parseInt(e.target.value) || 1) })} />
            </label>
            <p className="mt-3 text-sm text-slate-700 dark:text-slate-200">Dinero liberado: {fmt(liberadoPausaMes)}/mes desde el mes {clampMes(pausa.inicio)}. Meta que se pierde: {metaPausaPerdida.toFixed(1)} {actPausa.unidadMeta}.</p>
          </article>
          <article className="rounded-2xl bg-gradient-to-br from-[#0D8A82] to-[#08416D] p-4 text-white">
            <h4 className="font-bold">Acelerar una campaña ya prevista</h4>
            <label className="mt-3 block text-xs font-bold uppercase tracking-wider text-teal-100">Campaña del plan 2027
              <select aria-label="Campaña a acelerar" className={inputCls} value={campana.id} onChange={(e) => setCampana({ ...campana, id: e.target.value })}>
                <option value="ninguna">Ninguna</option>
                {CAMPANAS.map((c) => <option key={c.id} value={c.id}>{c.nombre} — {fmt(c.monto)}</option>)}
              </select>
            </label>
            <label className="mt-3 block text-xs font-bold uppercase tracking-wider text-teal-100">Mes de activación
              <input aria-label="Mes de activación de la campaña" className={inputCls} type="number" min="1" max="12" value={campana.activacion} onChange={(e) => setCampana({ ...campana, activacion: clampMes(parseInt(e.target.value) || 1) })} />
            </label>
            <p className="mt-3 text-sm leading-relaxed">Tiempo de procuración: entra 2 meses después de activarla{camp ? ' (mes ' + mesCampanaDespues + '; en el antes entraba en su ventana original, mes ' + camp.mesOriginal + ')' : ''}. Costo declarado: consume la meta de esa campaña y no crea ingreso nuevo por encima del plan; solo adelanta una meta ya prevista.</p>
            <p className="mt-3 rounded-xl bg-white/15 p-3 text-sm font-bold">Reserva: no disponible, no consta una reserva real en los datos. No se usa en los cálculos.</p>
          </article>
        </div>
      </section>

      <section className="rounded-2xl border border-teal-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Resultado antes / después</h3>
          <span className={'rounded-full px-4 py-2 text-sm font-bold text-white ' + semaforo.cls}>Semáforo: {semaforo.texto}</span>
        </div>
        <div className="mt-3 rounded-2xl bg-[#E6F4F1] p-4 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200">
          <p className="font-bold">Parámetros de esta corrida (siempre visibles junto al resultado):</p>
          <ul className="mt-1 list-disc space-y-1 pl-4">
            {shocks.map((s, i) => <li key={i}>{resumenChoque(s, i)}</li>)}
            <li>Palancas: recorte POA {recorte.pct}% desde el mes {clampMes(recorte.inicio)} ({fmt(liberadoRecorteMes)}/mes); pausa de {actPausa.nombre} {pausa.pct}% desde el mes {clampMes(pausa.inicio)} ({fmt(liberadoPausaMes)}/mes, meta perdida {metaPausaPerdida.toFixed(1)} {actPausa.unidadMeta}); campaña {camp ? camp.nombre + ' activada en el mes ' + clampMes(campana.activacion) + ', entra en el mes ' + mesCampanaDespues : 'ninguna'}.</li>
            {notas.map((n, i) => <li key={'n' + i}>{n}</li>)}
          </ul>
          <p className="mt-2">Definición de brecha usada en toda la consola: déficit acumulado máximo del horizonte, es decir, el saldo acumulado más negativo en valor absoluto. Mes crítico: primer mes con saldo acumulado negativo. Semáforo: verde solo si el saldo nunca es negativo; amarillo si hay brecha pero el mes crítico no es inmediato; rojo si el mes crítico es el mes 1 o la brecha nueva supera 25% del gasto anual.</p>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <article className="rounded-2xl bg-[#E4F2F8] p-4 dark:bg-slate-800"><h4 className="text-xs font-bold uppercase tracking-wider text-[#08416D] dark:text-teal-300">Mes crítico antes</h4><p className="mt-1 text-xl font-bold text-slate-900 dark:text-white">{criticoAntes ? 'Mes ' + criticoAntes : 'Sin mes crítico en el horizonte'}</p></article>
          <article className="rounded-2xl bg-[#E6F4F1] p-4 dark:bg-slate-800"><h4 className="text-xs font-bold uppercase tracking-wider text-[#0D8A82] dark:text-teal-300">Mes crítico después</h4><p className="mt-1 text-xl font-bold text-slate-900 dark:text-white">{criticoDespues ? 'Mes ' + criticoDespues : 'Sin mes crítico en el horizonte'}</p></article>
          <article className="rounded-2xl bg-gradient-to-br from-[#0D8A82] to-[#08416D] p-4 text-white"><h4 className="text-xs font-bold uppercase tracking-wider text-teal-100">Brecha nueva generada por los choques</h4><p className="mt-1 text-xl font-bold">{fmt(brechaNueva)}</p><p className="text-sm">Brecha antes {fmt(brechaAntes)} · Brecha después {fmt(brechaDespues)}</p></article>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead><tr className="border-b border-teal-100 text-[#08416D] dark:border-slate-700 dark:text-teal-300"><th className="py-2 pr-3">Mes</th><th className="py-2 pr-3">Flujo neto antes</th><th className="py-2 pr-3">Saldo acumulado antes</th><th className="py-2 pr-3">Flujo neto después</th><th className="py-2">Saldo acumulado después</th></tr></thead>
            <tbody>
              {filasSaldo.map((f) => (
                <tr key={f.mes} className="border-b border-slate-100 text-slate-700 dark:border-slate-800 dark:text-slate-200">
                  <td className="py-2 pr-3 font-bold">{f.mes} · {f.nombre} 2027</td>
                  <td className="py-2 pr-3">{fmt(f.flujoAntes)}</td>
                  <td className={'py-2 pr-3 font-bold ' + (f.saldoAntes < 0 ? 'text-red-600' : 'text-emerald-700')}>{fmt(f.saldoAntes)}</td>
                  <td className="py-2 pr-3">{fmt(f.flujoDespues)}</td>
                  <td className={'py-2 font-bold ' + (f.saldoDespues < 0 ? 'text-red-600' : 'text-emerald-700')}>{fmt(f.saldoDespues)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 rounded-2xl bg-[#E4F2F8] p-4 dark:bg-slate-800">
          <h4 className="font-bold text-slate-900 dark:text-white">Actividades/metas sin financiamiento o reducidas, en orden de recorte</h4>
          <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">Criterio declarado: proteger primero orientación y referencias. Orden de recorte de menor a mayor protección: talleres, informe/MEAL, directorio/convenios, paquetes, amparos, actas, orientación y administración al final solo si el faltante lo exige. El faltante a cubrir es la brecha después ({fmt(brechaDespues)}); la meta perdida se calcula proporcionalmente al recorte sobre el costo anual de su línea.</p>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-slate-700 dark:text-slate-200">
            {ordenRecorte.map((a) => <li key={a.nombre}>{a.nombre}: {a.recorteNecesario > 0 ? 'sin financiamiento/reducida en ' + fmt(a.recorteNecesario) + (a.meta > 0 ? ', meta que se pierde: ' + a.metaPerdida.toFixed(1) + ' de ' + a.meta + ' ' + a.unidadMeta : '') : 'protegida en esta corrida'}.</li>)}
          </ul>
        </div>
      </section>
    </div>
  );
};
