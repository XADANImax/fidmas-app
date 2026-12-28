import { useState, type ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowDown, ArrowRight, Award, BookOpen, Building2, Calendar, CheckCircle2,
  Clock, Eye, FileText, Gift, Globe, GraduationCap, HandCoins, Heart, Landmark,
  Megaphone, MessageCircle, Phone, Repeat, Scale, ShieldCheck, Smartphone,
  Sparkles, Target, TrendingUp, Users,
} from 'lucide-react';
import { SectionHeader } from '../common/ReportPrimitives';

const fmt = (n: number) => `$${n.toLocaleString('es-MX')}`;

type Persona = { icon: LucideIcon; nombre: string; perfil: string; motivacion: string; financia: string; canal: string; objecion: string };

const PERSONAS: Persona[] = [
  { icon: Heart, nombre: 'Familiar con experiencia directa', perfil: 'Persona 1', motivacion: 'Empatía y equidad: que nadie pase solo por lo que su familia ya vivió.', financia: 'Paquetes de subsidio, actas y orientación.', canal: 'Referencia y contacto directo.', objecion: 'Desconfianza y el dolor del tema: hablarlo cuesta y donar exige confianza.' },
  { icon: Scale, nombre: 'Profesional defensora, 30–50 años', perfil: 'Persona 2 · Abogada, médico, bioeticista o académica', motivacion: 'Convicción en derechos humanos y en el acceso efectivo a la salud.', financia: 'Amparos, directorio verificado e informes de barreras.', canal: 'Redes profesionales y academia.', objecion: 'Falta de evidencia jurídica: necesita ver casos, criterios y resultados verificables.' },
  { icon: Landmark, nombre: 'Filántropa estratégica', perfil: 'Persona 3 · Alto patrimonio o fundación familiar', motivacion: 'Impacto sistémico y legado: que la institución exista y funcione bien.', financia: 'Estructura, reserva de 3 meses, gobernanza y auditoría.', canal: 'Relación directa e informes.', objecion: 'Forma jurídica sin verificar y ausencia de historial comprobable.' },
  { icon: Smartphone, nombre: 'Joven digital, 25–40 años', perfil: 'Persona 4', motivacion: 'Equidad y derechos: una causa clara que puede compartir y sostener.', financia: 'Orientación y materiales claros, con $300 MXN al mes.', canal: 'Redes sociales.', objecion: 'No entender el tema o sentir que su donativo es demasiado pequeño.' },
  { icon: Building2, nombre: 'Financiador institucional', perfil: 'Persona 5', motivacion: 'Cumplimiento y resultados medibles, alineados con su mandato.', financia: 'Actividades del POA y de MEAL.', canal: 'Convocatorias OP-F01 a OP-F11.', objecion: 'Elegibilidad: debe cumplir los requisitos de la convocatoria.' },
];

const PASOS = [
  { n: '1', titulo: 'Identificación', detalle: 'Listas, referencias y eventos.' },
  { n: '2', titulo: 'Calificación', detalle: 'Capacidad, afinidad y vínculo con la causa.' },
  { n: '3', titulo: 'Primer contacto', detalle: 'Dentro de las 48 horas.' },
  { n: '4', titulo: 'Cultivación de 90 días', detalle: 'Tres contactos: historia, evidencia y visita o informe.' },
  { n: '5', titulo: 'Solicitud', detalle: 'Un monto concreto del menú.' },
  { n: '6', titulo: 'Primera donación (PUENTE)', detalle: 'El puente hacia la retención.' },
  { n: '7', titulo: 'Agradecimiento en 24–48 h', detalle: 'Personal y oportuno, siempre.' },
  { n: '8', titulo: 'Informe a los 30 días', detalle: 'Qué se hizo con la primera donación.' },
];

const RUTA = ['Atracción', 'Convencimiento', 'Puente: primera donación', 'Retención', 'Incremento', 'Recomendación'];

