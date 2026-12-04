import React, { useState } from 'react';
import { ACTOR_SCATTER_POINTS } from '../../data/fidmasData';
import { ActorPoint, GlobalFilters } from '../../types/fidmas';
import { CertaintyText, matchesFilters } from '../common/ReportPrimitives';

interface Props {
  filters: GlobalFilters;
}

export const ActorScatterChart: React.FC<Props> = ({ filters }) => {
  const [selectedId, setSelectedId] = useState<string>('act-pacientes');

  const visibleActors = ACTOR_SCATTER_POINTS.filter((a) =>
    matchesFilters({ eje: a.eje, certeza: a.certeza }, filters)
  );

  const selectedActor: ActorPoint =
    visibleActors.find((a) => a.id === selectedId) ??
    visibleActors[0] ??
    ACTOR_SCATTER_POINTS[0];

  // SVG plot area dimensions
  const width = 760;
  const height = 380;
  const padL = 56;
  const padR = 32;
  const padT = 24;
  const padB = 46;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const xPos = (val: number) => padL + (val / 10) * plotW;
  const yPos = (val: number) => padT + plotH - (val / 10) * plotH;

  const getPointColor = (cat: ActorPoint['category']) => {
    switch (cat) {
      case 'Aliado de ejecución':
        return '#0D8A82';
      case 'Decisor neutro':
        return '#08416D';
      case 'La paradoja':
        return '#D97706';
      case 'Financiamiento':
        return '#0F766E';
      default:
        return '#64748B';
    }
  };

  return (
    <div className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5">
        <div>
          <p className="text-xs font-medium text-[#0D8A82] dark:text-[#5EEAD4]">
            Figura 3 · Matriz de actores del diagnóstico FIDMAS
          </p>
          <h3 className="font-display text-xl font-semibold text-[#08416D] dark:text-slate-100 mt-0.5">
            Actores — quién puede y quién quiere
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Valores aproximados de alineación e incidencia tomados de la Entrega 1; son una lectura de trabajo, no una medición.
          </p>
        </div>
        <div className="text-xs text-slate-500 dark:text-slate-400 shrink-0">
          Mostrando {visibleActors.length} de {ACTOR_SCATTER_POINTS.length} actores
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto select-none"
            role="img"
            aria-label="Matriz de dispersión de actores según alineación e incidencia"
          >
            {/* Upper-right strategic quadrant shading */}
            <rect
              x={xPos(5)}
              y={yPos(10)}
              width={xPos(10) - xPos(5)}
              height={yPos(5) - yPos(10)}
              className="fill-[#0D8A82]/[0.07] dark:fill-[#0D8A82]/[0.14]"
            />

            {/* Gridlines at 0, 2, 4, 6, 8, 10 */}
            {[0, 2, 4, 6, 8, 10].map((tick) => (
              <g key={tick}>
                <line
                  x1={xPos(tick)}
                  y1={padT}
                  x2={xPos(tick)}
                  y2={padT + plotH}
                  className="stroke-slate-200 dark:stroke-slate-800"
                  strokeWidth={1}
                />
                <line
                  x1={padL}
                  y1={yPos(tick)}
                  x2={padL + plotW}
                  y2={yPos(tick)}
                  className="stroke-slate-200 dark:stroke-slate-800"
                  strokeWidth={1}
                />
                <text
                  x={xPos(tick)}
                  y={padT + plotH + 18}
                  textAnchor="middle"
                  className="fill-slate-500 dark:fill-slate-400 text-[11px] font-mono-tabular"
                >
                  {tick}
                </text>
                <text
                  x={padL - 10}
                  y={yPos(tick) + 4}
                  textAnchor="end"
                  className="fill-slate-500 dark:fill-slate-400 text-[11px] font-mono-tabular"
                >
                  {tick}
                </text>
              </g>
            ))}

            {/* Threshold midlines (5, 5) */}
            <line
              x1={xPos(5)}
              y1={padT}
              x2={xPos(5)}
              y2={padT + plotH}
              className="stroke-slate-400 dark:stroke-slate-600"
              strokeDasharray="4 4"
              strokeWidth={1.2}
            />
            <line
              x1={padL}
              y1={yPos(5)}
              x2={padL + plotW}
              y2={yPos(5)}
              className="stroke-slate-400 dark:stroke-slate-600"
              strokeDasharray="4 4"
              strokeWidth={1.2}
            />

            {/* Axis Titles */}
            <text
              x={padL + plotW / 2}
              y={height - 6}
              textAnchor="middle"
              className="fill-slate-700 dark:fill-slate-300 text-[11px] font-semibold"
            >
              Alineación con la solución →
            </text>
            <text
              x={16}
              y={padT + plotH / 2}
              textAnchor="middle"
              transform={`rotate(-90, 16, ${padT + plotH / 2})`}
              className="fill-slate-700 dark:fill-slate-300 text-[11px] font-semibold"
            >
              Capacidad de incidencia →
            </text>

            {/* Points */}
            {visibleActors.map((actor) => {
              const cx = xPos(actor.alignment);
              const cy = yPos(actor.incidence);
              const isSelected = selectedActor?.id === actor.id;
              const fill = getPointColor(actor.category);

              // Label offset tuning to prevent overlap
              const labelDx =
                actor.id === 'act-despachos' || actor.id === 'act-clinicas'
                  ? -12
                  : actor.id === 'act-pacientes'
                  ? -10
                  : 12;
              const labelAnchor =
                actor.id === 'act-despachos' || actor.id === 'act-clinicas' || actor.id === 'act-pacientes'
                  ? 'end'
                  : 'start';
              const labelDy =
                actor.id === 'act-clinicas' ? 14 : actor.id === 'act-fidmas' ? -4 : 4;

              return (
                <g
                  key={actor.id}
                  onClick={() => setSelectedId(actor.id)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(actor.id);
                    }
                  }}
                >
                  {isSelected && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r={14}
                      fill={fill}
                      fillOpacity={0.18}
                      stroke={fill}
                      strokeWidth={1.5}
                    />
                  )}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isSelected ? 8 : 6.5}
                    fill={fill}
                    className="stroke-white dark:stroke-[#0E1C28]"
                    strokeWidth={2}
                  />
                  <text
                    x={cx + labelDx}
                    y={cy + labelDy}
                    textAnchor={labelAnchor}
                    className={`text-[11px] font-medium ${
                      isSelected
                        ? 'fill-[#08416D] dark:fill-white font-semibold'
                        : 'fill-slate-700 dark:fill-slate-300'
                    }`}
                  >
                    {actor.shortName}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selected Actor Detail & Key Diagnostic Findings */}
        <div className="lg:col-span-4 space-y-4">
          {selectedActor && (
            <div className="border border-slate-200 dark:border-slate-800 rounded-lg p-4 bg-slate-50/70 dark:bg-slate-900/40">
              <CertaintyText tag={selectedActor.certeza} eje={selectedActor.eje} page={6} />
              <h4 className="font-display text-lg font-semibold text-[#08416D] dark:text-slate-100 mt-1.5">
                {selectedActor.name}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                {selectedActor.note}
              </p>
              <div className="grid grid-cols-2 gap-3 mt-4 pt-3 border-t border-slate-200 dark:border-slate-800">
                <div>
                  <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                    Alineación
                  </span>
                  <span className="font-mono-tabular text-base font-semibold text-slate-900 dark:text-white">
                    {selectedActor.alignment.toFixed(1)} / 10
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                    Incidencia
                  </span>
                  <span className="font-mono-tabular text-base font-semibold text-slate-900 dark:text-white">
                    {selectedActor.incidence.toFixed(1)} / 10
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-2.5 text-xs">
            <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-800">
              <p className="font-semibold text-[#0D8A82] dark:text-[#5EEAD4]">
                Aliados de ejecución
              </p>
              <p className="text-slate-600 dark:text-slate-300 mt-0.5">
                Clínicas N2 y despachos: alta alineación, alta incidencia técnica.
              </p>
            </div>
            <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-800">
              <p className="font-semibold text-[#B45309] dark:text-[#FBBF24]">
                La paradoja
              </p>
              <p className="text-slate-600 dark:text-slate-300 mt-0.5">
                Pacientes I–IV: alineación 9.5, incidencia 2.5. A quien más le importa, menos puede moverlo solo.
              </p>
            </div>
            <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-800">
              <p className="font-semibold text-[#08416D] dark:text-[#6EC1E4]">
                Decisor neutro
              </p>
              <p className="text-slate-600 dark:text-slate-300 mt-0.5">
                SCJN: incidencia máxima, alineación en deliberación (5.0). No es aliada ni opositora: decide.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
