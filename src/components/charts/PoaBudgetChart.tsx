import React, { useState } from 'react';
import { POA_BUDGET_LINES } from '../../data/fidmasData';
import { PoaStarvationStatus } from '../../engine/stressEngine';
import { PoaBudgetLine } from '../../types/fidmas';

interface Props {
  starvationData: PoaStarvationStatus[];
  isStressActive: boolean;
  fxRate: number;
}

export const PoaBudgetChart: React.FC<Props> = ({
  starvationData,
  isStressActive,
  fxRate,
}) => {
  const [hoveredCode, setHoveredCode] = useState<string | null>(null);
  const maxAmount = 1000000;

  const starvationMap = new Map<string, PoaStarvationStatus>(
    starvationData.map((s) => [s.code, s])
  );

  const selectedLine: PoaBudgetLine | undefined = POA_BUDGET_LINES.find(
    (l) => l.code === hoveredCode
  );
  const selectedStarvation = hoveredCode ? starvationMap.get(hoveredCode) : undefined;

  return (
    <div className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-medium text-[#0D8A82] dark:text-[#5EEAD4]">
            Figura 4 · Sistema_Procuracion (Año 1)
          </p>
          <h3 className="font-display text-xl font-semibold text-[#08416D] dark:text-slate-100 mt-0.5">
            Brecha por POA — $2,150,920 MXN por año
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            La operación (POA-FADM) concentra el 40%: es lo que sostiene todo lo demás. Supuesto T.C.: {fxRate.toFixed(2)}.
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-300 shrink-0">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#08416D] dark:bg-[#2B7AB8]" />
            Meta POA
          </span>
          {isStressActive && (
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#0D8A82]" />
              Cubierto bajo escenario
            </span>
          )}
        </div>
      </div>

      <div className="space-y-3">
        {POA_BUDGET_LINES.map((line, index) => {
          const st = starvationMap.get(line.code);
          const targetMxn = st ? st.targetMxn : line.amountMxn;
          const allocatedMxn = st ? st.allocatedMxn : 0;
          const targetWidthPct = Math.min(100, (targetMxn / maxAmount) * 100);
          const allocatedWidthPct = Math.min(100, (allocatedMxn / maxAmount) * 100);
          const isHovered = hoveredCode === line.code;

          const barColor =
            index < 4
              ? 'bg-[#08416D] dark:bg-[#256D9E]'
              : 'bg-[#0D8A82] dark:bg-[#14A39A]';

          return (
            <div
              key={line.code}
              onMouseEnter={() => setHoveredCode(line.code)}
              onMouseLeave={() => setHoveredCode(null)}
              onClick={() =>
                setHoveredCode((prev) => (prev === line.code ? null : line.code))
              }
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setHoveredCode((prev) => (prev === line.code ? null : line.code));
                }
              }}
              className={`group grid grid-cols-1 md:grid-cols-12 items-center gap-2 md:gap-4 px-3 py-2 rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0D8A82] ${
                isHovered
                  ? 'bg-slate-50 dark:bg-slate-800/60'
                  : 'hover:bg-slate-50/70 dark:hover:bg-slate-800/30'
              }`}
            >
              <div className="md:col-span-3 flex items-baseline justify-between md:justify-start gap-2">
                <span className="font-mono-tabular text-xs font-semibold text-slate-800 dark:text-slate-200">
                  {line.code}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  {line.name}
                </span>
              </div>

              <div className="md:col-span-6 relative h-6 bg-slate-100 dark:bg-slate-800/80 rounded overflow-hidden">
                <div
                  className={`h-full ${barColor} opacity-25 dark:opacity-35 transition-all duration-200`}
                  style={{ width: `${targetWidthPct}%` }}
                />
                {!isStressActive ? (
                  <div
                    className={`absolute inset-y-0 left-0 ${barColor} transition-all duration-200`}
                    style={{ width: `${targetWidthPct}%` }}
                  />
                ) : (
                  <div
                    className="absolute inset-y-0 left-0 bg-[#0D8A82] dark:bg-[#2DD4BF] transition-all duration-200"
                    style={{ width: `${allocatedWidthPct}%` }}
                  />
                )}
              </div>

              <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-3 text-right">
                <span className="font-mono-tabular text-xs font-semibold text-slate-900 dark:text-slate-100">
                  ${targetMxn.toLocaleString('es-MX')} MXN
                </span>
                <span className="font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400 w-12">
                  {line.sharePct.toFixed(1)}%
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Axis reference */}
      <div className="hidden md:grid grid-cols-12 gap-4 px-3 pt-3 mt-2 border-t border-slate-100 dark:border-slate-800/80 text-[11px] font-mono-tabular text-slate-400">
        <div className="col-span-3">Rubro POA</div>
        <div className="col-span-6 flex justify-between">
          <span>$0</span>
          <span>$200k</span>
          <span>$400k</span>
          <span>$600k</span>
          <span>$800k</span>
          <span>$1.0M</span>
        </div>
        <div className="col-span-3 text-right">Monto anual · %</div>
      </div>

      {/* Detail panel for selected/hovered line */}
      <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        {selectedLine ? (
          <>
            <div>
              <span className="font-semibold text-[#08416D] dark:text-[#6EC1E4]">
                {selectedLine.code} ({selectedLine.name}):
              </span>{' '}
              <span className="text-slate-700 dark:text-slate-300">
                {selectedLine.annualTargetNote}
              </span>
            </div>
            {selectedStarvation && (
              <div className="font-mono-tabular text-slate-600 dark:text-slate-300 shrink-0">
                Estado simulado: {selectedStarvation.status} ({selectedStarvation.coveragePct}%)
              </div>
            )}
          </>
        ) : (
          <p className="text-slate-500 dark:text-slate-400">
            Selecciona o pasa el cursor sobre un rubro para inspeccionar metas anuales del POA y orden de prioridad ante restricción de liquidez.
          </p>
        )}
      </div>
    </div>
  );
};