const RETENCION = [
  { icon: Heart, titulo: 'Agradecimiento en 24–48 h', detalle: 'Agradecer siempre dentro de las 24–48 horas posteriores a la donación.' },
  { icon: FileText, titulo: 'Informe de impacto a los 30 días', detalle: 'Qué se logró con la donación y qué sigue.' },
  { icon: Calendar, titulo: 'Informe trimestral', detalle: 'Avances, uso de recursos y próximos pasos, cada trimestre.' },
  { icon: Phone, titulo: 'Contacto personal', detalle: 'Una llamada o mensaje personal, no solo correos masivos.' },
  { icon: Users, titulo: 'Invitación a talleres', detalle: 'Invitar a talleres y encuentros de la comunidad FIDMAS.' },
  { icon: Award, titulo: 'Reconocimiento público', detalle: 'Solo con consentimiento expreso de la persona donante.' },
];

const MONTOS = [
  { monto: 1856, unidad: '1 acta', impacto: 'Financia un acta: la voluntad queda por escrito, con orientación y acompañamiento.' },
  { monto: 4800, unidad: '1 orientación', impacto: 'Financia una orientación completa para una persona y su familia.' },
  { monto: 5000, unidad: '1 caso paliativo', impacto: 'Financia la atención de un caso paliativo.' },
  { monto: 9000, unidad: '1 taller', impacto: 'Financia un taller de orientación y formación.' },
  { monto: 25000, unidad: '1 amparo', impacto: 'Financia un amparo: defensa jurídica cuando el acceso se niega.' },
  { monto: 60000, unidad: '1 paquete Colombia', impacto: 'Financia un paquete de subsidio para Colombia.' },
  { monto: 289080, unidad: '1 paquete Suiza', impacto: 'Financia un paquete de subsidio para Suiza.' },
];

type Campana = { id: string; nombre: string; periodo: string; tema: string; meta: number; audiencia: string; cta: string; hero: string; sub: string; faqP: string; faqR: string };

const CAMPANAS: Campana[] = [
  { id: 'c1', nombre: 'Mi voluntad, por escrito', periodo: 'Febrero – marzo', tema: 'Actas y orientación', meta: 90000, audiencia: 'Personas 1 y 4', cta: 'Financia un acta por $1,856', hero: 'Mi voluntad, por escrito.', sub: 'Que tu decisión quede clara, acompañada y respetada.', faqP: '¿La orientación es vinculante?', faqR: 'No. Es orientación no vinculante, con referencias verificables y documentación de barreras.' },
  { id: 'c2', nombre: 'Defensa que llega a tiempo', periodo: 'Mayo – junio', tema: 'Amparos', meta: 90000, audiencia: 'Persona 2', cta: 'Financia un amparo por $25,000', hero: 'Defensa que llega a tiempo.', sub: 'Cuando el acceso se niega, la defensa no puede esperar.', faqP: '¿En qué se usa un amparo?', faqR: 'En la defensa jurídica del acceso, con evidencia y seguimiento documentado. Coincide con la ventana OP-F02.' },
  { id: 'c3', nombre: 'Que nadie se quede fuera', periodo: 'Septiembre – octubre', tema: 'Paquetes de subsidio para deciles I–IV', meta: 80000, audiencia: 'Personas 1 y 3', cta: 'Financia un paquete para Colombia por $60,000', hero: 'Que nadie se quede fuera.', sub: 'El costo no debería decidir quién recibe acompañamiento.', faqP: '¿A quién benefician los paquetes de subsidio?', faqR: 'A personas de los deciles I–IV que necesitan apoyo para acceder a los servicios.' },
];

function Campo({ etiqueta, children }: { etiqueta: string; children: ReactNode }) {
  return (
    <span className="block">
      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{etiqueta}</span>
      <span className="mt-0.5 block text-sm text-slate-800 dark:text-slate-100">{children}</span>
    </span>
  );
}

function Subtitulo({ numero, titulo, descripcion }: { numero: string; titulo: string; descripcion: string }) {
  return (
    <div className="mb-4">
      <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-sky-600 to-teal-600 text-sm font-extrabold text-white">{numero}</span>
        {titulo}
      </h3>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{descripcion}</p>
    </div>
  );
}

