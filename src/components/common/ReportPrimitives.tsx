import React from 'react';
import { Bloque, CertaintyTag, Eje, GlobalFilters } from '../../types/fidmas';

export function matchesFilters(
  item: { eje?: Eje; certeza?: CertaintyTag; bloque?: Bloque },
  filters: GlobalFilters
): boolean {
  if (filters.bloque !== 'Todos' && item.bloque && item.bloque !== filters.bloque) {
    return false;
  }
  if (filters.eje !== 'Todos' && item.eje && item.eje !== filters.eje) {
    return false;
  }
  if (filters.certeza !== 'Todas' && item.certeza && item.certeza !== filters.certeza) {
    return false;
  }
  return true;
}

export const CertaintyText: React.FC<{
  tag: CertaintyTag;
  eje?: Eje;
  page?: number;
}> = ({ tag, eje, page }) => {
  const tone =
    tag === 'HECHO VERIFICADO'
      ? 'text-[#08416D] dark:text-[#6EC1E4]'
      : tag === 'META DEL PLAN'
      ? 'text-[#0D8A82] dark:text-[#5EEAD4]'
      : 'text-[#9A5B13] dark:text-[#FBBF24]';

  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-medium tracking-wide text-slate-500 dark:text-slate-400">
      <span className={`font-mono-tabular font-semibold ${tone}`}>{tag}</span>
      {eje && (
        <>
          <span aria-hidden="true">·</span>
          <span>Eje {eje}</span>
        </>
      )}
      {typeof page === 'number' && (
        <>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">Pág. {page}</span>
        </>
      )}
    </div>
  );
};

export const SectionHeader: React.FC<{
  kicker: string;
  title: string;
  subtitle?: string;
}> = ({ kicker, title, subtitle }) => (
  <div className="border-b border-slate-200 dark:border-slate-800 pb-4 mb-6">
    <p className="text-xs font-medium tracking-wider uppercase text-[#0D8A82] dark:text-[#5EEAD4] mb-1.5">
      {kicker}
    </p>
    <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#08416D] dark:text-slate-100 text-balance">
      {title}
    </h2>
    {subtitle && (
      <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 max-w-3xl">
        {subtitle}
      </p>
    )}
  </div>
);

export const FilterEmptyNotice: React.FC<{
  onResetFilters: () => void;
  contextLabel: string;
}> = ({ onResetFilters, contextLabel }) => (
  <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1C28] rounded-xl p-8 text-center">
    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
      Ningún elemento de {contextLabel} coincide con los filtros globales activos.
    </p>
    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
      Ajusta el Bloque, Eje o Etiqueta de certeza para volver a mostrar los registros verificados del PDF.
    </p>
    <button
      type="button"
      onClick={onResetFilters}
      className="mt-4 px-4 py-2 text-xs font-semibold rounded-lg bg-[#08416D] text-white hover:bg-[#063254] dark:bg-[#0D8A82] dark:hover:bg-[#0A7069] transition-colors whitespace-nowrap"
    >
      Restablecer filtros globales
    </button>
  </div>
);
