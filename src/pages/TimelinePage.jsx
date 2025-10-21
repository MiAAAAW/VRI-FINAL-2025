import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, KPICard, Badge, LineChart, BarChart, AreaChart } from '@/components';
import kpisData from '@/data/kpis.json';
import chartsData from '@/data/charts-data.json';
import metadataInfo from '@/data/metadata.json';
import { cn } from '@/lib/utils';

/**
 * TimelinePage - Línea Temporal del Plataforma PILAR con Sistema de Slider
 *
 * Visualización cronológica de la evolución del Plataforma PILAR-UNAP:
 * - 6 slides temáticos con navegación tipo presentación
 * - Periodos históricos, evolución de trámites y sustentaciones
 * - Análisis de eficiencia y logros destacados
 */
const TimelinePage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Periodos históricos
  const periodos = metadataInfo.periodosHistoricos.periodos;

  // KPIs de eficiencia
  const eficienciaKPIs = [
    kpisData.kpisEficiencia.find(k => k.id === 'tiempo-promedio-sustentacion'),
    kpisData.kpisEficiencia.find(k => k.id === 'mejora-tiempo-2024'),
    kpisData.kpisEficiencia.find(k => k.id === 'tasa-sustentacion-mismo-ano'),
    kpisData.kpisEficiencia.find(k => k.id === 'reduccion-backlog-2024'),
  ];

  // Datos de gráficos
  const tramitesEvolucion = chartsData.graficos.tramitesPorAnoLinea;
  const sustentacionesData = chartsData.graficos.sustentacionesPorAno;
  const transicionSistema = chartsData.graficos.transicionSistema;
  const tiempoSustentacion = chartsData.graficos.tiempoSustentacion;
  const patronSustentacion = chartsData.graficos.patronSustentacion;
  const evolucionAnual = chartsData.tablasComparativas.evolucionAnual;
  const logros = kpisData.logros;

  // Colores para periodos
  const periodoColors = {
    0: '#ec4899', // Arranque
    1: '#8b5cf6', // Estabilización
    2: '#ef4444', // COVID
    3: '#e879f9', // Recuperación
    4: '#a855f7', // Nueva Era
  };

  // Total de slides
  const totalSlides = 6;

  // Navegación con useCallback para React 19
  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, []);

  const goToSlide = useCallback((index) => {
    setCurrentSlide(index);
  }, []);

  // Scroll al inicio cuando cambia el slide
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentSlide]);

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
    // SLIDE 1: Hero + Periodos Históricos
    {
      title: 'Periodos Históricos',
      content: (
        <div className="w-full h-full flex flex-col items-center justify-center px-4">
          {/* Header */}
          <div className="text-center mb-6">
            <h1 className="text-5xl font-bold text-white mb-3 transition-colors">
              Evolución Histórica del Plataforma PILAR
            </h1>
            <p className="text-xl text-white/90 max-w-4xl mx-auto transition-colors">
              Recorrido cronológico desde 2016 hasta 2025
            </p>
            <div className="mt-4 flex items-center justify-center gap-4 flex-wrap">
              <Badge variant="info" className="text-base px-4 py-2">9.5 años de operación</Badge>
              <Badge variant="success" className="text-base px-4 py-2">34,129 trámites</Badge>
              <Badge variant="warning" className="text-base px-4 py-2">9,581 sustentaciones</Badge>
            </div>
          </div>

          {/* Timeline Compacto */}
          <div className="w-full max-w-[95%]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {periodos.map((periodo, idx) => (
                <Card key={idx}>
                  <div className="p-4">
                    <div className="flex items-start gap-3">
                      {/* Timeline Indicator */}
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-white text-lg font-bold flex-shrink-0"
                        style={{ backgroundColor: periodoColors[idx] }}
                      >
                        {idx + 1}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-bold text-[#920738] dark:text-white mb-1 transition-colors">
                          {periodo.nombre}
                        </h3>
                        <p className="text-sm text-[#920738]/80 dark:text-white/80 transition-colors mb-2">
                          {periodo.inicio} al {periodo.fin}
                        </p>

                        {/* Solo 2 características principales */}
                        <ul className="space-y-1">
                          {periodo.caracteristicas.slice(0, 2).map((caract, cidx) => (
                            <li key={cidx} className="text-sm text-[#920738]/80 dark:text-white/80 flex items-start gap-2 transition-colors">
                              <span className="text-accent-500 dark:text-accent-400 mt-0.5">•</span>
                              <span className="line-clamp-1">{caract}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      )
    },

    // SLIDE 2: Evolución de Trámites + Transición de Sistemas
    {
      title: 'Evolución y Transición',
      content: (
        <div className="w-full h-full flex flex-col items-center justify-center px-4">
          <h2 className="text-4xl font-bold text-white text-center transition-colors mb-6">
            Análisis de Tendencias Temporales
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full" style={{ maxWidth: '98%' }}>
            {/* Evolución de Trámites */}
            <Card>
              <div className="p-4">
                <h3 className="text-2xl font-bold mb-2 text-[#920738] dark:text-white transition-colors text-center">
                  Evolución de Trámites Totales
                </h3>
                <p className="text-[#920738]/80 dark:text-white/80 mb-3 transition-colors text-center text-sm font-semibold">
                  2024 fue el año con más trámites (6,497), seguido de 2019 (3,914) y 2023 (4,608).
                </p>
                <LineChart
                  data={tramitesEvolucion.datos}
                  xKey="year"
                  lines={[
                    { key: 'Total', color: tramitesEvolucion.colores.Total, name: 'Total Trámites' }
                  ]}
                  height={350}
                />
              </div>
            </Card>

            {/* Transición de Sistemas */}
            <Card>
              <div className="p-4">
                <h3 className="text-2xl font-bold mb-2 text-[#920738] dark:text-white transition-colors text-center">
                  {transicionSistema.titulo}
                </h3>
                <p className="text-[#920738]/80 dark:text-white/80 mb-3 transition-colors text-center text-sm font-semibold">
                  Cambio de paradigma desde Sustentación (Tipo 3) hacia el nuevo sistema (Tipo 1) 2022-2025.
                </p>
                <AreaChart
                  data={transicionSistema.datos}
                  xKey="year"
                  areas={[
                    { key: 'Tipo 1', color: '#3b82f6', name: 'Tipo 1 (Nuevo)' },
                    { key: 'Tipo 2', color: '#f59e0b', name: 'Tipo 2' },
                    { key: 'Tipo 3', color: '#ef4444', name: 'Tipo 3 (Sustentación)' },
                  ]}
                  height={350}
                  stacked={true}
                />
              </div>
            </Card>
          </div>
        </div>
      )
    },

    // SLIDE 3: KPIs de Eficiencia + Sustentaciones
    {
      title: 'Eficiencia y Sustentaciones',
      content: (
        <div className="w-full h-full flex flex-col items-center justify-center px-4">
          <h2 className="text-4xl font-bold text-white text-center transition-colors mb-6">
            Análisis de Sustentaciones
          </h2>

          {/* KPIs */}
          <div className="w-full max-w-[95%] mb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {eficienciaKPIs.map((kpi) => (
                <KPICard key={kpi.id} kpi={kpi} />
              ))}
            </div>
          </div>

          {/* Gráfico de Sustentaciones */}
          <div className="w-full max-w-[95%]">
            <Card>
              <div className="p-5">
                <h3 className="text-3xl font-bold mb-3 text-[#920738] dark:text-white transition-colors text-center">
                  {sustentacionesData.titulo}
                </h3>
                <p className="text-[#920738]/80 dark:text-white/80 mb-4 transition-colors text-center text-base font-semibold">
                  2024 fue un año excepcional con 2,157 sustentaciones, el doble que 2023 (1,076).
                  Este incremento representa un esfuerzo institucional por reducir el backlog.
                </p>
                <BarChart
                  data={sustentacionesData.datos}
                  xKey="year"
                  bars={[
                    { key: 'sustentaciones', color: sustentacionesData.color, name: 'Sustentaciones' }
                  ]}
                  height={360}
                />
              </div>
            </Card>
          </div>
        </div>
      )
    },

    // SLIDE 4: Tiempo + Patrón de Sustentación
    {
      title: 'Tiempo y Patrones',
      content: (
        <div className="w-full h-full flex flex-col items-center justify-center px-4">
          <h2 className="text-4xl font-bold text-white text-center transition-colors mb-6">
            Métricas de Eficiencia
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full" style={{ maxWidth: '98%' }}>
            {/* Tiempo de Sustentación */}
            <Card>
              <div className="p-4">
                <h3 className="text-2xl font-bold mb-2 text-[#920738] dark:text-white transition-colors text-center">
                  {tiempoSustentacion.titulo}
                </h3>
                <p className="text-[#920738]/80 dark:text-white/80 mb-3 transition-colors text-center text-sm font-semibold">
                  Mejora del 56%: de 2.3 años (2020, pico COVID) a 0.7 años en 2024.
                </p>
                <LineChart
                  data={tiempoSustentacion.datos}
                  xKey="year"
                  lines={[
                    { key: 'tiempoAnos', color: tiempoSustentacion.color, name: 'Años Promedio' }
                  ]}
                  height={350}
                />
              </div>
            </Card>

            {/* Patrón de Sustentación */}
            <Card>
              <div className="p-4">
                <h3 className="text-2xl font-bold mb-2 text-[#920738] dark:text-white transition-colors text-center">
                  {patronSustentacion.titulo}
                </h3>
                <p className="text-[#920738]/80 dark:text-white/80 mb-3 transition-colors text-center text-sm font-semibold">
                  {patronSustentacion.descripcion}
                </p>
                <BarChart
                  data={patronSustentacion.datos}
                  xKey="categoria"
                  bars={[
                    { key: 'porcentaje', color: '#8b5cf6', name: 'Porcentaje' }
                  ]}
                  height={320}
                />
                <div className="mt-3 grid grid-cols-1 gap-2">
                  {patronSustentacion.datos.slice(0, 2).map((item, idx) => (
                    <div key={idx} className="text-xs text-[#920738]/80 dark:text-white/80 bg-transparent dark:bg-secondary-800/30 p-2 rounded transition-colors">
                      <span className="font-semibold">{item.categoria}:</span> {item.descripcion}
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </div>
      )
    },

    // SLIDE 5: Tabla de Evolución Anual
    {
      title: 'Evolución Anual',
      content: (
        <div className="w-full h-full flex flex-col items-center justify-center px-4">
          <h2 className="text-4xl font-bold text-white text-center transition-colors mb-6">
            {evolucionAnual.titulo}
          </h2>
          <div className="w-full max-w-[95%]">
            <Card>
              <div className="p-5">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b-2 border-[#920738]/20 dark:border-[#d946a0]/20">
                        {evolucionAnual.columnas.map((col, idx) => (
                          <th
                            key={idx}
                            className="px-4 py-3 text-left text-lg font-bold text-[#920738] dark:text-white transition-colors"
                          >
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {evolucionAnual.filas.map((fila, idx) => (
                        <tr
                          key={idx}
                          className={`border-b border-primary-200/20 dark:border-secondary-700 hover:bg-[#920738]/5 dark:hover:bg-[#d946a0]/10 transition-colors ${
                            fila.ano === '2024' ? 'bg-primary-50/50 dark:bg-accent-900/10' : ''
                          }`}
                        >
                          <td className="px-4 py-3 font-bold text-lg text-[#920738] dark:text-white transition-colors">
                            {fila.ano}
                            {fila.ano === '2024' && (
                              <Badge variant="warning" className="ml-2">Récord</Badge>
                            )}
                          </td>
                          <td className="px-4 py-3 text-base text-[#920738]/80 dark:text-white/80 transition-colors font-semibold">{fila.tramites}</td>
                          <td className="px-4 py-3 text-base text-[#920738]/80 dark:text-white/80 transition-colors font-semibold">{fila.sustentaciones}</td>
                          <td className="px-4 py-3 text-base text-[#920738]/80 dark:text-white/80 transition-colors font-semibold">{fila.tipoDominante}</td>
                          <td className="px-4 py-3 text-sm text-[#920738]/70 dark:text-white/70 transition-colors">{fila.evento}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )
    },

    // SLIDE 6: Logros + Conclusiones
    {
      title: 'Logros y Conclusiones',
      content: (
        <div className="w-full h-full flex flex-col items-center justify-center px-4">
          <h2 className="text-4xl font-bold text-white text-center transition-colors mb-5">
            Logros Destacados del Sistema
          </h2>

          {/* Logros */}
          <div className="w-full max-w-[95%] mb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {logros.map((logro, idx) => (
                <Card key={idx}>
                  <div className="p-4 text-center">
                    <div
                      className="w-12 h-12 mx-auto rounded-full flex items-center justify-center text-white text-2xl mb-3"
                      style={{ backgroundColor: logro.color }}
                    >
                      {logro.icono === 'trophy' ? '🏆' :
                       logro.icono === 'zap' ? '⚡' :
                       logro.icono === 'shield' ? '🛡️' :
                       '✓'}
                    </div>
                    <h3 className="font-bold text-base text-[#920738] dark:text-white mb-2 transition-colors">{logro.titulo}</h3>
                    <p className="text-sm text-[#920738]/80 dark:text-white/80 transition-colors">{logro.descripcion}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Conclusiones */}
          <div className="w-full max-w-[95%]">
            <div className="p-5 bg-white/10 dark:bg-white/5 rounded-lg border border-primary-200/30 dark:border-accent-700/20 transition-colors">
              <div className="flex items-start gap-3">
                <div className="text-accent-600 dark:text-accent-400 text-3xl">📈</div>
                <div className="flex-1">
                  <h3 className="font-bold text-white text-2xl mb-3 transition-colors">
                    Conclusiones de la Evolución Histórica
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-bold text-white mb-2 transition-colors text-lg">Hitos Positivos:</h4>
                      <ul className="text-sm text-white/90 space-y-1 list-disc list-inside transition-colors">
                        <li>2024: Año récord con 2,157 sustentaciones</li>
                        <li>Reducción del 56% en tiempo promedio</li>
                        <li>Transición exitosa al nuevo sistema (94.7%)</li>
                        <li>Sistema robusto con 3M+ de logins auditados</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-2 transition-colors text-lg">Desafíos Superados:</h4>
                      <ul className="text-sm text-white/90 space-y-1 list-disc list-inside transition-colors">
                        <li>Impacto COVID-19 (caída del 65% en 2020)</li>
                        <li>Tiempo de sustentación reducido de 2.3 a 0.7 años</li>
                        <li>Migración completa de sistema Sustentación</li>
                        <li>Backlog significativo eliminado en 2024</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-transparent transition-colors flex flex-col">
      <div className="max-w-7xl mx-auto px-4 py-4 w-full flex-1 flex flex-col">

        {/* Contador de Slides */}
        <div className="flex justify-end mb-3">
          <div className="bg-[#920738] dark:bg-[#920738] text-white px-4 py-2 rounded-full font-bold text-lg shadow-lg">
            {currentSlide + 1} / {totalSlides}
          </div>
        </div>

        {/* Contenido del Slide Activo */}
        <div className="relative flex-1 flex items-center justify-center">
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
          <div className="transition-opacity duration-500 w-full py-4">
            {slides[currentSlide].content}
          </div>
        </div>

        {/* Indicadores de Posición (Dots) */}
        <div className="flex justify-center items-center gap-3 mt-4 mb-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={cn(
                'transition-all duration-300 rounded-full',
                index === currentSlide
                  ? 'w-12 h-4 bg-[#920738] dark:bg-[#d946a0]'
                  : 'w-4 h-4 bg-white/40 dark:bg-white/30 hover:bg-white/60 dark:hover:bg-white/50'
              )}
              aria-label={`Ir a slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Instrucciones de Navegación */}
        <div className="text-center mb-3">
          <p className="text-sm text-white/70 dark:text-white/70">
            Usa las flechas ← → del teclado o los botones para navegar
          </p>
        </div>
      </div>
    </div>
  );
};

export default TimelinePage;