function LandingMockup({ campana }: { campana: Campana }) {
  const [sel, setSel] = useState(2);
  const [frecuencia, setFrecuencia] = useState<'Única' | 'Mensual'>('Única');
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [enviado, setEnviado] = useState(false);
  const elegido = MONTOS[sel];
  return (
    <article id={`landing-${campana.id}`} className="overflow-hidden rounded-2xl border border-sky-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <div className="bg-gradient-to-br from-sky-600 to-teal-600 px-5 py-6 text-white">
        <p className="text-xs font-bold uppercase tracking-widest text-sky-100">Campaña · {campana.periodo} · {campana.tema}</p>
        <h4 className="mt-2 text-2xl font-extrabold leading-tight">{campana.hero}</h4>
        <p className="mt-1 text-sm text-sky-50">{campana.sub}</p>
        <p className="mt-3 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-bold">{campana.cta}</p>
      </div>
      <div className="space-y-5 p-5">
        <div>
          <div className="flex items-center justify-between text-sm font-semibold text-slate-700 dark:text-slate-200">
            <span>Meta: {fmt(campana.meta)}</span><span>$0 recaudados · 0%</span>
          </div>
          <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700" role="progressbar" aria-valuenow={0} aria-valuemin={0} aria-valuemax={campana.meta} aria-label={`Progreso de la campaña ${campana.nombre}`}>
            <div className="h-full w-0 rounded-full bg-gradient-to-r from-sky-600 to-teal-500" />
          </div>
          <p className="mt-1 text-xs text-slate-500">Financiamiento confirmado hasta ahora: $0. La barra parte de cero porque aún no hay donativos registrados.</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Elige un monto y ve su impacto</p>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {MONTOS.map((m, i) => (
              <button key={m.monto} type="button" onClick={() => setSel(i)} aria-pressed={sel === i} className={sel === i ? 'rounded-xl border-2 border-teal-600 bg-teal-50 px-2 py-2 text-left shadow-sm dark:bg-teal-950' : 'rounded-xl border border-slate-200 bg-white px-2 py-2 text-left hover:border-sky-400 dark:border-slate-700 dark:bg-slate-800'}>
                <span className="block text-sm font-extrabold text-slate-900 dark:text-white">{fmt(m.monto)}</span>
                <span className="block text-xs text-slate-600 dark:text-slate-300">{m.unidad}</span>
              </button>
            ))}
          </div>
          <p className="mt-2 rounded-xl bg-sky-50 px-3 py-2 text-sm font-semibold text-sky-900 dark:bg-sky-950 dark:text-sky-100"><CheckCircle2 className="mr-1 inline h-4 w-4" />Con {fmt(elegido.monto)} ({elegido.unidad}): {elegido.impacto}</p>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); setEnviado(true); }} className="space-y-3 rounded-xl border border-slate-200 p-4 dark:border-slate-700">
          <p className="text-sm font-bold text-slate-900 dark:text-white">Formulario de donativo</p>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Nombre<input value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Tu nombre" className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-white" /></label>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Correo electrónico<input type="email" value={correo} onChange={(e) => setCorreo(e.target.value)} placeholder="tu@correo.mx" className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-white" /></label>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Monto (MXN)<input type="number" min={1} value={elegido.monto} readOnly className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-white" /></label>
          <div className="flex gap-2" role="group" aria-label="Frecuencia del donativo">
            {(['Única', 'Mensual'] as const).map((f) => (
              <button key={f} type="button" onClick={() => setFrecuencia(f)} aria-pressed={frecuencia === f} className={frecuencia === f ? 'flex-1 rounded-lg bg-gradient-to-r from-sky-600 to-teal-600 px-3 py-2 text-sm font-bold text-white' : 'flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 dark:border-slate-600 dark:text-slate-200'}>{f === 'Mensual' ? 'Mensual' : 'Única vez'}</button>
            ))}
          </div>
          <button type="submit" className="w-full rounded-lg bg-gradient-to-r from-sky-600 to-teal-600 px-4 py-2.5 text-sm font-extrabold text-white">Donar {fmt(elegido.monto)} {frecuencia === 'Mensual' ? 'al mes' : ''}</button>
          {enviado && <p className="rounded-lg bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-900 dark:bg-teal-950 dark:text-teal-100">Tu aportación queda lista en el formulario con el monto y la frecuencia elegidos.</p>}
        </form>
        <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200">
          <p className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white"><ShieldCheck className="h-4 w-4 text-teal-600" />Confianza y alcance acotado</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs sm:text-sm">
            <li>Orientación no vinculante, con referencias verificables.</li>
            <li>Documentación de barreras de acceso.</li>
            <li>Informes trimestrales de avances y uso de recursos.</li>
            <li>Financiamiento confirmado: $0.</li>
          </ul>
        </div>
        <details className="rounded-xl border border-slate-200 p-4 text-sm dark:border-slate-700">
          <summary className="cursor-pointer font-bold text-slate-900 dark:text-white">Preguntas frecuentes · {campana.faqP}</summary>
          <p className="mt-2 text-slate-600 dark:text-slate-300">{campana.faqR}</p>
        </details>
      </div>
    </article>
  );
}

