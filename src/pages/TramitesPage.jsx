import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, KPICard, BarChart, PieChart, LineChart } from '@/components';
import carrerasData from '@/data/carreras-completo.json';
import { cn } from '@/lib/utils';

/**
 * TramitesPage - Análisis Completo de Carreras
 *
 * Análisis detallado de las 35 carreras profesionales en PILAR (2016-2025)
 */
const TramitesPage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Datos de todas las carreras
  const todasCarreras = carrerasData.todasLasCarreras;
  const metadatos = carrerasData.metadatos;

  // Datos de modalidades (individuales vs duales)
  const modalidadesData = {
    individuales: 29914,
    duales: 4215,
    total_tesistas: 20503
  };

  // Evolución anual con detalles
  const evolucionAnual = [
    { año: 2016, tramites: 1581, duales: 203, individuales: 1378 },
    { año: 2017, tramites: 2673, duales: 268, individuales: 2405 },
    { año: 2018, tramites: 3101, duales: 336, individuales: 2765 },
    { año: 2019, tramites: 3933, duales: 449, individuales: 3484 },
    { año: 2020, tramites: 2084, duales: 223, individuales: 1861 },
    { año: 2021, tramites: 2685, duales: 280, individuales: 2405 },
    { año: 2022, tramites: 4197, duales: 556, individuales: 3641 },
    { año: 2023, tramites: 5411, duales: 763, individuales: 4648 },
    { año: 2024, tramites: 5357, duales: 715, individuales: 4642 },
    { año: 2025, tramites: 3107, duales: 422, individuales: 2685 }
  ];

  // Top 10 carreras por trámites
  const top10Tramites = [...todasCarreras]
    .sort((a, b) => b.tramites - a.tramites)
    .slice(0, 10)
    .map(c => ({
      name: c.nombre.length > 25 ? c.nombre.substring(0, 25) + '...' : c.nombre,
      tramites: c.tramites
    }));

  // Top 10 carreras por tasa de completado
  const top10Tasa = [...todasCarreras]
    .sort((a, b) => b.tasa - a.tasa)
    .slice(0, 10)
    .map(c => ({
      name: c.nombre.length > 25 ? c.nombre.substring(0, 25) + '...' : c.nombre,
      tasa: c.tasa
    }));

  // KPIs generales de carreras
  const carrerasKPIs = [
    {
      id: 'total-carreras',
      titulo: 'Total Carreras Profesionales',
      valor: metadatos.total_carreras,
      icono: 'graduation-cap',
      color: '#3b82f6'
    },
    {
      id: 'total-tesistas',
      titulo: 'Total Tesistas Únicos',
      valor: modalidadesData.total_tesistas.toLocaleString(),
      tendencia: 'up',
      icono: 'users',
      color: '#06b6d4'
    },
    {
      id: 'tasa-promedio',
      titulo: 'Tasa Promedio de Éxito',
      valor: `${metadatos.tasa_promedio_exito}%`,
      tendencia: 'stable',
      icono: 'trending-up',
      color: '#10b981'
    },
    {
      id: 'carrera-mas-tramites',
      titulo: 'Carrera Líder en Trámites',
      valor: todasCarreras[0].tramites.toLocaleString(),
      descripcion: todasCarreras[0].nombre,
      tendencia: 'up',
      icono: 'award',
      color: '#f59e0b'
    }
  ];

  // KPIs de modalidades
  const modalidadesKPIs = [
    {
      id: 'tesis-individuales',
      titulo: 'Tesis Individuales',
      valor: modalidadesData.individuales.toLocaleString(),
      descripcion: '87.65% del total de trámites',
      icono: 'user',
      color: '#8b5cf6'
    },
    {
      id: 'tesis-duales',
      titulo: 'Tesis Duales',
      valor: modalidadesData.duales.toLocaleString(),
      descripcion: '12.35% del total de trámites',
      tendencia: 'up',
      icono: 'users',
      color: '#ec4899'
    },
    {
      id: 'total-tesistas',
      titulo: 'Total Tesistas Participantes',
      valor: modalidadesData.total_tesistas.toLocaleString(),
      tendencia: 'up',
      icono: 'users',
      color: '#06b6d4'
    },
    {
      id: 'año-pico-duales',
      titulo: 'Año Récord Tesis Duales',
      valor: 2023,
      descripcion: '763 tesis duales registradas',
      tendencia: 'up',
      icono: 'trending-up',
      color: '#f59e0b'
    }
  ];

  // Total de slides
  const totalSlides = 5;

  // Navegación
  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, []);

  const goToSlide = useCallback((index) => {
    setCurrentSlide(index);
  }, []);

  // Navegación con teclado
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [prevSlide, nextSlide]);

  // Definición de slides
  const slides = [
    // SLIDE 1: Resumen General de Carreras
    {
      title: 'Análisis de Carreras - Vista General',
      content: (
        <div className="flex items-center justify-center min-h-[600px]">
          <div className="w-full max-w-7xl space-y-5 px-4">
            {/* KPIs principales */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {carrerasKPIs.map((kpi) => (
                <KPICard key={kpi.id} kpi={kpi} />
              ))}
            </div>

            {/* Gráficos lado a lado */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Top 10 por Trámites */}
              <Card>
                <div className="p-5">
                  <h3 className="text-xl font-semibold mb-2 text-[#920738] dark:text-white transition-colors">
                    Top 10 Carreras - Mayor Volumen
                  </h3>
                  <p className="text-sm text-[#920738]/80 dark:text-white/80 mb-4 transition-colors">
                    Carreras con más trámites de tesis procesados
                  </p>
                  <BarChart
                    data={top10Tramites}
                    xKey="name"
                    bars={[
                      { key: 'tramites', color: '#ec4899', name: 'Trámites' }
                    ]}
                    height={320}
                  />
                </div>
              </Card>

              {/* Top 10 por Tasa */}
              <Card>
                <div className="p-5">
                  <h3 className="text-xl font-semibold mb-2 text-[#920738] dark:text-white transition-colors">
                    Top 10 Carreras - Mejor Tasa
                  </h3>
                  <p className="text-sm text-[#920738]/80 dark:text-white/80 mb-4 transition-colors">
                    Carreras con mayor porcentaje de completado
                  </p>
                  <BarChart
                    data={top10Tasa}
                    xKey="name"
                    bars={[
                      { key: 'tasa', color: '#10b981', name: 'Tasa (%)' }
                    ]}
                    height={320}
                  />
                </div>
              </Card>
            </div>

            {/* Resumen estadístico */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 text-center">
                  <p className="text-sm text-blue-900 dark:text-blue-300 mb-1">Total Trámites</p>
                  <p className="text-3xl font-bold text-blue-700 dark:text-blue-400">{metadatos.total_tramites.toLocaleString()}</p>
                </div>
              </Card>
              <Card>
                <div className="p-4 bg-green-50 dark:bg-green-900/20 text-center">
                  <p className="text-sm text-green-900 dark:text-green-300 mb-1">Trámites Completados</p>
                  <p className="text-3xl font-bold text-green-700 dark:text-green-400">{metadatos.total_completados.toLocaleString()}</p>
                </div>
              </Card>
              <Card>
                <div className="p-4 bg-purple-50 dark:bg-purple-900/20 text-center">
                  <p className="text-sm text-purple-900 dark:text-purple-300 mb-1">Tasa Promedio Éxito</p>
                  <p className="text-3xl font-bold text-purple-700 dark:text-purple-400">{metadatos.tasa_promedio_exito}%</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      )
    },

    // SLIDE 2: Modalidades de Tesis (Individuales vs Duales)
    {
      title: 'Modalidades de Tesis',
      content: (
        <div className="flex items-center justify-center min-h-[600px]">
          <div className="w-full max-w-7xl space-y-5 px-4">
            {/* KPIs de modalidades */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {modalidadesKPIs.map((kpi) => (
                <KPICard key={kpi.id} kpi={kpi} />
              ))}
            </div>

            {/* Gráficos de modalidades */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Pie Chart de distribución */}
              <Card>
                <div className="p-5">
                  <h3 className="text-xl font-semibold mb-2 text-[#920738] dark:text-white transition-colors text-center">
                    Distribución por Modalidad
                  </h3>
                  <p className="text-sm text-[#920738]/80 dark:text-white/80 mb-4 transition-colors text-center">
                    87.65% individuales vs 12.35% duales
                  </p>
                  <PieChart
                    data={[
                      { name: 'Tesis Individuales', value: modalidadesData.individuales, color: '#8b5cf6' },
                      { name: 'Tesis Duales', value: modalidadesData.duales, color: '#ec4899' }
                    ]}
                    nameKey="name"
                    valueKey="value"
                    height={320}
                  />
                </div>
              </Card>

              {/* Line Chart de evolución */}
              <Card>
                <div className="p-5">
                  <h3 className="text-xl font-semibold mb-2 text-[#920738] dark:text-white transition-colors">
                    Evolución Anual por Modalidad
                  </h3>
                  <p className="text-sm text-[#920738]/80 dark:text-white/80 mb-4 transition-colors">
                    Tendencia de tesis individuales vs duales (2016-2025)
                  </p>
                  <LineChart
                    data={evolucionAnual}
                    xKey="año"
                    lines={[
                      { key: 'individuales', color: '#8b5cf6', name: 'Individuales' },
                      { key: 'duales', color: '#ec4899', name: 'Duales' }
                    ]}
                    height={320}
                  />
                </div>
              </Card>
            </div>

            {/* Análisis estadístico */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <div className="p-4 bg-purple-50 dark:bg-purple-900/20 border-l-4 border-purple-500 dark:border-purple-700">
                  <div className="flex items-start gap-2">
                    <span className="text-2xl">👤</span>
                    <div className="flex-1">
                      <h4 className="font-semibold text-purple-900 dark:text-purple-300 mb-1 transition-colors">
                        Tesis Individuales
                      </h4>
                      <p className="text-xs text-purple-800 dark:text-purple-400 transition-colors">
                        87.65% del total ({modalidadesData.individuales.toLocaleString()} trámites). Modalidad predominante en la UNAP.
                      </p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card>
                <div className="p-4 bg-pink-50 dark:bg-pink-900/20 border-l-4 border-pink-500 dark:border-pink-700">
                  <div className="flex items-start gap-2">
                    <span className="text-2xl">👥</span>
                    <div className="flex-1">
                      <h4 className="font-semibold text-pink-900 dark:text-pink-300 mb-1 transition-colors">
                        Tesis Duales
                      </h4>
                      <p className="text-xs text-pink-800 dark:text-pink-400 transition-colors">
                        12.35% del total ({modalidadesData.duales.toLocaleString()} trámites). Involucra a {(modalidadesData.duales * 2).toLocaleString()} tesistas.
                      </p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card>
                <div className="p-4 bg-cyan-50 dark:bg-cyan-900/20 border-l-4 border-cyan-500 dark:border-cyan-700">
                  <div className="flex items-start gap-2">
                    <span className="text-2xl">📈</span>
                    <div className="flex-1">
                      <h4 className="font-semibold text-cyan-900 dark:text-cyan-300 mb-1 transition-colors">
                        Tendencia
                      </h4>
                      <p className="text-xs text-cyan-800 dark:text-cyan-400 transition-colors">
                        Crecimiento sostenido en ambas modalidades desde 2020. Pico en 2023 con 763 tesis duales.
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      )
    },

    // SLIDE 3: Tabla Completa de Todas las Carreras
    {
      title: 'Listado Completo de Carreras',
      content: (
        <div className="flex items-center justify-center min-h-[600px]">
          <div className="w-full max-w-7xl px-4">
            <div className="mb-4">
              <h2 className="text-2xl font-semibold text-white dark:text-white mb-2 transition-colors">
                Ranking Detallado de Carreras
              </h2>
              <p className="text-white/90 dark:text-white/90 transition-colors">
                {metadatos.total_carreras} carreras profesionales • {metadatos.total_tramites.toLocaleString()} trámites totales • Período {metadatos.periodo}
              </p>
            </div>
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
                        Completados
                      </th>
                      <th className="px-4 py-3 text-center text-sm font-semibold text-[#920738] dark:text-white transition-colors">
                        Tasa Éxito
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {todasCarreras.map((carrera, idx) => (
                      <tr
                        key={carrera.id}
                        className="border-b border-[#920738]/10 dark:border-[#d946a0]/10 hover:bg-[#920738]/5 dark:hover:bg-[#d946a0]/10 transition-colors"
                      >
                        <td className="px-4 py-4 text-center">
                          <div className="flex items-center justify-center">
                            {idx < 3 ? (
                              <span className="text-2xl">
                                {idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉'}
                              </span>
                            ) : (
                              <span className="font-bold text-[#920738] dark:text-white transition-colors">
                                {idx + 1}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="font-semibold text-[#920738] dark:text-white transition-colors">
                            {carrera.nombre}
                          </div>
                        </td>
                        <td className="px-4 py-4 text-sm text-[#920738]/80 dark:text-white/80 transition-colors">
                          {carrera.facultad}
                        </td>
                        <td className="px-4 py-4 text-center font-medium text-[#920738] dark:text-white transition-colors">
                          {carrera.tramites.toLocaleString()}
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className="font-bold text-[#ec4899] dark:text-[#f472b6]">
                            {carrera.completados.toLocaleString()}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <div className="flex flex-col items-center">
                            <span className="font-semibold text-[#920738] dark:text-white transition-colors">
                              {carrera.tasa}%
                            </span>
                            <div className="w-16 h-1.5 bg-[#920738]/20 dark:bg-white/20 rounded-full mt-1 overflow-hidden">
                              <div
                                className="h-full bg-[#ec4899] dark:bg-[#f472b6] rounded-full transition-all"
                                style={{ width: `${Math.min(carrera.tasa, 100)}%` }}
                              />
                            </div>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </div>
      )
    },

    // SLIDE 4: Análisis Anual y Distribución
    {
      title: 'Análisis Anual y Distribución',
      content: (
        <div className="flex items-center justify-center min-h-[600px]">
          <div className="w-full max-w-7xl space-y-5 px-4">
            {/* Gráficos principales */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Bar Chart - Evolución de trámites */}
              <Card>
                <div className="p-5">
                  <h3 className="text-xl font-semibold mb-3 text-[#920738] dark:text-white transition-colors">
                    Evolución Anual de Trámites
                  </h3>
                  <p className="text-sm text-[#920738]/80 dark:text-white/80 mb-4 transition-colors">
                    Tendencia de trámites totales (2016-2025)
                  </p>
                  <BarChart
                    data={evolucionAnual}
                    xKey="año"
                    bars={[
                      { key: 'tramites', color: '#3b82f6', name: 'Trámites' }
                    ]}
                    height={380}
                  />
                </div>
              </Card>

              {/* Distribución por rangos de tasa */}
              <Card>
                <div className="p-5">
                  <h3 className="text-xl font-semibold mb-3 text-[#920738] dark:text-white transition-colors text-center">
                    Distribución de Carreras por Tasa
                  </h3>
                  <p className="text-sm text-[#920738]/80 dark:text-white/80 mb-4 transition-colors text-center">
                    Agrupación de {metadatos.total_carreras} carreras según su tasa de completado
                  </p>
                  <PieChart
                    data={[
                      {
                        name: 'Tasa ≥45%',
                        value: todasCarreras.filter(c => c.tasa >= 45).length,
                        color: '#10b981'
                      },
                      {
                        name: 'Tasa 35-44%',
                        value: todasCarreras.filter(c => c.tasa >= 35 && c.tasa < 45).length,
                        color: '#f59e0b'
                      },
                      {
                        name: 'Tasa <35%',
                        value: todasCarreras.filter(c => c.tasa < 35).length,
                        color: '#ef4444'
                      }
                    ]}
                    nameKey="name"
                    valueKey="value"
                    height={380}
                  />
                </div>
              </Card>
            </div>

            {/* Resumen estadístico por rangos de tasa */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <div className="p-5 bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-bold text-green-900 dark:text-green-300 transition-colors">
                      Tasa ≥45%
                    </h4>
                    <span className="text-3xl">📊</span>
                  </div>
                  <p className="text-4xl font-bold text-green-700 dark:text-green-400 mb-2">
                    {todasCarreras.filter(c => c.tasa >= 45).length}
                  </p>
                  <p className="text-sm text-green-600 dark:text-green-500 font-medium">
                    {((todasCarreras.filter(c => c.tasa >= 45).length / metadatos.total_carreras) * 100).toFixed(1)}% de las carreras
                  </p>
                  <p className="text-xs text-green-700 dark:text-green-500 mt-2">
                    {todasCarreras.filter(c => c.tasa >= 45).reduce((sum, c) => sum + c.tramites, 0).toLocaleString()} trámites totales
                  </p>
                </div>
              </Card>

              <Card>
                <div className="p-5 bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-bold text-yellow-900 dark:text-yellow-300 transition-colors">
                      Tasa 35-44%
                    </h4>
                    <span className="text-3xl">📊</span>
                  </div>
                  <p className="text-4xl font-bold text-yellow-700 dark:text-yellow-400 mb-2">
                    {todasCarreras.filter(c => c.tasa >= 35 && c.tasa < 45).length}
                  </p>
                  <p className="text-sm text-yellow-600 dark:text-yellow-500 font-medium">
                    {((todasCarreras.filter(c => c.tasa >= 35 && c.tasa < 45).length / metadatos.total_carreras) * 100).toFixed(1)}% de las carreras
                  </p>
                  <p className="text-xs text-yellow-700 dark:text-yellow-500 mt-2">
                    {todasCarreras.filter(c => c.tasa >= 35 && c.tasa < 45).reduce((sum, c) => sum + c.tramites, 0).toLocaleString()} trámites totales
                  </p>
                </div>
              </Card>

              <Card>
                <div className="p-5 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-bold text-red-900 dark:text-red-300 transition-colors">
                      Tasa &lt;35%
                    </h4>
                    <span className="text-3xl">📊</span>
                  </div>
                  <p className="text-4xl font-bold text-red-700 dark:text-red-400 mb-2">
                    {todasCarreras.filter(c => c.tasa < 35).length}
                  </p>
                  <p className="text-sm text-red-600 dark:text-red-500 font-medium">
                    {((todasCarreras.filter(c => c.tasa < 35).length / metadatos.total_carreras) * 100).toFixed(1)}% de las carreras
                  </p>
                  <p className="text-xs text-red-700 dark:text-red-500 mt-2">
                    {todasCarreras.filter(c => c.tasa < 35).reduce((sum, c) => sum + c.tramites, 0).toLocaleString()} trámites totales
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      )
    },

    // SLIDE 5: Conclusiones y Datos Finales
    {
      title: 'Conclusiones Generales',
      content: (
        <div className="flex items-center justify-center min-h-[600px]">
          <div className="w-full max-w-7xl space-y-5 px-4">
            {/* Highlights principales */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <div className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20">
                  <h3 className="text-xl font-bold text-[#920738] dark:text-white mb-4">🎓 Carreras Destacadas</h3>
                  <div className="space-y-3">
                    <div className="p-3 bg-white/70 dark:bg-white/10 rounded-lg">
                      <p className="text-sm text-[#920738]/80 dark:text-white/80 mb-1">Mayor Volumen</p>
                      <p className="font-bold text-[#920738] dark:text-white">{todasCarreras[0].nombre}</p>
                      <p className="text-xs text-[#920738]/70 dark:text-white/70">{todasCarreras[0].tramites.toLocaleString()} trámites</p>
                    </div>
                    <div className="p-3 bg-white/70 dark:bg-white/10 rounded-lg">
                      <p className="text-sm text-[#920738]/80 dark:text-white/80 mb-1">Mejor Tasa de Éxito</p>
                      <p className="font-bold text-[#920738] dark:text-white">{[...todasCarreras].sort((a, b) => b.tasa - a.tasa)[0].nombre}</p>
                      <p className="text-xs text-[#920738]/70 dark:text-white/70">{[...todasCarreras].sort((a, b) => b.tasa - a.tasa)[0].tasa}% completado</p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card>
                <div className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
                  <h3 className="text-xl font-bold text-[#920738] dark:text-white mb-4">📊 Estadísticas Globales</h3>
                  <div className="space-y-3">
                    <div className="p-3 bg-white/70 dark:bg-white/10 rounded-lg">
                      <p className="text-sm text-[#920738]/80 dark:text-white/80 mb-1">Cobertura Total</p>
                      <p className="font-bold text-[#920738] dark:text-white">{metadatos.total_carreras} carreras activas</p>
                      <p className="text-xs text-[#920738]/70 dark:text-white/70">100% de carreras profesionales UNAP</p>
                    </div>
                    <div className="p-3 bg-white/70 dark:bg-white/10 rounded-lg">
                      <p className="text-sm text-[#920738]/80 dark:text-white/80 mb-1">Participación de Tesistas</p>
                      <p className="font-bold text-[#920738] dark:text-white">{modalidadesData.total_tesistas.toLocaleString()} tesistas únicos</p>
                      <p className="text-xs text-[#920738]/70 dark:text-white/70">En {metadatos.total_tramites.toLocaleString()} trámites registrados</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Métricas de desempeño */}
            <Card>
              <div className="p-6 bg-gradient-to-r from-green-50 via-blue-50 to-purple-50 dark:from-green-900/20 dark:via-blue-900/20 dark:to-purple-900/20">
                <h3 className="text-xl font-bold text-[#920738] dark:text-white mb-4 text-center">🎯 Indicadores Clave de Desempeño</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-blue-700 dark:text-blue-400">{metadatos.tasa_promedio_exito}%</p>
                    <p className="text-sm text-[#920738]/80 dark:text-white/80 mt-2">Tasa Promedio</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl font-bold text-green-700 dark:text-green-400">{metadatos.total_completados.toLocaleString()}</p>
                    <p className="text-sm text-[#920738]/80 dark:text-white/80 mt-2">Completados</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl font-bold text-purple-700 dark:text-purple-400">87.65%</p>
                    <p className="text-sm text-[#920738]/80 dark:text-white/80 mt-2">Individuales</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl font-bold text-pink-700 dark:text-pink-400">12.35%</p>
                    <p className="text-sm text-[#920738]/80 dark:text-white/80 mt-2">Duales</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Footer */}
            <div className="p-5 bg-white/10 dark:bg-white/5 rounded-lg border-2 border-[#920738]/30 dark:border-[#d946a0]/30 transition-colors">
              <div className="text-center">
                <p className="text-lg font-bold text-white dark:text-white transition-colors mb-2">
                  Plataforma PILAR - Análisis Completo de Carreras
                </p>
                <p className="text-sm text-white/90 dark:text-white/90 transition-colors">
                  {metadatos.total_carreras} Carreras • {metadatos.total_tramites.toLocaleString()} Trámites • {modalidadesData.total_tesistas.toLocaleString()} Tesistas • Período {metadatos.periodo}
                </p>
                <p className="text-xs text-white/70 dark:text-white/70 transition-colors mt-2">
                  Vicerrectorado de Investigación - Universidad Nacional de la Amazonía Peruana
                </p>
              </div>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-transparent transition-colors">
      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* Contador de Slides */}
        <div className="flex justify-end mb-4">
          <div className="bg-[#920738] dark:bg-[#920738] text-white px-4 py-2 rounded-full font-bold text-lg shadow-lg">
            {currentSlide + 1} / {totalSlides}
          </div>
        </div>

        {/* Contenido del Slide Activo */}
        <div className="relative">
          {/* Botón Anterior */}
          {currentSlide > 0 && (
            <button
              onClick={prevSlide}
              className="fixed left-4 top-1/2 -translate-y-1/2 z-50 bg-[#920738] dark:bg-[#920738] text-white p-4 rounded-r-xl shadow-2xl hover:bg-[#a91d5a] dark:hover:bg-[#a91d5a] transition-all hover:scale-110"
            >
              <ChevronLeft className="w-8 h-8" strokeWidth={3} />
            </button>
          )}

          {/* Botón Siguiente */}
          {currentSlide < totalSlides - 1 && (
            <button
              onClick={nextSlide}
              className="fixed right-4 top-1/2 -translate-y-1/2 z-50 bg-[#920738] dark:bg-[#920738] text-white p-4 rounded-l-xl shadow-2xl hover:bg-[#a91d5a] dark:hover:bg-[#a91d5a] transition-all hover:scale-110"
            >
              <ChevronRight className="w-8 h-8" strokeWidth={3} />
            </button>
          )}

          {/* Slide Content */}
          <div className="transition-opacity duration-500">
            {slides[currentSlide].content}
          </div>
        </div>

        {/* Indicadores de Posición (Dots) */}
        <div className="flex justify-center gap-3 mt-8">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={cn(
                'h-3 rounded-full transition-all duration-300',
                currentSlide === index
                  ? 'w-12 bg-[#920738] dark:bg-[#d946a0]'
                  : 'w-3 bg-[#920738]/30 dark:bg-[#d946a0]/30 hover:bg-[#920738]/50 dark:hover:bg-[#d946a0]/50'
              )}
              aria-label={`Ir al slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TramitesPage;
