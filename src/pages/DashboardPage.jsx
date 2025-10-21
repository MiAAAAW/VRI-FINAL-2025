import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { StatsGrid, LineChart, BarChart, PieChart, Card, Badge } from '@/components';
import kpisData from '@/data/kpis.json';
import chartsData from '@/data/charts-data.json';
import { cn } from '@/lib/utils';

/**
 * DashboardPage - Vista Principal del Dashboard PILAR con Sistema de Slider
 *
 * Navegación tipo presentación/carousel con 5 slides:
 * 1. Hero + KPIs principales
 * 2. Evolución de Trámites (gráfico de líneas)
 * 3. Sustentaciones + Estados (gráficos)
 * 4. Logros Resultantes
 * 5. Footer Informativo
 *
 * Controles:
 * - Flechas de navegación (← →)
 * - Indicadores de posición (dots)
 * - Navegación con teclado
 * - Contador de slides
 */
const DashboardPage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // KPIs principales para la vista general
  const mainKPIs = [
    kpisData.kpisPersonas.find(k => k.id === 'total-graduados'),
    kpisData.kpisTramites.find(k => k.id === 'total-tramites'),
    kpisData.kpisSustentaciones.find(k => k.id === 'total-sustentaciones'),
    kpisData.kpisPersonas.find(k => k.id === 'total-tesistas'),
  ];

  // Datos para gráficos
  const tramitesEvolucion = chartsData.graficos.tramitesPorAnoLinea;
  const sustentacionesData = chartsData.graficos.sustentacionesPorAno;
  const estadosTipo3 = chartsData.graficos.estadosTipo3;
  const alertas = kpisData.alertas;
  const logros = kpisData.logros;

  // Total de slides
  const totalSlides = 5;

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
    // SLIDE 1: Hero + KPIs
    {
      title: 'Plataforma PILAR - Resumen Ejecutivo',
      content: (
        <div className="space-y-3 w-full h-full flex flex-col justify-start px-4 pt-8">
          {/* Hero Section */}
          <div className="text-center">
            <h1 className="text-6xl font-bold text-white dark:text-white mb-2 transition-colors">
              Plataforma PILAR
            </h1>
            <p className="text-2xl font-bold text-white/95 dark:text-white/95 mb-3 transition-colors">
              Plataforma de Investigación Universitaria Integrada a la Labor Académica con Responsabilidad
            </p>
            <div className="mt-2 flex items-center justify-center gap-4 flex-wrap">
              <Badge variant="success" className="text-lg px-5 py-2">10 Años de Excelencia</Badge>
              <Badge variant="info" className="text-lg px-5 py-2">2016 - 2025</Badge>
              <Badge variant="warning" className="text-lg px-5 py-2">10,943 Graduados</Badge>
            </div>
          </div>

          {/* Grid de KPIs Principales */}
          <div className="w-full" style={{ maxWidth: '98%', margin: '0 auto' }}>
            <h2 className="text-4xl font-bold text-white dark:text-white mb-4 text-center transition-colors">
              Indicadores Clave
            </h2>
            <StatsGrid kpis={mainKPIs} columns={4} />
          </div>
        </div>
      )
    },

    // SLIDE 2: Evolución de Trámites
    {
      title: 'Evolución de Trámites por Tipo',
      content: (
        <div className="flex items-center justify-center w-full h-full px-4">
          <Card className="w-full max-w-[95%]">
            <div className="p-6">
              <h3 className="text-4xl font-bold mb-3 text-[#920738] dark:text-white transition-colors text-center">
                {tramitesEvolucion.titulo}
              </h3>
              <p className="text-[#920738]/80 dark:text-white/80 mb-4 transition-colors text-center text-lg max-w-5xl mx-auto font-semibold">
                Flujo completo del proceso de tesis: cada trámite pasa secuencialmente por Tipo 1 (Proyectos - Iter 1-2),
                Tipo 2 (Borradores - Iter 3-4) y finalmente Tipo 3 (Sustentación - Iter 5).
              </p>
              <LineChart
                data={tramitesEvolucion.datos}
                xKey="year"
                lines={[
                  { key: 'Tipo 1', color: tramitesEvolucion.colores['Tipo 1'], name: 'Tipo 1 - Etapa Proyectos' },
                  { key: 'Tipo 2', color: tramitesEvolucion.colores['Tipo 2'], name: 'Tipo 2 - Etapa Borradores' },
                  { key: 'Tipo 3', color: tramitesEvolucion.colores['Tipo 3'], name: 'Tipo 3 - Etapa Sustentación' }
                ]}
                height={420}
              />
              <p className="text-base text-[#920738]/70 dark:text-white/70 mt-3 text-center transition-colors font-semibold">
                De los trámites en Tipo 3, 9,309 ya completaron su sustentación (Estado 14, Iteración 5)
              </p>
            </div>
          </Card>
        </div>
      )
    },

    // SLIDE 3: Sustentaciones + Estados
    {
      title: 'Análisis de Sustentaciones y Estados',
      content: (
        <div className="w-full h-full flex flex-col items-center justify-center px-2">
          <h2 className="text-4xl font-bold text-white dark:text-white text-center transition-colors mb-6">
            Producción de Tesis Sustentadas
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full" style={{ maxWidth: '98%' }}>
            {/* Sustentaciones por Año */}
            <Card>
              <div className="p-4">
                <h3 className="text-2xl font-bold mb-2 text-[#920738] dark:text-white transition-colors text-center">
                  {sustentacionesData.titulo}
                </h3>
                <p className="text-[#920738]/80 dark:text-white/80 mb-3 transition-colors text-center text-sm font-semibold">
                  2024 fue el año récord con 2,162 sustentaciones (doble que 2023 - crecimiento 101.7%).
                </p>
                <BarChart
                  data={sustentacionesData.datos}
                  xKey="year"
                  bars={[
                    { key: 'sustentaciones', color: sustentacionesData.color, name: 'Sustentaciones' }
                  ]}
                  height={350}
                />
              </div>
            </Card>

            {/* Distribución de Estados Tipo 3 */}
            <Card>
              <div className="p-4">
                <h3 className="text-2xl font-bold mb-2 text-[#920738] dark:text-white transition-colors text-center">
                  {estadosTipo3.titulo}
                </h3>
                <p className="text-[#920738]/80 dark:text-white/80 mb-3 transition-colors text-center text-sm font-semibold">
                  94.95% de las tesis completadas. Requiere atención: 290 tesis de 2018 en proceso.
                </p>
                <PieChart
                  data={estadosTipo3.datos}
                  nameKey="name"
                  valueKey="value"
                  height={350}
                />
              </div>
            </Card>
          </div>
        </div>
      )
    },

    // SLIDE 4: Logros Resultantes
    {
      title: 'Logros Resultantes',
      content: (
        <div className="flex items-center justify-center w-full h-full px-4">
          <div className="max-w-[95%] w-full mx-auto">
            <h2 className="text-5xl font-bold text-white dark:text-white text-center transition-colors mb-8">
              Logros Resultantes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {logros.map((logro, idx) => (
                <Card key={idx} className="hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                  <div className="p-6">
                    <div className="flex items-start gap-5">
                      <div
                        className="w-16 h-16 rounded-xl flex items-center justify-center text-white text-3xl flex-shrink-0 shadow-lg"
                        style={{ backgroundColor: logro.color }}
                      >
                        {logro.icono === 'trophy' ? '🏆' :
                         logro.icono === 'zap' ? '⚡' :
                         logro.icono === 'award' ? '🎖️' :
                         logro.icono === 'shield' ? '🛡️' :
                         logro.icono === 'check-circle' ? '✓' :
                         '✓'}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-2xl text-[#920738] dark:text-white mb-3 transition-colors">
                          {logro.titulo}
                        </h3>
                        <p className="text-lg text-[#920738]/80 dark:text-white/80 transition-colors leading-relaxed">
                          {logro.descripcion}
                        </p>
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

    // SLIDE 5: Footer Info
    {
      title: 'Información Institucional',
      content: (
        <div className="flex items-center justify-center w-full h-full px-4">
          <div className="max-w-[95%] w-full mx-auto">
            <Card>
              <div className="p-8">
                <div className="space-y-8 text-center">
                  {/* Análisis de datos */}
                  <div>
                    <p className="text-2xl text-[#920738]/90 dark:text-white/90 transition-colors leading-relaxed font-semibold">
                      Dashboard ejecutivo basado en el análisis de
                    </p>
                    <p className="text-5xl font-bold text-[#920738] dark:text-white transition-colors mt-3">
                      4.9 millones de registros históricos
                    </p>
                    <p className="text-2xl text-[#920738]/80 dark:text-white/80 transition-colors mt-2 font-semibold">
                      Plataforma PILAR
                    </p>
                  </div>

                  {/* Década de operación */}
                  <div className="py-6">
                    <p className="text-3xl font-bold text-[#920738] dark:text-white transition-colors mb-6">
                      Década de operación (2016-2025)
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      <div>
                        <p className="text-5xl font-bold text-[#920738] dark:text-white transition-colors">10,943</p>
                        <p className="text-xl text-[#920738]/70 dark:text-white/70 transition-colors mt-2 font-semibold">Graduados</p>
                      </div>
                      <div>
                        <p className="text-5xl font-bold text-[#920738] dark:text-white transition-colors">34,129</p>
                        <p className="text-xl text-[#920738]/70 dark:text-white/70 transition-colors mt-2 font-semibold">Trámites</p>
                      </div>
                      <div>
                        <p className="text-5xl font-bold text-[#920738] dark:text-white transition-colors">35</p>
                        <p className="text-xl text-[#920738]/70 dark:text-white/70 transition-colors mt-2 font-semibold">Carreras</p>
                      </div>
                      <div>
                        <p className="text-5xl font-bold text-[#920738] dark:text-white transition-colors">1,498</p>
                        <p className="text-xl text-[#920738]/70 dark:text-white/70 transition-colors mt-2 font-semibold">Docentes</p>
                      </div>
                    </div>
                  </div>

                  {/* Fuente */}
                  <div className="pt-6 mt-6 border-t-2 border-[#920738]/20 dark:border-[#d946a0]/20">
                    <p className="text-lg text-[#920738]/80 dark:text-white/80 transition-colors mb-3 font-semibold">
                      <strong>Fuente:</strong> Plataforma PILAR | Vicerrectorado de Investigación - UNAP
                    </p>
                    <p className="text-base text-[#920738]/70 dark:text-white/70 transition-colors font-semibold">
                      Última actualización: 14 de Octubre, 2025
                    </p>
                  </div>
                </div>
              </div>
            </Card>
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

export default DashboardPage;
