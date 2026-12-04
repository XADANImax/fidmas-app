import React, { useState } from 'react';
import { StressTelemetryPoint } from '../../engine/stressEngine';

interface Props {
  series: StressTelemetryPoint[];
}

export const StressTelemetryCharts: React.FC<Props> = ({ series }) => {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const width = 580;
  const height = 220;
  const padL = 46;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const maxLatency = Math.max(
    120,
    ...series.map((s) => s.p99Ms * 1.15)
  );

  const maxEps = Math.max(
    100,
    ...series.map((s) => s.eventsPerSec * 1.15)
  );

  const maxFriction = Math.max(15, ...series.map((s) => s.frictionRatePct * 1.2));

  const xAt = (idx: number) =>
    padL + (idx / Math.max(1, series.length - 1)) * plotW;

  const yLat = (val: number) =>
    padT + plotH - (val / maxLatency) * plotH;

  const yFriction = (val: number) =>
    padT + plotH - (val / maxFriction) * plotH;

  const buildPath = (
    points: StressTelemetryPoint[],
    getter: (p: StressTelemetryPoint) => number,
    yMapper: (v: number) => number
  ) =>
    points
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xAt(i).toFixed(1)} ${yMapper(getter(pt)).toFixed(1)}`)
      .join(' ');

  const hovered = hoverIdx !== null ? series[hoverIdx] : series[series.length - 1];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
      {/* Chart 1: Latency p50 / p95 / p99 */}
      <div className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h4 className="text-sm font-semibold text-[#08416D] dark:text-slate-100">
              Latencia Edge (p50 / p95 / p99)
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Milisegundos por ventana de ráfaga simulada
            </p>
          </div>
          {hovered && (
            <div className="flex items-center gap-3 font-mono-tabular text-xs">
              <span className="text-[#0D8A82] dark:text-[#5EEAD4]">
                p50: {hovered.p50Ms}ms
              </span>
              <span className="text-[#D97706] dark:text-[#FBBF24]">
                p95: {hovered.p95Ms}ms
              </span>
              <span className="text-[#DC2626] dark:text-[#F87171]">
                p99: {hovered.p99Ms}ms
              </span>
            </div>
          )}
        </div>

        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
          {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
            const val = Math.round(maxLatency * frac);
            const y = yLat(val);
            return (
              <g key={frac}>
                <line
                  x1={padL}
                  y1={y}
                  x2={padL + plotW}
                  y2={y}
                  className="stroke-slate-200 dark:stroke-slate-800"
                  strokeWidth={1}
                />
                <text
                  x={padL - 6}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-slate-400 text-[10px] font-mono-tabular"
                >
                  {val}
                </text>
              </g>
            );
          })}

          <path
            d={buildPath(series, (p) => p.p99Ms, yLat)}
            fill="none"
            stroke="#DC2626"
            strokeWidth={2}
          />
          <path
            d={buildPath(series, (p) => p.p95Ms, yLat)}
            fill="none"
            stroke="#D97706"
            strokeWidth={2}
          />
          <path
            d={buildPath(series, (p) => p.p50Ms, yLat)}
            fill="none"
            stroke="#0D8A82"
            strokeWidth={2.2}
          />

          {series.map((pt, i) => (
            <g key={pt.tick}>
              {i % 3 === 0 && (
                <text
                  x={xAt(i)}
                  y={height - 8}
                  textAnchor="middle"
                  className="fill-slate-400 text-[10px] font-mono-tabular"
                >
                  {pt.timestampLabel}
                </text>
              )}
              <rect
                x={xAt(i) - plotW / series.length / 2}
                y={padT}
                width={plotW / series.length}
                height={plotH}
                fill="transparent"
                onMouseEnter={() => setHoverIdx(i)}
                onMouseLeave={() => setHoverIdx(null)}
              />
            </g>
          ))}

          {hoverIdx !== null && (
            <line
              x1={xAt(hoverIdx)}
              y1={padT}
              x2={xAt(hoverIdx)}
              y2={padT + plotH}
              className="stroke-slate-400 dark:stroke-slate-500"
              strokeDasharray="3 3"
            />
          )}
        </svg>
        <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">En palabras simples: es lo que tarda la app en responder; la línea roja (p99) es la espera de los casos más lentos, así que si sube, la página se siente lenta para todos.</p>
      </div>

      {/* Chart 2: Friction Rate & Events/sec */}
      <div className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h4 className="text-sm font-semibold text-[#08416D] dark:text-slate-100">
              Tasa de Fricción (%) y Throughput (ev/s)
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Bandas PDF: 5% preventiva · 10% crítica
            </p>
          </div>
          {hovered && (
            <div className="flex items-center gap-3 font-mono-tabular text-xs">
              <span className="text-[#08416D] dark:text-[#6EC1E4]">
                {hovered.eventsPerSec} ev/s
              </span>
              <span
                className={
                  hovered.frictionRatePct > 10
                    ? 'text-[#DC2626] dark:text-[#F87171]'
                    : hovered.frictionRatePct >= 5
                    ? 'text-[#D97706] dark:text-[#FBBF24]'
                    : 'text-[#0D8A82] dark:text-[#5EEAD4]'
                }
              >
                Fricción: {hovered.frictionRatePct}%
              </span>
            </div>
          )}
        </div>

        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
          {/* Threshold lines: 5% and 10% */}
          <line
            x1={padL}
            y1={yFriction(5)}
            x2={padL + plotW}
            y2={yFriction(5)}
            stroke="#D97706"
            strokeDasharray="4 4"
            strokeWidth={1}
          />
          <line
            x1={padL}
            y1={yFriction(10)}
            x2={padL + plotW}
            y2={yFriction(10)}
            stroke="#DC2626"
            strokeDasharray="4 4"
            strokeWidth={1.2}
          />

          {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
            const val = Math.round(maxFriction * frac);
            const y = yFriction(val);
            return (
              <g key={frac}>
                <line
                  x1={padL}
                  y1={y}
                  x2={padL + plotW}
                  y2={y}
                  className="stroke-slate-200 dark:stroke-slate-800"
                  strokeWidth={1}
                />
                <text
                  x={padL - 6}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-slate-400 text-[10px] font-mono-tabular"
                >
                  {val}%
                </text>
              </g>
            );
          })}

          {/* Throughput bars in subtle navy */}
          {series.map((pt, i) => {
            const barH = (pt.eventsPerSec / maxEps) * plotH * 0.7;
            const barW = Math.max(6, (plotW / series.length) * 0.45);
            return (
              <rect
                key={`bar-${pt.tick}`}
                x={xAt(i) - barW / 2}
                y={padT + plotH - barH}
                width={barW}
                height={barH}
                rx={2}
                className="fill-[#08416D]/20 dark:fill-[#6EC1E4]/20"
              />
            );
          })}

          <path
            d={buildPath(series, (p) => p.frictionRatePct, yFriction)}
            fill="none"
            stroke="#08416D"
            className="dark:stroke-[#5EEAD4]"
            strokeWidth={2.4}
          />

          {series.map((pt, i) => (
            <g key={`hit-${pt.tick}`}>
              {i % 3 === 0 && (
                <text
                  x={xAt(i)}
                  y={height - 8}
                  textAnchor="middle"
                  className="fill-slate-400 text-[10px] font-mono-tabular"
                >
                  {pt.timestampLabel}
                </text>
              )}
              <rect
                x={xAt(i) - plotW / series.length / 2}
                y={padT}
                width={plotW / series.length}
                height={plotH}
                fill="transparent"
                onMouseEnter={() => setHoverIdx(i)}
                onMouseLeave={() => setHoverIdx(null)}
              />
            </g>
          ))}
        </svg>
        <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">En palabras simples: las barras son cuántas solicitudes atiende la app por segundo y la línea es de cada 100 personas cuántas se quedan fuera; el PDF marca 5% como preventiva y 10% como crítica.</p>
      </div>
    </div>
  );
};
