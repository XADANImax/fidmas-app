import React from 'react';
import { REPORT_META } from '../../data/fidmasData';
import { SectionHeader } from '../common/ReportPrimitives';

export const CloudflareArchitectureView: React.FC = () => {
  return (
    <div className="space-y-8">
      <SectionHeader
        kicker="Infraestructura Edge · SRE y Gobernanza de Datos"
        title="Arquitectura y Despliegue en Cloudflare"
        subtitle="Diseñada para Cloudflare Pages (frontend estático en el Edge), Cloudflare Workers / Pages Functions (simulación y métricas agregadas sin PII) y KV Cache para aislamiento total entre pruebas de estrés y operación."
      />

      {/* Topology Layers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <article className="bg-[#08416D] text-white rounded-xl p-6">
          <p className="font-mono-tabular text-xs text-teal-200">01 · Capa de Presentación</p>
          <h3 className="font-display text-xl font-semibold mt-1">Cloudflare Pages (SPA)</h3>
          <p className="text-xs text-slate-200 mt-2.5 leading-relaxed">
            Bundle estático compilado con Vite (`dist/`) servido desde más de 300 nodos Edge globales con caché inmutable para activos y cero cómputo de servidor en vistas de lectura del diagnóstico.
          </p>
        </article>

        <article className="bg-[#0D8A82] text-white rounded-xl p-6">
          <p className="font-mono-tabular text-xs text-teal-100">02 · Capa Edge Compute</p>
          <h3 className="font-display text-xl font-semibold mt-1">Workers & Pages Functions</h3>
          <p className="text-xs text-teal-50 mt-2.5 leading-relaxed">
            Rutas `/api/stress` y `/api/metrics` ejecutadas en V8 Isolates (`functions/api/stress.ts` y `workers/fidmas-edge-worker.ts`) con arranque en frío &lt;5ms para simulaciones deterministas sin base de datos de personas.
          </p>
        </article>

        <article className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-6">
          <p className="font-mono-tabular text-xs text-[#0D8A82] dark:text-[#5EEAD4]">
            03 · Capa de Estado Agregado
          </p>
          <h3 className="font-display text-xl font-semibold text-[#08416D] dark:text-slate-100 mt-1">
            Cloudflare KV (Cero PII)
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-2.5 leading-relaxed">
            Almacena únicamente conteos agregados del Paso 5 (motivos de fricción mensuales, fechas de verificación del directorio y telemetría sintética de estrés), nunca datos clínicos ni nombres.
          </p>
        </article>
      </div>

      {/* Data Sensitivity Isolation (PDF Pág. 8 & 10) */}
      <div className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
        <h3 className="font-display text-xl font-semibold text-[#08416D] dark:text-slate-100">
          Aislamiento de datos sensibles y cumplimiento de barrera “Datos y confianza”
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-[#F4F8FA] dark:bg-[#09131C]">
            <p className="font-semibold text-[#08416D] dark:text-[#6EC1E4]">Minimización estricta</p>
            <p className="text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              El Worker rechaza cualquier payload con campos de identificación personal (`nombre`, `curp`, `diagnostico`, `telefono`) antes de procesar o cachear.
            </p>
          </div>
          <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-[#F4F8FA] dark:bg-[#09131C]">
            <p className="font-semibold text-[#08416D] dark:text-[#6EC1E4]">Consentimiento explícito</p>
            <p className="text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              En el Paso 1 se registra únicamente aceptación de alcance no vinculante y seguimiento voluntario en el Paso 4.
            </p>
          </div>
          <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-[#F4F8FA] dark:bg-[#09131C]">
            <p className="font-semibold text-[#08416D] dark:text-[#6EC1E4]">Acceso por perfiles</p>
            <p className="text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              Separación entre tablero público agregado, operación de directorio verificado y órgano de gobierno para escalamientos graves.
            </p>
          </div>
          <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-[#F4F8FA] dark:bg-[#09131C]">
            <p className="font-semibold text-[#08416D] dark:text-[#6EC1E4]">Aislamiento de estrés</p>
            <p className="text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              Las ráfagas usan cabecera `X-Fidmas-Stress-Mode: isolated`, claves KV con prefijo `stress:` y TTL corto, sin tocar métricas de producción.
            </p>
          </div>
        </div>
      </div>

      {/* Deployment Guide & Wrangler Config Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-6">
          <h3 className="font-display text-lg font-semibold text-[#08416D] dark:text-slate-100">
            Comandos de despliegue y pruebas aisladas
          </h3>
          <ol className="mt-4 space-y-3 text-xs text-slate-700 dark:text-slate-300 list-decimal pl-4">
            <li>
              Compilar el frontend optimizado para Cloudflare Pages:
              <pre className="mt-1.5 p-2.5 rounded bg-slate-900 text-teal-200 font-mono-tabular overflow-x-auto">
                npm install && npm run build
              </pre>
            </li>
            <li>
              Crear namespace KV para telemetría agregada sin PII:
              <pre className="mt-1.5 p-2.5 rounded bg-slate-900 text-teal-200 font-mono-tabular overflow-x-auto">
                npx wrangler kv namespace create FIDMAS_STRESS_KV
              </pre>
            </li>
            <li>
              Desplegar sitio + Pages Functions (`/api/stress`):
              <pre className="mt-1.5 p-2.5 rounded bg-slate-900 text-teal-200 font-mono-tabular overflow-x-auto">
                npx wrangler pages deploy dist --project-name=fidmas-diagnostico
              </pre>
            </li>
            <li>
              Ejecutar prueba de carga sin afectar producción (ambiente preview/staging):
              <pre className="mt-1.5 p-2.5 rounded bg-slate-900 text-teal-200 font-mono-tabular overflow-x-auto">
                npx wrangler pages deployment tail --environment=preview
              </pre>
            </li>
          </ol>
        </div>

        <div className="lg:col-span-6 bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-6">
          <h3 className="font-display text-lg font-semibold text-[#08416D] dark:text-slate-100">
            Configuración incluida (`wrangler.toml`)
          </h3>
          <pre className="mt-3 p-4 rounded-lg bg-slate-900 text-slate-100 font-mono-tabular text-[11px] leading-relaxed overflow-x-auto">
{`name = "fidmas-diagnostico-tda"
compatibility_date = "2026-06-01"
pages_build_output_dir = "dist"

[vars]
ENVIRONMENT = "production"
FX_BASE_ASSUMPTION = "${REPORT_META.fxAssumption.toFixed(2)}"
ANNUAL_PLAN_MXN = "${REPORT_META.annualPlanMxn}"
PII_STORAGE_ALLOWED = "false"

[[kv_namespaces]]
binding = "FIDMAS_STRESS_KV"
id = "REPLACE_WITH_YOUR_KV_NAMESPACE_ID"`}
          </pre>
        </div>
      </div>
    </div>
  );
};
