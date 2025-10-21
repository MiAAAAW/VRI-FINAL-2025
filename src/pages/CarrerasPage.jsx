import { Card, Badge, BarChart } from '@/components';
import pilarData from '@/data/pilar-official-data.json';

/**
 * CarrerasPage - Ranking TOP 15 de Carreras PILAR
 *
 * Muestra el ranking de las 15 carreras con mayor producción de tesis
 * en la Plataforma PILAR durante el periodo 2016-2025.
 */
const CarrerasPage = () => {
  const top15Carreras = pilarData.top15Carreras;

  // Preparar datos para gráfico de barras
  const chartData = top15Carreras.map(c => ({
    carrera: c.carrera.length > 25 ? c.carrera.substring(0, 25) + '...' : c.carrera,
    sustentadas: c.sustentadas,
    tramites: c.tramites,
    tesistas: c.tesistas
  }));

  return (
    <div className="min-h-screen bg-transparent transition-colors">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white dark:text-white mb-3 transition-colors">
            TOP 15 Carreras - Plataforma PILAR
          </h1>
          <p className="text-lg text-white/90 dark:text-white/90 max-w-3xl transition-colors">
            Ranking de las carreras con mayor producción de tesis sustentadas en la Universidad Nacional del Altiplano.
            Periodo 2016-2025 | Plataforma de Investigación Universitaria Integrada a la Labor Académica con Responsabilidad.
          </p>
          <div className="mt-4 flex items-center gap-4 flex-wrap">
            <Badge variant="success">35 Carreras Activas</Badge>
            <Badge variant="info">19 Facultades</Badge>
            <Badge variant="warning">9,574 Tesis Sustentadas</Badge>
          </div>
        </div>

        {/* Gráfico de Tesis Sustentadas */}
        <div className="mb-8">
          <Card>
            <div className="p-6">
              <h2 className="text-2xl font-semibold text-[#920738] dark:text-white mb-2 transition-colors">
                Tesis Sustentadas por Carrera (TOP 15)
              </h2>
              <p className="text-[#920738]/80 dark:text-white/80 mb-6 transition-colors">
                Comparación de la producción de tesis entre las 15 carreras más productivas de la UNAP
              </p>
              <BarChart
                data={chartData}
                xKey="carrera"
                bars={[
                  { key: 'sustentadas', color: '#ec4899', name: 'Tesis Sustentadas' }
                ]}
                height={500}
              />
            </div>
          </Card>
        </div>

        {/* Tabla Ranking Detallado */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-white dark:text-white mb-4 transition-colors">
            Ranking Detallado de Carreras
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
                      Carrera Profesional
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#920738] dark:text-white transition-colors">
                      Facultad
                    </th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-[#920738] dark:text-white transition-colors">
                      Trámites
                    </th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-[#920738] dark:text-white transition-colors">
                      Sustentadas
                    </th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-[#920738] dark:text-white transition-colors">
                      Tesistas
                    </th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-[#920738] dark:text-white transition-colors">
                      Tasa Éxito
                    </th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-[#920738] dark:text-white transition-colors">
                      Estado
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {top15Carreras.map((carrera) => (
                    <tr
                      key={carrera.ranking}
                      className="border-b border-[#920738]/10 dark:border-[#d946a0]/10 hover:bg-[#920738]/5 dark:hover:bg-[#d946a0]/10 transition-colors"
                    >
                      <td className="px-4 py-4 text-center">
                        <div className="flex items-center justify-center">
                          {carrera.ranking <= 3 ? (
                            <span className="text-2xl">
                              {carrera.ranking === 1 ? '🥇' : carrera.ranking === 2 ? '🥈' : '🥉'}
                            </span>
                          ) : (
                            <span className="font-bold text-[#920738] dark:text-white transition-colors">
                              {carrera.ranking}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="font-semibold text-[#920738] dark:text-white transition-colors">
                          {carrera.carrera}
                        </div>
                        {carrera.destacado && (
                          <Badge variant="success" className="mt-1">
                            {carrera.destacado}
                          </Badge>
                        )}
                      </td>
                      <td className="px-4 py-4 text-sm text-[#920738]/80 dark:text-white/80 transition-colors">
                        {carrera.facultad}
                      </td>
                      <td className="px-4 py-4 text-center font-medium text-[#920738] dark:text-white transition-colors">
                        {carrera.tramites.toLocaleString()}
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span className="font-bold text-[#ec4899] dark:text-[#f472b6]">
                          {carrera.sustentadas.toLocaleString()}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-center font-medium text-[#920738] dark:text-white transition-colors">
                        {carrera.tesistas.toLocaleString()}
                      </td>
                      <td className="px-4 py-4 text-center">
                        <div className="flex flex-col items-center">
                          <span className="font-semibold text-[#920738] dark:text-white transition-colors">
                            {carrera.tasaExito.toFixed(1)}%
                          </span>
                          <div className="w-16 h-1.5 bg-[#920738]/20 dark:bg-white/20 rounded-full mt-1 overflow-hidden">
                            <div
                              className="h-full bg-[#ec4899] dark:bg-[#f472b6] rounded-full transition-all"
                              style={{ width: `${Math.min(carrera.tasaExito, 100)}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-center">
                        {carrera.tasaExito > 40 ? (
                          <Badge variant="success">Excelente</Badge>
                        ) : carrera.tasaExito > 30 ? (
                          <Badge variant="info">Bueno</Badge>
                        ) : carrera.tasaExito > 20 ? (
                          <Badge variant="warning">Regular</Badge>
                        ) : (
                          <Badge variant="error">Bajo</Badge>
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
              <div className="text-3xl mb-2">🏆</div>
              <h3 className="text-lg font-semibold text-[#920738] dark:text-white mb-2 transition-colors">
                Líder: Educación Secundaria
              </h3>
              <p className="text-sm text-[#920738]/80 dark:text-white/80 transition-colors">
                761 tesis sustentadas, 2,849 trámites totales, 1,640 tesistas involucrados.
                Tasa de éxito: 26.71%
              </p>
            </div>
          </Card>

          <Card>
            <div className="p-6">
              <div className="text-3xl mb-2">⚡</div>
              <h3 className="text-lg font-semibold text-[#920738] dark:text-white mb-2 transition-colors">
                Mejor Tasa: Odontología
              </h3>
              <p className="text-sm text-[#920738]/80 dark:text-white/80 transition-colors">
                44.13% de tasa de éxito (301 tesis sustentadas de 682 trámites).
                La carrera más eficiente del TOP 15.
              </p>
            </div>
          </Card>

          <Card>
            <div className="p-6">
              <div className="text-3xl mb-2">📊</div>
              <h3 className="text-lg font-semibold text-[#920738] dark:text-white mb-2 transition-colors">
                Promedio TOP 15
              </h3>
              <p className="text-sm text-[#920738]/80 dark:text-white/80 transition-colors">
                408 tesis sustentadas promedio | 31.56% tasa de éxito promedio |
                70.3% de todas las tesis provienen del TOP 15
              </p>
            </div>
          </Card>
        </div>

        {/* Footer Info */}
        <div className="mt-8 p-6 bg-white/10 dark:bg-white/5 rounded-lg border border-white/20 dark:border-white/10 transition-colors">
          <div className="flex items-start gap-3">
            <div className="text-white dark:text-white text-2xl">🎓</div>
            <div>
              <h3 className="font-semibold text-white dark:text-white mb-2 transition-colors">
                Ranking de Carreras - Plataforma PILAR
              </h3>
              <p className="text-sm text-white/90 dark:text-white/90 mb-2 transition-colors">
                Análisis basado en {top15Carreras.reduce((sum, c) => sum + c.sustentadas, 0).toLocaleString()} tesis sustentadas
                del TOP 15, representando el 70.3% de la producción total de la UNAP.
                Las 35 carreras activas de la universidad han gestionado 34,129 trámites durante el periodo 2016-2025.
              </p>
              <p className="text-sm text-white/80 dark:text-white/80 transition-colors">
                Fuente: Plataforma PILAR (vriunap_pilar3) |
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

export default CarrerasPage;
