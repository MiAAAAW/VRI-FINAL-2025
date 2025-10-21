import { Card, Badge, BarChart } from '@/components';
import pilarData from '@/data/pilar-official-data.json';

/**
 * DocentesPage - Ranking TOP 20 de Docentes PILAR
 *
 * Muestra el ranking de los 20 docentes con mayor participación en proyectos de tesis
 * en la Plataforma PILAR durante el periodo 2016-2025.
 */
const DocentesPage = () => {
  const top20Docentes = pilarData.top20Docentes;

  // Preparar datos para gráfico de barras
  const chartData = top20Docentes.map(d => ({
    docente: d.docente.split(',')[0] || d.docente.substring(0, 20),
    participaciones: d.participaciones
  }));

  return (
    <div className="min-h-screen bg-transparent transition-colors">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white dark:text-white mb-3 transition-colors">
            TOP 20 Docentes - Plataforma PILAR
          </h1>
          <p className="text-lg text-white/90 dark:text-white/90 max-w-3xl transition-colors">
            Ranking de los docentes con mayor participación en proyectos de tesis como asesores y jurados
            en la Universidad Nacional del Altiplano. Periodo 2016-2025.
          </p>
          <div className="mt-4 flex items-center gap-4 flex-wrap">
            <Badge variant="success">1,704 Docentes Registrados</Badge>
            <Badge variant="info">1,498 Docentes Participantes</Badge>
            <Badge variant="warning">34,129 Trámites Totales</Badge>
          </div>
        </div>

        {/* Gráfico de Participaciones */}
        <div className="mb-8">
          <Card>
            <div className="p-6">
              <h2 className="text-2xl font-semibold text-[#920738] dark:text-white mb-2 transition-colors">
                Participaciones en Proyectos de Tesis (TOP 20)
              </h2>
              <p className="text-[#920738]/80 dark:text-white/80 mb-6 transition-colors">
                Número de participaciones como asesor o jurado en proyectos de tesis
              </p>
              <BarChart
                data={chartData}
                xKey="docente"
                bars={[
                  { key: 'participaciones', color: '#a855f7', name: 'Participaciones' }
                ]}
                height={500}
              />
            </div>
          </Card>
        </div>

        {/* Tabla Ranking Detallado */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-white dark:text-white mb-4 transition-colors">
            Ranking Detallado de Docentes
          </h2>
          <Card>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-[#920738]/20 dark:border-[#d946a0]/20">
                    <th className="px-4 py-3 text-center text-sm font-semibold text-[#920738] dark:text-white transition-colors">
                      #
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#920738] dark:text-white transition-colors">
                      Docente
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#920738] dark:text-white transition-colors">
                      Facultad
                    </th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-[#920738] dark:text-white transition-colors">
                      Participaciones
                    </th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-[#920738] dark:text-white transition-colors">
                      Categoría
                    </th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-[#920738] dark:text-white transition-colors">
                      RENACYT
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {top20Docentes.map((docente) => (
                    <tr
                      key={docente.ranking}
                      className="border-b border-[#920738]/10 dark:border-[#d946a0]/10 hover:bg-[#920738]/5 dark:hover:bg-[#d946a0]/10 transition-colors"
                    >
                      <td className="px-4 py-4 text-center">
                        <div className="flex items-center justify-center">
                          {docente.ranking <= 3 ? (
                            <span className="text-2xl">
                              {docente.ranking === 1 ? '🥇' : docente.ranking === 2 ? '🥈' : '🥉'}
                            </span>
                          ) : (
                            <span className="font-bold text-[#920738] dark:text-white transition-colors">
                              {docente.ranking}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="font-semibold text-[#920738] dark:text-white transition-colors">
                          {docente.docente}
                        </div>
                        {docente.destacado && (
                          <Badge variant="success" className="mt-1">
                            {docente.destacado}
                          </Badge>
                        )}
                      </td>
                      <td className="px-4 py-4 text-sm text-[#920738]/80 dark:text-white/80 transition-colors">
                        {docente.facultad}
                      </td>
                      <td className="px-4 py-4 text-center">
                        <div className="flex flex-col items-center">
                          <span className="font-bold text-2xl text-[#a855f7] dark:text-[#c084fc]">
                            {docente.participaciones}
                          </span>
                          <div className="w-20 h-1.5 bg-[#920738]/20 dark:bg-white/20 rounded-full mt-1 overflow-hidden">
                            <div
                              className="h-full bg-[#a855f7] dark:bg-[#c084fc] rounded-full transition-all"
                              style={{ width: `${(docente.participaciones / 327) * 100}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span className="text-xs font-medium text-[#920738] dark:text-white bg-[#920738]/10 dark:bg-white/10 px-2 py-1 rounded transition-colors">
                          {docente.categoria}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-center">
                        {docente.renacyt ? (
                          <Badge variant="success">SÍ</Badge>
                        ) : (
                          <Badge variant="default">NO</Badge>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Insights y Análisis */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card>
            <div className="p-6">
              <div className="text-3xl mb-2">👑</div>
              <h3 className="text-lg font-semibold text-[#920738] dark:text-white mb-2 transition-colors">
                Líder Absoluto
              </h3>
              <p className="text-sm text-[#920738]/80 dark:text-white/80 transition-colors">
                <strong>HUAQUISTO CACERES, Samuel</strong> con 327 participaciones.
                Categoría Asociado TC | RENACYT | Ing. Civil y Arquitectura
              </p>
            </div>
          </Card>

          <Card>
            <div className="p-6">
              <div className="text-3xl mb-2">🏛️</div>
              <h3 className="text-lg font-semibold text-[#920738] dark:text-white mb-2 transition-colors">
                Facultad Dominante
              </h3>
              <p className="text-sm text-[#920738]/80 dark:text-white/80 transition-colors">
                <strong>Ing. Civil y Arquitectura</strong> tiene 11 docentes en el TOP 20,
                demostrando alto compromiso con la investigación.
              </p>
            </div>
          </Card>

          <Card>
            <div className="p-6">
              <div className="text-3xl mb-2">🔬</div>
              <h3 className="text-lg font-semibold text-[#920738] dark:text-white mb-2 transition-colors">
                RENACYT
              </h3>
              <p className="text-sm text-[#920738]/80 dark:text-white/80 transition-colors">
                Solo 1 docente del TOP 20 está registrado en RENACYT.
                Oportunidad de mejora en certificación científica.
              </p>
            </div>
          </Card>
        </div>

        {/* Estadísticas Adicionales */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-[#920738] dark:text-white mb-4 transition-colors">
                Distribución por Categoría Docente
              </h3>
              <div className="space-y-3">
                {Object.entries(
                  top20Docentes.reduce((acc, d) => {
                    acc[d.categoria] = (acc[d.categoria] || 0) + 1;
                    return acc;
                  }, {})
                )
                  .sort((a, b) => b[1] - a[1])
                  .map(([categoria, count]) => (
                    <div key={categoria} className="flex items-center justify-between">
                      <span className="text-sm text-[#920738] dark:text-white transition-colors">
                        {categoria}
                      </span>
                      <div className="flex items-center gap-2">
                        <div className="w-32 h-2 bg-[#920738]/20 dark:bg-white/20 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#ec4899] dark:bg-[#f472b6] rounded-full"
                            style={{ width: `${(count / 20) * 100}%` }}
                          />
                        </div>
                        <span className="text-sm font-semibold text-[#920738] dark:text-white w-8 text-right transition-colors">
                          {count}
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </Card>

          <Card>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-[#920738] dark:text-white mb-4 transition-colors">
                Distribución por Facultad (TOP 5)
              </h3>
              <div className="space-y-3">
                {Object.entries(
                  top20Docentes.reduce((acc, d) => {
                    acc[d.facultad] = (acc[d.facultad] || 0) + 1;
                    return acc;
                  }, {})
                )
                  .sort((a, b) => b[1] - a[1])
                  .slice(0, 5)
                  .map(([facultad, count]) => (
                    <div key={facultad} className="flex items-center justify-between">
                      <span className="text-sm text-[#920738] dark:text-white transition-colors">
                        {facultad.length > 30 ? facultad.substring(0, 30) + '...' : facultad}
                      </span>
                      <div className="flex items-center gap-2">
                        <div className="w-32 h-2 bg-[#920738]/20 dark:bg-white/20 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#8b5cf6] dark:bg-[#a855f7] rounded-full"
                            style={{ width: `${(count / 20) * 100}%` }}
                          />
                        </div>
                        <span className="text-sm font-semibold text-[#920738] dark:text-white w-8 text-right transition-colors">
                          {count}
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Footer Info */}
        <div className="mt-8 p-6 bg-white/10 dark:bg-white/5 rounded-lg border border-white/20 dark:border-white/10 transition-colors">
          <div className="flex items-start gap-3">
            <div className="text-white dark:text-white text-2xl">👨‍🏫</div>
            <div>
              <h3 className="font-semibold text-white dark:text-white mb-2 transition-colors">
                Ranking de Docentes - Plataforma PILAR
              </h3>
              <p className="text-sm text-white/90 dark:text-white/90 mb-2 transition-colors">
                Análisis basado en {top20Docentes.reduce((sum, d) => sum + d.participaciones, 0).toLocaleString()} participaciones
                del TOP 20. Los 1,498 docentes participantes han contribuido en 34,129 trámites durante el periodo 2016-2025,
                formando a 10,943 graduados en la Universidad Nacional del Altiplano.
              </p>
              <p className="text-sm text-white/80 dark:text-white/80 transition-colors">
                Fuente: Plataforma PILAR (vriunap_absmain, vriunap_pilar3) |
                Vicerrectorado de Investigación - UNAP |
                Última actualización: 14 de Octubre, 2025
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocentesPage;
