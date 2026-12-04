import {
  BASELINE_STRESS_CONFIG,
  runStressSimulation,
  StressConfig,
} from '../../src/engine/stressEngine';

interface EdgeKVNamespace {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
}

interface PagesEnv {
  FIDMAS_STRESS_KV?: EdgeKVNamespace;
  ENVIRONMENT?: string;
}

interface PagesContext {
  request: Request;
  env: PagesEnv;
}

const FORBIDDEN_PII_KEYS = [
  'nombre',
  'apellidos',
  'curp',
  'rfc',
  'telefono',
  'email',
  'correo',
  'diagnostico',
  'expediente',
  'domicilio',
];

function containsPiiKeys(obj: unknown): boolean {
  if (!obj || typeof obj !== 'object') return false;
  for (const [key, value] of Object.entries(obj as Record<string, unknown>)) {
    if (FORBIDDEN_PII_KEYS.includes(key.toLowerCase())) return true;
    if (typeof value === 'object' && value !== null && containsPiiKeys(value)) return true;
  }
  return false;
}

export const onRequestGet = async (context: PagesContext): Promise<Response> => {
  const cached = context.env.FIDMAS_STRESS_KV
    ? await context.env.FIDMAS_STRESS_KV.get('stress:latest_aggregated')
    : null;

  const payload = cached
    ? JSON.parse(cached)
    : runStressSimulation(BASELINE_STRESS_CONFIG, 0, 'Cloudflare Edge Worker');

  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=15, s-maxage=30',
      'X-Fidmas-Zero-PII': 'enforced',
    },
  });
};

export const onRequestPost = async (context: PagesContext): Promise<Response> => {
  try {
    const body = (await context.request.json()) as {
      config?: Partial<StressConfig>;
      tick?: number;
    };

    if (containsPiiKeys(body)) {
      return new Response(
        JSON.stringify({
          error: 'Rechazado por regla de minimización: no se permiten datos personales (PII).',
        }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json; charset=utf-8' },
        }
      );
    }

    const mergedConfig: StressConfig = {
      ...BASELINE_STRESS_CONFIG,
      ...(body.config ?? {}),
      activeModules: {
        ...BASELINE_STRESS_CONFIG.activeModules,
        ...(body.config?.activeModules ?? {}),
      },
    };

    const result = runStressSimulation(
      mergedConfig,
      typeof body.tick === 'number' ? body.tick : 0,
      'Cloudflare Edge Worker'
    );

    const isIsolated = context.request.headers.get('X-Fidmas-Stress-Mode') === 'isolated';
    if (context.env.FIDMAS_STRESS_KV && !isIsolated) {
      await context.env.FIDMAS_STRESS_KV.put('stress:latest_aggregated', JSON.stringify(result), {
        expirationTtl: 300,
      });
    }

    return new Response(JSON.stringify(result), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Fidmas-Zero-PII': 'enforced',
        'X-Fidmas-Stress-Isolated': String(isIsolated),
      },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Payload de simulación inválido.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }
};
