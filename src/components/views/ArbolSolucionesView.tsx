import React from 'react';
import { SectionHeader } from '../common/ReportPrimitives';
import { PlaceholderSection } from '../visuals/FidmasVisuals';

export const ArbolSolucionesView: React.FC = () => (
    <div className="space-y-6">
        <SectionHeader
              kicker="3 - Árbol de soluciones"
                    title="Del problema a la solución"
                          subtitle="El árbol del problema vive en el diagnóstico. Aquí se convierte en árbol de soluciones: cada causa del problema tiene una respuesta concreta de FIDMAS."
                              />
                                  <PlaceholderSection
                                        number="1.1"
                                              title="Árbol de soluciones"
                                                    hint="Contenido por definir a partir del PDF: el espejo en positivo del árbol del problema."
                                                          boxes={[
                                                                    'Causa penal: Art. 312 CPF',
                                                                            'Causa sanitaria: Art. 166 Bis 21 LGS',
                                                                                    'Causa económica: costo vía privada',
                                                                                            'Solución: orientación no vinculante en lenguaje claro',
                                                                                                    'Solución: referencia verificable a profesional independiente',
                                                                                                            'Solución: documentación y seguimiento voluntario',
                                                          ]}
                                                              />
                                                                  <PlaceholderSection
                                                                        number="1.2"
                                                                              title="Priorización"
                                                                                    hint="Contenido por definir a partir del PDF: qué soluciones van primero y con qué criterio."
                                                                                          boxes={[
                                                                                                    'Criterio: impacto en la comprensión (antes y después)',
                                                                                                            'Criterio: viabilidad (especialista, fondos, protocolo, responsable)',
                                                                                                                    'Criterio: población prioritaria (deciles I-IV, ENIGH 2024)',
                                                                                          ]}
                                                                                              />
                                                                                                </div>
);
