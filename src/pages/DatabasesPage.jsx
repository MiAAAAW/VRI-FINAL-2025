import { Card, KPICard, Badge, Table, BarChart, PieChart } from '@/components';
import kpisData from '@/data/kpis.json';
import databasesData from '@/data/databases.json';
import chartsData from '@/data/charts-data.json';

/**
 * DatabasesPage - Análisis de Bases de Datos
 *
 * Página dedicada al análisis de las bases de datos del Plataforma PILAR:
 * - Métricas generales del sistema de bases de datos
 * - Detalle de cada base de datos (vriunap_absmain y vriunap_pilar3)
 * - Top 10 tablas por volumen de registros
 * - Análisis de calidad de datos y duplicados
 * - Comparación entre bases de datos
 */
const DatabasesPage = () => {
  // KPIs de bases de datos
  const dbKPIs = [
    kpisData.kpisGenerales.find(k => k.id === 'total-bases-datos'),
    kpisData.kpisGenerales.find(k => k.id === 'total-tablas'),
    kpisData.kpisGenerales.find(k => k.id === 'total-registros'),
  ];

  // Datos de las bases
  const { databases, mainEntities, systemMetrics, observations } = databasesData;
  const comparacionBD = chartsData.graficos.comparacionBases;
  const calidadDatos = chartsData.graficos.calidadDatos;

  return (
    <div className="min-h-screen bg-transparent transition-colors">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white dark:text-white mb-3 transition-colors">
            Bases de Datos del Plataforma PILAR
          </h1>
          <p className="text-lg text-white/90 dark:text-white/90 max-w-3xl transition-colors">
            Análisis detallado de la arquitectura de bases de datos del sistema, incluyendo
            distribución de tablas, volumen de datos y métricas de calidad.
          </p>
        </div>

        {/* KPIs de Bases de Datos */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-white dark:text-white mb-4 transition-colors">Métricas del Sistema</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {dbKPIs.map((kpi) => (
              <KPICard key={kpi.id} kpi={kpi} />
            ))}
          </div>
        </div>

        {/* Observaciones */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-white dark:text-white mb-4 transition-colors">Observaciones Clave</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {observations.map((obs, idx) => (
              <Card key={idx}>
                <div className="p-4">
                  <div className="flex items-start gap-3">
                    <Badge
                      variant={
                        obs.type === 'success' ? 'success' :
                        obs.type === 'warning' ? 'warning' :
                        'info'
                      }
                    >
                      {obs.type === 'success' ? '✓' :
                       obs.type === 'warning' ? '⚠️' :
                       'ℹ️'}
                    </Badge>
                    <div>
                      <h3 className="font-semibold text-[#920738] dark:text-white mb-1 transition-colors">{obs.title}</h3>
                      <p className="text-sm text-[#920738]/80 dark:text-white/80 transition-colors">{obs.description}</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Sección por cada Base de Datos */}
        <div className="space-y-8 mb-8">
          {databases.map((db, idx) => (
            <div key={idx}>
              <div className="mb-4">
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center text-white text-xl"
                    style={{ backgroundColor: db.color }}
                  >
                    {db.icon === 'users' ? '👥' : '📚'}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white dark:text-white transition-colors">{db.fullName}</h2>
                    <p className="text-white/80 dark:text-white/80 transition-colors">{db.name}</p>
                  </div>
                </div>
                <p className="text-white/90 dark:text-white/90 mb-2 transition-colors">{db.description}</p>
                <div className="flex items-center gap-3">
                  <Badge variant="info">{db.category}</Badge>
                  <Badge variant="default">{db.tablasBase} tablas base</Badge>
                  <Badge variant="default">{db.vistas} vistas</Badge>
                </div>
              </div>

              {/* Métricas de la BD */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <Card>
                  <div className="p-4">
                    <div className="text-sm text-[#920738]/70 dark:text-white/70 mb-1 transition-colors">Total Tablas</div>
                    <div className="text-2xl font-bold text-[#920738] dark:text-white transition-colors">{db.tables}</div>
                  </div>
                </Card>
                <Card>
                  <div className="p-4">
                    <div className="text-sm text-[#920738]/70 dark:text-white/70 mb-1 transition-colors">Tablas Base</div>
                    <div className="text-2xl font-bold text-[#920738] dark:text-white transition-colors">{db.tablasBase}</div>
                  </div>
                </Card>
                <Card>
                  <div className="p-4">
                    <div className="text-sm text-[#920738]/70 dark:text-white/70 mb-1 transition-colors">Vistas</div>
                    <div className="text-2xl font-bold text-[#920738] dark:text-white transition-colors">{db.vistas}</div>
                  </div>
                </Card>
                <Card>
                  <div className="p-4">
                    <div className="text-sm text-[#920738]/70 dark:text-white/70 mb-1 transition-colors">Total Registros</div>
                    <div className="text-2xl font-bold text-[#920738] dark:text-white transition-colors">
                      {db.records.toLocaleString()}
                    </div>
                  </div>
                </Card>
              </div>

              {/* Top 10 Tablas */}
              <Card>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-4 text-[#920738] dark:text-white transition-colors">
                    Top 10 Tablas con Más Registros - {db.name}
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b-2 border-[#920738]/20 dark:border-[#d946a0]/20">
                          <th className="px-4 py-3 text-left text-sm font-semibold text-[#920738] dark:text-white transition-colors">
                            #
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-semibold text-[#920738] dark:text-white transition-colors">
                            Tabla
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-semibold text-[#920738] dark:text-white transition-colors">
                            Registros
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-semibold text-[#920738] dark:text-white transition-colors">
                            % del Total
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-semibold text-[#920738] dark:text-white transition-colors">
                            Categoría
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-semibold text-[#920738] dark:text-white transition-colors">
                            Descripción
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {db.topTables.map((table, tidx) => (
                          <tr key={tidx} className="border-b border-[#920738]/10 dark:border-[#d946a0]/10 hover:bg-[#920738]/5 dark:hover:bg-[#d946a0]/10 transition-colors">
                            <td className="px-4 py-3 text-[#920738]/70 dark:text-white/70 transition-colors">{tidx + 1}</td>
                            <td className="px-4 py-3 font-mono text-sm font-medium text-[#920738] dark:text-white transition-colors">
                              {table.name}
                            </td>
                            <td className="px-4 py-3 font-semibold text-[#920738] dark:text-white transition-colors">
                              {table.records.toLocaleString()}
                            </td>
                            <td className="px-4 py-3">
                              <Badge variant="default">{table.percentage}%</Badge>
                            </td>
                            <td className="px-4 py-3">
                              <Badge
                                variant={
                                  table.category === 'Auditoría' ? 'info' :
                                  table.category === 'Principal' ? 'success' :
                                  table.category === 'Gestión' ? 'warning' :
                                  'default'
                                }
                              >
                                {table.category}
                              </Badge>
                            </td>
                            <td className="px-4 py-3 text-sm text-[#920738]/80 dark:text-white/80 transition-colors">{table.description}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </Card>

              {/* Tablas adicionales relevantes */}
              {db.otherRelevantTables && (
                <div className="mt-4">
                  <Card>
                    <div className="p-6">
                      <h3 className="text-lg font-semibold mb-4 text-[#920738] dark:text-white transition-colors">Otras Tablas Relevantes</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {db.otherRelevantTables.map((table, tidx) => (
                          <div key={tidx} className="flex justify-between items-center p-3 bg-[#920738]/5 dark:bg-white/5 rounded-lg transition-colors">
                            <div>
                              <div className="font-mono text-sm font-medium text-[#920738] dark:text-white transition-colors">
                                {table.name}
                              </div>
                              <div className="text-xs text-[#920738]/70 dark:text-white/70 mt-1 transition-colors">{table.description}</div>
                            </div>
                            <div className="text-sm font-semibold text-[#920738] dark:text-white transition-colors">
                              {table.records.toLocaleString()}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Card>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Gráficos de Comparación */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Comparación de Bases */}
          <Card>
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2 text-[#920738] dark:text-white transition-colors">{comparacionBD.titulo}</h3>
              <p className="text-sm text-[#920738]/80 dark:text-white/80 mb-4 transition-colors">
                Comparación visual de las métricas clave entre ambas bases de datos.
              </p>
              <BarChart
                data={comparacionBD.datos}
                xKey="metrica"
                bars={[
                  { key: 'vriunap_absmain', color: '#3b82f6', name: 'absmain' },
                  { key: 'vriunap_pilar3', color: '#10b981', name: 'pilar3' }
                ]}
                height={350}
              />
            </div>
          </Card>

          {/* Calidad de Datos */}
          <Card>
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2 text-[#920738] dark:text-white transition-colors">{calidadDatos.titulo}</h3>
              <p className="text-sm text-[#920738]/80 dark:text-white/80 mb-4 transition-colors">
                Análisis de calidad de datos principales. Verde: sin duplicados, Rojo: con duplicados.
              </p>
              <div className="space-y-4 mt-6">
                {calidadDatos.datos.map((item, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-[#920738] dark:text-white transition-colors">{item.entidad}</span>
                      <span className="text-sm text-[#920738]/70 dark:text-white/70 transition-colors">
                        {item.total.toLocaleString()} registros
                      </span>
                    </div>
                    <div className="w-full bg-[#920738]/10 dark:bg-white/10 rounded-full h-6 overflow-hidden transition-colors">
                      <div className="flex h-full">
                        <div
                          className="bg-accent-500 flex items-center justify-center text-xs text-white font-medium"
                          style={{ width: `${item.sinDuplicados}%` }}
                        >
                          {item.sinDuplicados > 10 && `${item.sinDuplicados.toFixed(2)}%`}
                        </div>
                        {item.duplicados > 0 && (
                          <div
                            className="bg-red-500 flex items-center justify-center text-xs text-white font-medium"
                            style={{ width: `${item.duplicados}%` }}
                          >
                            {item.duplicados > 1 && `${item.duplicados.toFixed(2)}%`}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Tabla de Entidades Principales */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-white dark:text-white mb-4 transition-colors">Entidades Principales del Sistema</h2>
          <Card>
            <div className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-[#920738]/20 dark:border-[#d946a0]/20">
                      <th className="px-4 py-3 text-left text-sm font-semibold text-[#920738] dark:text-white transition-colors">
                        Entidad
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-[#920738] dark:text-white transition-colors">
                        Base de Datos
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-[#920738] dark:text-white transition-colors">
                        Total
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-[#920738] dark:text-white transition-colors">
                        Únicos
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-[#920738] dark:text-white transition-colors">
                        Duplicados
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-[#920738] dark:text-white transition-colors">
                        % Duplicación
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-[#920738] dark:text-white transition-colors">
                        Estado
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {mainEntities.map((entity, idx) => (
                      <tr key={idx} className="border-b border-[#920738]/10 dark:border-[#d946a0]/10 hover:bg-[#920738]/5 dark:hover:bg-[#d946a0]/10 transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <span className="text-xl">
                              {entity.icon === 'user-check' ? '✓' :
                               entity.icon === 'users' ? '👥' :
                               entity.icon === 'file-text' ? '📄' :
                               '🏆'}
                            </span>
                            <span className="font-medium text-[#920738] dark:text-white transition-colors">{entity.entity}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-[#920738]/70 dark:text-white/70 transition-colors">
                          {entity.database}
                        </td>
                        <td className="px-4 py-3 font-semibold text-[#920738] dark:text-white transition-colors">
                          {entity.total.toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-[#920738]/80 dark:text-white/80 transition-colors">
                          {entity.unique.toLocaleString()}
                        </td>
                        <td className="px-4 py-3 font-semibold text-[#920738] dark:text-white transition-colors">
                          {entity.duplicates.toLocaleString()}
                        </td>
                        <td className="px-4 py-3">
                          {entity.duplicatePercentage ? (
                            <Badge variant="warning">{entity.duplicatePercentage}%</Badge>
                          ) : (
                            <Badge variant="success">0%</Badge>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <Badge
                            variant={entity.status === 'clean' ? 'success' : 'warning'}
                          >
                            {entity.status === 'clean' ? 'Limpio' : 'Revisar'}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Detalle de duplicados en tesistas */}
              <div className="mt-6 p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-700 transition-colors">
                <h4 className="font-semibold text-amber-900 dark:text-amber-300 mb-2 transition-colors">
                  Detalle de Duplicados en Tesistas
                </h4>
                <p className="text-sm text-amber-800 dark:text-amber-400 mb-3 transition-colors">
                  Se detectaron 519 tesistas duplicados (1.94% del total). Análisis:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-transparent dark:bg-secondary-800/30 p-3 rounded border border-amber-200 dark:border-amber-700 transition-colors">
                    <div className="text-xs text-amber-700 dark:text-amber-400 mb-1 transition-colors">DNIs Duplicados</div>
                    <div className="text-xl font-bold text-amber-900 dark:text-amber-300 transition-colors">
                      {mainEntities[1].duplicateDetails.totalDuplicatedDNIs}
                    </div>
                  </div>
                  <div className="bg-transparent dark:bg-secondary-800/30 p-3 rounded border border-amber-200 dark:border-amber-700 transition-colors">
                    <div className="text-xs text-amber-700 dark:text-amber-400 mb-1 transition-colors">Registrados 2 veces</div>
                    <div className="text-xl font-bold text-amber-900 dark:text-amber-300 transition-colors">
                      {mainEntities[1].duplicateDetails.registeredTwoTimes}
                    </div>
                  </div>
                  <div className="bg-transparent dark:bg-secondary-800/30 p-3 rounded border border-amber-200 dark:border-amber-700 transition-colors">
                    <div className="text-xs text-amber-700 dark:text-amber-400 mb-1 transition-colors">Registrados 3 veces</div>
                    <div className="text-xl font-bold text-amber-900 dark:text-amber-300 transition-colors">
                      {mainEntities[1].duplicateDetails.registeredThreeTimes}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Métricas del Sistema */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-white dark:text-white mb-4 transition-colors">Sistema de Auditoría</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <Card>
              <div className="p-4">
                <div className="text-xs text-[#920738]/70 dark:text-white/70 mb-1 transition-colors">Logins</div>
                <div className="text-lg font-bold text-[#920738] dark:text-white transition-colors">
                  {(systemMetrics.logsAndAudit.totalLogins / 1000000).toFixed(1)}M
                </div>
              </div>
            </Card>
            <Card>
              <div className="p-4">
                <div className="text-xs text-[#920738]/70 dark:text-white/70 mb-1 transition-colors">Correos</div>
                <div className="text-lg font-bold text-[#920738] dark:text-white transition-colors">
                  {(systemMetrics.logsAndAudit.totalEmails / 1000).toFixed(0)}K
                </div>
              </div>
            </Card>
            <Card>
              <div className="p-4">
                <div className="text-xs text-[#920738]/70 dark:text-white/70 mb-1 transition-colors">Log Trámites</div>
                <div className="text-lg font-bold text-[#920738] dark:text-white transition-colors">
                  {(systemMetrics.logsAndAudit.totalTramiteLog / 1000).toFixed(0)}K
                </div>
              </div>
            </Card>
            <Card>
              <div className="p-4">
                <div className="text-xs text-[#920738]/70 dark:text-white/70 mb-1 transition-colors">Correcciones</div>
                <div className="text-lg font-bold text-[#920738] dark:text-white transition-colors">
                  {(systemMetrics.logsAndAudit.totalCorrections / 1000).toFixed(0)}K
                </div>
              </div>
            </Card>
            <Card>
              <div className="p-4">
                <div className="text-xs text-[#920738]/70 dark:text-white/70 mb-1 transition-colors">Memorándums</div>
                <div className="text-lg font-bold text-[#920738] dark:text-white transition-colors">
                  {(systemMetrics.logsAndAudit.totalMemos / 1000).toFixed(1)}K
                </div>
              </div>
            </Card>
            <Card>
              <div className="p-4">
                <div className="text-xs text-[#920738]/70 dark:text-white/70 mb-1 transition-colors">Cambios Jurado</div>
                <div className="text-lg font-bold text-[#920738] dark:text-white transition-colors">
                  {(systemMetrics.logsAndAudit.totalJuryChanges / 1000).toFixed(1)}K
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DatabasesPage;
