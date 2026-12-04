import React, { useMemo, useState } from 'react';
import { OXFORD_SOURCES, REPORT_META } from '../../data/fidmasData';
import { GlobalFilters } from '../../types/fidmas';
import {
  CertaintyText,
  FilterEmptyNotice,
  matchesFilters,
  SectionHeader,
} from '../common/ReportPrimitives';

interface Props {
  filters: GlobalFilters;
  onResetFilters: () => void;
}

const SUBINDEX_TABS: Array<{ id: 'ALL' | 'A' | 'B' | 'C' | 'D'; label: string }> = [
  { id: 'ALL', label: 'Todos (20)' },
  { id: 'A', label: 'A. Primarias México (6)' },
  { id: 'B', label: 'B. Comparadas (4)' },
  { id: 'C', label: 'C. Organismos y método (6)' },
  { id: 'D', label: 'D. Oficiales FIDMAS (4)' },
];

export const FuentesOxfordView: React.FC<Props> = ({ filters, onResetFilters }) => {
  const [subindex, setSubindex] = useState<'ALL' | 'A' | 'B' | 'C' | 'D'>('ALL');
  const [query, setQuery] = useState('');

  const filteredSources = useMemo(() => {
    return OXFORD_SOURCES.filter((src) => {
      if (subindex !== 'ALL' && src.subindex !== subindex) return false;
      if (
        !matchesFilters(
          { eje: src.eje, certeza: src.certeza, bloque: 'III. Fuentes' },
          filters
        )
      ) {
        return false;
      }
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          src.citation.toLowerCase().includes(q) ||
          src.subindexLabel.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [subindex, query, filters]);

  return (
    <div className="space-y-8">
      <SectionHeader
        kicker="Bloque III · Pág. 17"
        title="Índice de fuentes — formato Oxford (OSCOLA)"
        subtitle="Autor, título, lugar, editorial u órgano emisor, año. Agrupadas por subíndices; las normas se citan por su órgano emisor oficial."
      />

      <div className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
        {/* Search and Subindex Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-lg">
            {SUBINDEX_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubindex(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  subindex === tab.id
                    ? 'bg-white dark:bg-[#0E1C28] text-[#08416D] dark:text-[#5EEAD4] shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="w-full lg:w-72">
            <label htmlFor="oxford-search" className="sr-only">
              Buscar fuente Oxford
            </label>
            <input
              id="oxford-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar norma, sentencia o autor..."
              className="w-full px-3.5 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F4F8FA] dark:bg-[#09131C] text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0D8A82]"
            />
          </div>
        </div>

        {filteredSources.length === 0 ? (
          <FilterEmptyNotice
            onResetFilters={() => {
              setSubindex('ALL');
              setQuery('');
              onResetFilters();
            }}
            contextLabel="el índice de fuentes"
          />
        ) : (
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {filteredSources.map((src) => (
              <article key={src.id} className="py-4 first:pt-1 last:pb-1">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-semibold text-[#0D8A82] dark:text-[#5EEAD4]">
                    {src.subindexLabel}
                  </span>
                  <CertaintyText tag={src.certeza} eje={src.eje} page={17} />
                </div>
                <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                  {src.citation}
                </p>
              </article>
            ))}
          </div>
        )}

        <div className="bg-[#EAF4F6] dark:bg-[#0B2230] border border-[#B8DCE2] dark:border-[#1B4258] rounded-lg p-4 text-xs text-slate-700 dark:text-slate-200">
          <strong className="text-[#08416D] dark:text-[#7CE0D8]">Nota de uso:</strong>{' '}
          {REPORT_META.usageNote}
        </div>
      </div>
    </div>
  );
};