export default function DesarrolloProcuracionView({ onNavigate }: { onNavigate?: (view: string) => void }) {
  return (
    <div className="space-y-10">
      <SectionHeader
        kicker="6 — Gobernanza / Desarrollo institucional"
        title="Desarrollo institucional — Procuración de fondos"
        subtitle="Cómo FIDMAS encuentra, convence, retiene y hace crecer a sus donantes. Todas las cifras son las del plan aprobado; las personas donantes de cada perfil y el financiamiento confirmado es $0."
      />
      <div className="rounded-2xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-900 dark:border-teal-900 dark:bg-teal-950 dark:text-teal-100">
        <p className="font-bold">Cómo leer esta sección</p>
        <p className="mt-1">Los perfiles, las campañas y las páginas de campaña muestran a quién le habla FIDMAS, con qué mensaje y por qué canal. Financiamiento confirmado: <strong>$0</strong>. Ninguna cifra del plan se recalcula ni se inventa aquí.</p>
      </div>

      <section aria-labelledby="personas">
        <Subtitulo numero="1" titulo="Buyer personas claras" descripcion="Cinco perfiles de donante para decidir a quién hablarle, con qué mensaje y por qué canal. Cada uno incluye su objeción principal: ahí está el trabajo de convencimiento." />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PERSONAS.map((p) => (
            <article key={p.nombre} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-sky-600 to-teal-600 text-white"><p.icon className="h-5 w-5" /></span>
                <div><h4 className="font-bold leading-tight text-slate-900 dark:text-white">{p.nombre}</h4><p className="text-xs text-slate-500">{p.perfil}</p></div>
              </div>
              <div className="mt-4 space-y-2.5 text-sm">
                <Campo etiqueta="Motivación">{p.motivacion}</Campo>
                <Campo etiqueta="Qué financia">{p.financia}</Campo>
                <Campo etiqueta="Canal">{p.canal}</Campo>
                <Campo etiqueta="Objeción a resolver">{p.objecion}</Campo>
              </div>
            </article>
          ))}
</div>
      </section>

      <section aria-labelledby="flujo">
        <Subtitulo numero="2" titulo="Flujo del procedimiento de adquisición" descripcion="Ocho pasos en orden. Cada paso se completa antes de pedir el siguiente: nunca se solicita la siguiente etapa sin haber completado la anterior." />
        <ol className="space-y-3">
          {PASOS.map((paso, i) => (
            <li key={paso.n}>
              <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-600 to-teal-600 text-sm font-extrabold text-white">{paso.n}</span>
                <div><p className="font-bold text-slate-900 dark:text-white">{paso.titulo}</p><p className="text-sm text-slate-600 dark:text-slate-300">{paso.detalle}</p></div>
              </div>
              {i < PASOS.length - 1 && <ArrowDown className="mx-auto my-1 h-4 w-4 text-teal-600" aria-hidden />}
            </li>
          ))}
        </ol>
        <div className="mt-4 rounded-2xl bg-gradient-to-r from-sky-600 to-teal-600 p-4 text-sm font-bold text-white"><Sparkles className="mr-1 inline h-4 w-4" />Regla de oro: nunca pedir la siguiente etapa sin haber completado la anterior.</div>
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
          <h4 className="font-bold text-slate-900 dark:text-white">La ruta de la persona donante — 5 etapas, cíclica</h4>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {RUTA.map((etapa, i) => (
              <span key={etapa} className="flex items-center gap-2">
                <span className={etapa.startsWith('Puente') ? 'rounded-full bg-amber-100 px-3 py-1.5 text-xs font-extrabold text-amber-900 dark:bg-amber-900 dark:text-amber-100' : 'rounded-full bg-sky-100 px-3 py-1.5 text-xs font-extrabold text-sky-900 dark:bg-sky-900 dark:text-sky-100'}>{i === 2 ? '' : (i < 2 ? i + 1 : i) + '. '}{etapa}</span>
                {i < RUTA.length - 1 && <ArrowRight className="h-4 w-4 text-teal-600" aria-hidden />}
              </span>
            ))}
          </div>
          <p className="mt-3 flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"><Repeat className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />La etapa 5, Recomendación, alimenta de nuevo la etapa 1, Atracción: una persona donante que recomienda trae a una persona nueva al inicio de la ruta.</p>
        </div>
      </section>

      <section aria-labelledby="retencion">
        <Subtitulo numero="3" titulo="Retención" descripcion="Retener es cumplir lo prometido, a tiempo. Una persona donante que recibe su informe vuelve; una que no recibe nada, no." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {RETENCION.map((r) => (
            <article key={r.titulo} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <r.icon className="h-6 w-6 text-teal-600" />
              <h4 className="mt-2 font-bold text-slate-900 dark:text-white">{r.titulo}</h4>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{r.detalle}</p>
            </article>
          ))}
        </div>
        <p className="mt-4 rounded-2xl border border-teal-200 bg-teal-50 p-4 text-sm font-semibold text-teal-900 dark:border-teal-800 dark:bg-teal-950 dark:text-teal-100">Recurrente significa un compromiso escrito y confirmado, no una esperanza: solo se cuenta como recurrente lo que la persona donante confirmó por escrito.</p>
      </section>

      <section aria-labelledby="incremento">
        <Subtitulo numero="4" titulo="Aumento del donativo (incremento)" descripcion="Subir de nivel siempre con una unidad concreta: la persona donante debe saber exactamente qué financia su aumento." />
        <div className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
          {[
            { nivel: 'Base', titulo: 'Donante $300 al mes', detalle: 'El punto de partida de la base recurrente.' },
            { nivel: 'Nivel 1', titulo: 'Aliado Sostén', detalle: '$30,000–59,999 al año.' },
            { nivel: 'Nivel 2', titulo: 'Aliado Estratégico', detalle: '$60,000–149,999 al año.' },
            { nivel: 'Nivel 3', titulo: 'Aliado Fundador', detalle: '$150,000 o más al año.' },
          ].map((n, i, arr) => (
            <div key={n.titulo} className="flex flex-1 flex-col items-center gap-2">
              <article className="w-full rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900">
                <HandCoins className="mx-auto h-6 w-6 text-teal-600" />
                <p className="mt-1 text-xs font-bold uppercase tracking-wider text-slate-500">{n.nivel}</p>
                <h4 className="font-bold text-slate-900 dark:text-white">{n.titulo}</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300">{n.detalle}</p>
              </article>
              {i < arr.length - 1 && <ArrowDown className="h-5 w-5 text-teal-600 lg:hidden" aria-hidden />}
            </div>
          ))}
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
            <h4 className="flex items-center gap-2 font-bold text-slate-900 dark:text-white"><TrendingUp className="h-5 w-5 text-teal-600" />Cuándo pedir un aumento</h4>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
              <li>6 meses de donativo recurrente.</li>
              <li>Un donativo único repetido.</li>
              <li>Asistencia a un evento.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
            <h4 className="flex items-center gap-2 font-bold text-slate-900 dark:text-white"><Gift className="h-5 w-5 text-teal-600" />Siempre con una unidad concreta</h4>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
              <li>1 amparo: $25,000.</li>
              <li>1 paquete Colombia: $60,000.</li>
              <li>1 acta: $1,856.</li>
            </ul>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Así se pide: «Tu aumento de este año financia 1 amparo completo».</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="adquisicion">
        <Subtitulo numero="5" titulo="Adquisición de nuevos donantes" descripcion="Cada persona se busca donde ya está. El canal depende de la persona, no de la campaña." />
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead><tr className="bg-gradient-to-r from-sky-600 to-teal-600 text-white"><th className="px-4 py-3">Persona</th><th className="px-4 py-3">Canales</th></tr></thead>
            <tbody>
              <tr className="border-t border-slate-200 dark:border-slate-700"><td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">1 · Familiar con experiencia directa</td><td className="px-4 py-3 text-slate-600 dark:text-slate-300">Referencia y contacto directo</td></tr>
              <tr className="border-t border-slate-200 dark:border-slate-700"><td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">2 · Profesional defensora</td><td className="px-4 py-3 text-slate-600 dark:text-slate-300"><GraduationCap className="mr-1 inline h-4 w-4 text-teal-600" />Redes profesionales y academia</td></tr>
              <tr className="border-t border-slate-200 dark:border-slate-700"><td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">3 · Filántropa estratégica</td><td className="px-4 py-3 text-slate-600 dark:text-slate-300">Relación directa e informes</td></tr>
              <tr className="border-t border-slate-200 dark:border-slate-700"><td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">4 · Joven digital</td><td className="px-4 py-3 text-slate-600 dark:text-slate-300"><MessageCircle className="mr-1 inline h-4 w-4 text-teal-600" />Redes sociales</td></tr>
              <tr className="border-t border-slate-200 dark:border-slate-700"><td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">5 · Financiador institucional</td><td className="px-4 py-3 text-slate-600 dark:text-slate-300"><Globe className="mr-1 inline h-4 w-4 text-teal-600" />Convocatorias OP-F01 a OP-F11</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300"><BookOpen className="mr-1 inline h-4 w-4 text-teal-600" />Campañas y aliados amplifican estos canales, pero no los sustituyen: la referencia personal sigue siendo el canal principal.</p>
        <div className="mt-4 rounded-2xl border border-teal-200 bg-teal-50 p-5 dark:border-teal-800 dark:bg-teal-950">
          <h4 className="flex items-center gap-2 font-bold text-teal-900 dark:text-teal-100"><Repeat className="h-5 w-5" />El ciclo de recomendación</h4>
          <p className="mt-2 text-sm text-teal-800 dark:text-teal-200">Una persona donante que recomienda trae a una persona nueva a la Atracción. Por eso la retención y la recomendación son también adquisición: cada donante satisfecho es el inicio de la siguiente ruta.</p>
          <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-teal-900 dark:text-teal-100"><Clock className="h-4 w-4" />Y el primer contacto con esa persona nueva llega dentro de las 48 horas.</p>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl bg-gradient-to-br from-sky-600 to-teal-600 p-5 text-white">
            <p className="text-xs font-bold uppercase tracking-widest text-sky-100">Base pequeña, en crecimiento · 2027–2028</p>
            <p className="mt-2 text-3xl font-extrabold">~48 donantes</p>
            <p className="mt-1 text-sm text-sky-50">a $300 al mes sostienen $170,920 al año.</p>
          </article>
          <article className="rounded-2xl bg-gradient-to-br from-sky-600 to-teal-600 p-5 text-white">
            <p className="text-xs font-bold uppercase tracking-widest text-sky-100">Base pequeña, en crecimiento · 2029</p>
            <p className="mt-2 text-3xl font-extrabold">~60 donantes</p>
            <p className="mt-1 text-sm text-sky-50">a $300 al mes sostienen $215,920 al año.</p>
          </article>
        </div>
        <p className="mt-2 text-xs text-slate-500">Cifras del plan aprobado, presentadas tal como están en el plan.</p>
      </section>

      <section aria-labelledby="campanas">
        <Subtitulo numero="6" titulo="Campañas desarrolladas" descripcion="Tres campañas al año, cada una con una audiencia, un mensaje, sus canales, una meta y un llamado concreto. Diciembre no tiene campaña con meta propia." />
        <div className="grid gap-4 lg:grid-cols-3">
          {CAMPANAS.map((c) => (
            <article key={c.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300"><Megaphone className="h-4 w-4" />{c.periodo}</p>
              <h4 className="mt-2 text-lg font-extrabold text-slate-900 dark:text-white">{c.nombre}</h4>
              <p className="mt-1 text-sm italic text-slate-600 dark:text-slate-300">«{c.hero}» {c.sub}</p>
              <dl className="mt-4 space-y-2.5 text-sm">
                <div><dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Tema</dt><dd className="text-slate-800 dark:text-slate-100">{c.tema}</dd></div>
                <div><dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Audiencia</dt><dd className="text-slate-800 dark:text-slate-100">{c.audiencia}</dd></div>
                <div><dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Canales</dt><dd className="text-slate-800 dark:text-slate-100">{c.id === 'c1' ? 'Referencia y contacto directo; redes sociales.' : c.id === 'c2' ? 'Redes profesionales y academia.' : 'Referencia y contacto directo; relación directa e informes.'}</dd></div>
                <div><dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Meta</dt><dd className="text-lg font-extrabold text-slate-900 dark:text-white">{fmt(c.meta)}</dd></div>
              </dl>
              <p className="mt-4 rounded-xl bg-gradient-to-r from-sky-600 to-teal-600 px-3 py-2 text-center text-sm font-extrabold text-white">{c.cta}</p>
              {c.id === 'c2' && <p className="mt-2 text-xs text-slate-500">Coincide con la ventana OP-F02.</p>}
            </article>
          ))}
        </div>
        {onNavigate && (<button type="button" onClick={() => onNavigate('procuracion')} className="mb-3 rounded-full bg-[#08416D] px-4 py-2 text-sm font-bold text-white hover:bg-[#0F766E]">Ver esquema completo de «Mi voluntad, por escrito» en Plan de procuración de fondos 2027-2029</button>)} <div className="mt-4 flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
          <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
          <div><h4 className="font-bold text-slate-900 dark:text-white">Diciembre: sin campaña con meta propia</h4><p className="text-sm text-slate-600 dark:text-slate-300">En diciembre no se lanza una campaña nueva: se informa, se agradece y se piden recomendaciones. El cierre del año alimenta la Atracción del año siguiente.</p></div>
        </div>
      </section>

      <section aria-labelledby="landings">
        <Subtitulo numero="7" titulo="Páginas de campaña" descripcion="Una página por campaña: elige un monto y el texto de impacto cambia para mostrar qué logra cada aportación.." />
        <div className="space-y-8">
          {CAMPANAS.map((c) => (<LandingMockup key={c.id} campana={c} />))}
        </div>
      </section>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-900">
        <p className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-200"><Target className="h-4 w-4 text-teal-600" />Fuentes y límites</p>
        <p className="mt-1">Contenido tomado del plan aprobado por la persona usuaria: personas, flujo, retención, incremento, adquisición, campañas y montos del menú de donativos. Las personas y las campañas de cada perfil. Financiamiento confirmado: $0. Las secciones 4.1–4.7 de Gobernanza siguen sin contenido de origen y no se rellenan en esta subsección.</p>
      </div>
    </div>
  );
}
