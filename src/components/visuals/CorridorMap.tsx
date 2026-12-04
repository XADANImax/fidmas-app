import React from 'react';

export const CorridorMap: React.FC = () => {
    return (
          <div className="bg-white dark:bg-[#0E1C28] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Mapa del corredor - México, Guatemala, Honduras y El Salvador
                              </p>
                                    <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                                            Mapa esquemático, no a escala. La ruta une el origen (México) con los países del corredor; el punto rojo marca donde se pierde el 62% del flujo en el paso 3 (referencia a profesional).
                                                  </p>
                                                        <svg viewBox="0 0 800 430" className="mt-4 w-full" role="img" aria-label="Mapa esquemático del corredor transfronterizo">
                                                                <rect x="0" y="0" width="800" height="430" rx="12" fill="#EAF4F8" />
                                                                        <text x="620" y="40" fontSize="12" fill="#7FA8BC">Mar Caribe</text>
                                                                                <text x="60" y="400" fontSize="12" fill="#7FA8BC">Océano Pacífico</text>
                                                                                        <polygon points="90,90 300,60 380,80 360,130 300,150 250,190 210,180 150,170 100,140" fill="#BFE3D0" stroke="#0D8A82" strokeWidth="2" />
                                                                                                <text x="150" y="120" fontSize="15" fontWeight="700" fill="#08416D">MÉXICO</text>
                                                                                                        <text x="150" y="138" fontSize="11" fill="#33566B">Origen - Art. 312 CPF</text>
                                                                                                                <polygon points="300,200 370,190 395,225 360,255 305,240" fill="#FDE9C8" stroke="#9A5B13" strokeWidth="2" />
                                                                                                                        <text x="305" y="228" fontSize="12" fontWeight="700" fill="#7A4A12">GUATEMALA</text>
                                                                                                                                <polygon points="400,185 490,175 520,205 480,240 405,225" fill="#FDE9C8" stroke="#9A5B13" strokeWidth="2" />
                                                                                                                                        <text x="420" y="210" fontSize="12" fontWeight="700" fill="#7A4A12">HONDURAS</text>
                                                                                                                                                <polygon points="330,265 395,255 410,285 350,295" fill="#FDE9C8" stroke="#9A5B13" strokeWidth="2" />
                                                                                                                                                        <text x="335" y="278" fontSize="11" fontWeight="700" fill="#7A4A12">EL SALVADOR</text>

            <polyline points="170,140 250,180 330,215 430,205 370,270" fill="none" stroke="#08416D" strokeWidth="3" strokeDasharray="8 6" />
                    <circle cx="170" cy="140" r="7" fill="#08416D" />
                            <circle cx="250" cy="180" r="7" fill="#08416D" />
                                    <circle cx="330" cy="215" r="7" fill="#08416D" />
                                            <circle cx="430" cy="205" r="7" fill="#08416D" />
                                                    <circle cx="370" cy="270" r="7" fill="#08416D" />
                                                            <circle cx="380" cy="210" r="11" fill="#DC2626" />
                                                                    <text x="380" y="214" fontSize="11" fontWeight="800" fill="#FFFFFF" textAnchor="middle">!</text>
                                                                            <text x="405" y="160" fontSize="12" fontWeight="700" fill="#B91C1C">Fricción: -62% en el paso 3</text>
                                                                                    <text x="170" y="125" fontSize="11" fill="#33566B" textAnchor="middle">Ciudad de México</text>
                                                                                            <text x="250" y="168" fontSize="11" fill="#33566B" textAnchor="middle">Tapachula</text>
                                                                                                    <text x="330" y="200" fontSize="11" fill="#33566B" textAnchor="middle">Guatemala</text>
                                                                                                            <text x="430" y="192" fontSize="11" fill="#33566B" textAnchor="middle">Honduras</text>
                                                                                                                    <text x="370" y="292" fontSize="11" fill="#33566B" textAnchor="middle">San Salvador</text>
                                                                                                                          </svg>
                                                                                                                                <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-600 dark:text-slate-300">
                                                                                                                                        <span className="flex items-center gap-1.5"><span className="inline-block w-6 border-t-2 border-dashed border-[#08416D]" /> Ruta del corredor</span>
                                                                                                                                                <span className="flex items-center gap-1.5"><span className="inline-block w-3 h-3 rounded-full bg-red-600 text-white text-center leading-3 font-bold">!</span> Punto de fricción (paso 3, -62%)</span>
                                                                                                                                                        <span className="flex items-center gap-1.5"><span className="inline-block w-3 h-3 rounded-sm bg-[#BFE3D0] border border-[#0D8A82]" /> Origen</span>
                                                                                                                                                                <span className="flex items-center gap-1.5"><span className="inline-block w-3 h-3 rounded-sm bg-[#FDE9C8] border border-[#9A5B13]" /> Corredor</span>
                                                                                                                                                                      </div>
                                                                                                                                                                            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                                                                                                                                                                                    <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-3">
                                                                                                                                                                                              <p className="text-xs font-bold text-slate-900 dark:text-white">Colombia - referencia</p>
                                                                                                                                                                                                        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">Sentencia C-233/21, Res. 971/2021.</p>
                                                                                                                                                                                                                </div>
                                                                                                                                                                                                                        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-3">
                                                                                                                                                                                                                                  <p className="text-xs font-bold text-slate-900 dark:text-white">Suiza - referencia</p>
                                                                                                                                                                                                                                            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">Art. 115 CP suizo, sin móvil egoísta.</p>
                                                                                                                                                                                                                                                    </div>
                                                                                                                                                                                                                                                            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-3">
                                                                                                                                                                                                                                                                      <p className="text-xs font-bold text-slate-900 dark:text-white">Países Bajos - referencia</p>
                                                                                                                                                                                                                                                                                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">EuthanasieCode, RTE 2026.</p>
                                                                                                                                                                                                                                                                                        </div>
                                                                                                                                                                                                                                                                                              </div>
                                                                                                                                                                                                                                                                                                    <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                                                                                                                                                                                                                                                                                                            México, origen: Art. 312 CPF, Art. 166 Bis 21 LGS, voluntad anticipada local; Solicitud de Reasunción de Competencia 98/2026 de la SCJN sobre amparo en revisión 147/2026 (17-jun-2026).
                                                                                                                                                                                                                                                                                                                  </p>
                                                                                                                                                                                                                                                                                                                      </div>
    );
    };
    