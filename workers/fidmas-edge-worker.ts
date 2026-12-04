import {
  BASELINE_STRESS_CONFIG,
  runStressSimulation,
  StressConfig,
} from '../src/engine/stressEngine';

interface WorkerKVNamespace {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
}

export interface WorkerEnv {
  FIDMAS_STRESS_KV?: WorkerKVNamespace;
  ENVIRONMENT?: string;
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/health') {
      return Response.json({
        status: 'ok',
        environment: env.ENVIRONMENT ?? 'edge',
        piiAllowed: false,
      });
    }

    if (url.pathname === '/api/metrics' && request.method === 'GET') {
      const cached = env.FIDMAS_STRESS_KV
        ? await env.FIDMAS_STRESS_KV.get('metrics:aggregated')
        : null;
      const summary = cached
        ? JSON.parse(cached)
        : runStressSimulation(BASELINE_STRESS_CONFIG, 0, 'Cloudflare Edge Worker');

      return new Response(JSON.stringify(summary), {
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'public, max-age=30, s-maxage=60',
          'X-Fidmas-Zero-PII': 'enforced',
        },
      });
    }

    if (url.pathname === '/api/stress' && request.method === 'POST') {
      const body = (await request.json()) as { config?: Partial<StressConfig>; tick?: number };
      const merged: StressConfig = {
        ...BASELINE_STRESS_CONFIG,
        ...(body.config ?? {}),
        activeModules: {
          ...BASELINE_STRESS_CONFIG.activeModules,
          ...(body.config?.activeModules ?? {}),
        },
      };
      const summary = runStressSimulation(
        merged,
        body.tick ?? 0,
        'Cloudflare Edge Worker'
      );
      return Response.json(summary);
    }

    return new Response('Not Found', { status: 404 });
  },
};
