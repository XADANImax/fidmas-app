import React from 'react';
import { SectionHeader } from '../common/ReportPrimitives';
import { PlaceholderSection } from '../visuals/FidmasVisuals';

export const GobernanzaView: React.FC = () => (
    <div className="space-y-6">
        <SectionHeader
              kicker="6 - Gobernanza / Desarrollo institucional"
                    title="Quién decide, quién hace y quién revisa"
                          subtitle="La estructura que sostiene a FIDMAS: funciones, decisiones, transparencia, riesgos y continuidad. El contenido detallado de cada pieza se define a partir del PDF."
                              />
                                  <PlaceholderSection
                                        number="4.1"
                                              title="Estructura institucional"
                                                    hint="Contenido por definir a partir del PDF: cómo se organiza FIDMAS."
                                                          boxes={['Órgano de gobierno', 'Equipo operativo', 'Responsable y suplente']}
                                                              />
                                                                  <PlaceholderSection
                                                                        number="4.2"
                                                                              title="Funciones"
                                                                                    hint="Contenido por definir a partir del PDF: qué hace cada función."
                                                                                          boxes={['Orientación', 'Referencia y seguimiento', 'Documentación y MEAL', 'Procuración de fondos']}
                                                                                              />
                                                                                                  <PlaceholderSection
                                                                                                        number="4.3"
                                                                                                              title="Separación de funciones"
                                                                                                                    hint="Contenido por definir a partir del PDF: quién orienta no decide sobre fondos, y quién decide no orienta."
                                                                                                                          boxes={['Orientación (no vinculante)', 'Decisión de fondos', 'Revisión independiente']}
                                                                                                                              />

)    <PlaceholderSection
      number="4.4"
            title="Toma de decisiones"
                  hint="Contenido por definir a partir del PDF: cómo se decide y quién decide."
                        boxes={['Criterios de decisión', 'Quórum y actas', 'Escalamiento']}
                            />
                                <PlaceholderSection
                                      number="4.5"
                                            title="Transparencia y ética"
                                                  hint="Contenido por definir a partir del PDF: límites por escrito antes de captar un peso, y datos sin PII."
                                                        boxes={['Límites por escrito', 'Cero PII: sin nombre ni contacto', 'Rendición de cuentas']}
                                                            />
                                                                <PlaceholderSection
                                                                      number="4.6"
                                                                            title="Gestión de riesgos"
                                                                                  hint="Contenido por definir a partir del PDF. La matriz de calor de riesgo vive en la Teoría del Cambio."
                                                                                        boxes={['Riesgo legal (SCJN 147/2026)', 'Riesgo financiero ($0 confirmado)', 'Riesgo operativo (especialistas y convenios)']}
                                                                                            />
                                                                                                <PlaceholderSection
                                                                                                      number="4.7"
                                                                                                            title="Continuidad"
                                                                                                                  hint="Contenido por definir a partir del PDF: cómo sigue FIDMAS si falta una persona clave o un convenio."
                                                                                                                        boxes={['Suplencias', 'Respaldo de registros', 'Plan de continuidad 2027-2029']}
                                                                                                                            />
                                                                                                                              </div>
                                                                                                                              );
                                                                                                                              