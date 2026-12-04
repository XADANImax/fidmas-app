import React from 'react';
import { SectionHeader } from '../common/ReportPrimitives';
import { PlaceholderSection } from '../visuals/FidmasVisuals';

export const PlaneacionEstrategicaView: React.FC = () => (
    <div className="space-y-6">
        <SectionHeader
              kicker="4 - Planeación estratégica"
                    title="A dónde va FIDMAS y cómo llega"
                          subtitle="La estrategia en cinco piezas: identidad, afuera, adentro, matriz e iniciativas. El contenido detallado de cada pieza se define a partir del PDF."
                              />
                                  <PlaceholderSection
                                        number="2.1"
                                              title="Identidad institucional"
                                                    hint="Contenido por definir a partir del PDF: misión, visión y valores de FIDMAS."
                                                          boxes={['Misión', 'Visión', 'Valores']}
                                                              />
                                                                  <PlaceholderSection
                                                                        number="2.2"
                                                                              title="Estrategia externa"
                                                                                    hint="Contenido por definir a partir del PDF: cómo se relaciona FIDMAS con su entorno (donantes, aliados, población)."
                                                                                          boxes={['Población prioritaria: deciles I-IV', 'Donantes y aliados', 'Entorno jurídico: Art. 312 CPF y Art. 166 Bis 21 LGS']}
                                                                                              />
                                                                                                  <PlaceholderSection
                                                                                                        number="2.3"
                                                                                                              title="Estrategia interna"
                                                                                                                    hint="Contenido por definir a partir del PDF: capacidades, equipo y procesos internos."
                                                                                                                          boxes={['Equipo y responsables', 'Procesos del método de 5 pasos', 'Regla de viabilidad: especialista, fondos, protocolo, responsable + suplente']}
                                                                                                                              />
                                                                                                                                  <PlaceholderSection
                                                                                                                                        number="2.4"
                                                                                                                                              title="Matriz estratégica"
                                                                                                                                                    hint="Contenido por definir a partir del PDF: cruce de fortalezas, debilidades, oportunidades y amenazas."
                                                                                                                                                          boxes={['Fortalezas', 'Debilidades', 'Oportunidades', 'Amenazas']}
                                                                                                                                                              />
                                                                                                                                                                  <PlaceholderSection
                                                                                                                                                                        number="2.5"
                                                                                                                                                                              title="Iniciativas estratégicas"
                                                                                                                                                                                    hint="Contenido por definir a partir del PDF: las iniciativas que ponen en marcha la estrategia."
                                                                                                                                                                                          boxes={['Iniciativa 1', 'Iniciativa 2', 'Iniciativa 3']}
                                                                                                                                                                                              />
                                                                                                                                                                                                </div>
                                                                                                                                                                                                );
