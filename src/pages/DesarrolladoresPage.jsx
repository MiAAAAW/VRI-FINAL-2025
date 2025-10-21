import { Card } from '@/components';
import { Code2, Sparkles } from 'lucide-react';

/**
 * DesarrolladoresPage - Dedicatoria a los Desarrolladores de PILAR
 *
 * Página de homenaje a los desarrolladores de la Plataforma PILAR
 */
const DesarrolladoresPage = () => {
  const desarrolladores = [
    {
      nombre: "Pedro Ramiro Laura Murillo",
      titulo: "Doctor en Ciencias de la Computación"
    },
    {
      nombre: "Romel Percy Melgarejo Bolivar",
      titulo: "Desarrollador"
    },
    {
      nombre: "Julio Cesar Tisnado Puma",
      titulo: "Desarrollador"
    },
    {
      nombre: "Fred Torres Cruz",
      titulo: "Desarrollador"
    }
  ];

  return (
    <div className="min-h-screen bg-transparent transition-colors relative overflow-hidden">
      {/* Logo como marca de agua de fondo */}
      <div className="absolute inset-0 flex items-center justify-center opacity-30 dark:opacity-35 pointer-events-none p-8">
        <img
          src="/logo-pilar.png"
          alt="PILAR Logo"
          className="w-full max-w-[980px] h-auto object-contain"
        />
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 relative z-10">

        {/* Título Principal */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold text-white dark:text-white mb-2 transition-colors">
            Desarrolladores PILAR
          </h1>
          <p className="text-sm text-white/80 dark:text-white/80 transition-colors">
            En reconocimiento a quienes hicieron posible esta plataforma
          </p>
        </div>

        {/* Lista de Desarrolladores */}
        <Card className="mb-8 bg-white/10 dark:bg-white/5 backdrop-blur-sm">
          <div className="p-6">
            <div className="space-y-3">
              {desarrolladores.map((dev, index) => (
                <div key={index} className="flex items-center gap-3">
                  {index === 0 ? (
                    <span className="text-2xl flex-shrink-0">👑</span>
                  ) : (
                    <Code2 className="w-5 h-5 text-[#920738] dark:text-white flex-shrink-0" />
                  )}
                  <div>
                    <h2 className="text-base font-semibold text-[#920738] dark:text-white">
                      {dev.nombre}
                    </h2>
                    <p className="text-xs text-[#920738]/70 dark:text-white/70">
                      {dev.titulo}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Mensaje de Agradecimiento */}
        <Card className="mb-8 bg-white/10 dark:bg-white/5 backdrop-blur-sm">
          <div className="p-6 text-center">
            <p className="text-base text-[#920738]/90 dark:text-white/90 mb-3">
              Su visión y dedicación dieron vida a la <strong>Plataforma PILAR</strong>,
              transformando la gestión de investigación en la Universidad Nacional del Altiplano.
            </p>
            <p className="text-sm text-[#920738]/80 dark:text-white/80">
              Gracias por su invaluable aporte al desarrollo tecnológico y académico.
            </p>
          </div>
        </Card>

        {/* PILAR Legacy Section */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <Card className="p-4 text-center">
            <div className="text-2xl mb-2">🎓</div>
            <div className="text-lg font-bold text-[#920738] dark:text-white">10,943</div>
            <p className="text-xs text-[#920738]/70 dark:text-white/70">Graduados</p>
          </Card>

          <Card className="p-4 text-center">
            <div className="text-2xl mb-2">📚</div>
            <div className="text-lg font-bold text-[#920738] dark:text-white">34,129</div>
            <p className="text-xs text-[#920738]/70 dark:text-white/70">Trámites</p>
          </Card>

          <Card className="p-4 text-center">
            <div className="text-2xl mb-2">💡</div>
            <div className="text-lg font-bold text-[#920738] dark:text-white">1,498</div>
            <p className="text-xs text-[#920738]/70 dark:text-white/70">Docentes</p>
          </Card>
        </div>

        {/* Quote Section */}
        <Card className="p-6 text-center bg-white/5 dark:bg-white/5">
          <p className="text-base italic text-white/90 dark:text-white/90 mb-3">
            "El verdadero legado de un desarrollador no está en el código que escribe,
            sino en las vidas que transforma a través de su tecnología"
          </p>
          <p className="text-xs text-white/60 dark:text-white/60">
            Plataforma PILAR - Universidad Nacional del Altiplano de Puno
          </p>
        </Card>

      </div>
    </div>
  );
};

export default DesarrolladoresPage;
