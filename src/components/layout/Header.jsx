import { Database } from 'lucide-react';
import DarkModeToggle from '../ui/DarkModeToggle';
import { useDarkMode } from '../../contexts/DarkModeContext';

/**
 * Header - Encabezado principal del dashboard
 *
 * Muestra:
 * - Título del sistema
 * - Periodo de operación
 * - Logo/icono institucional
 * - Toggle de dark mode
 */
export default function Header() {
  const [isDark] = useDarkMode();

  const headerStyle = isDark
    ? {
        background: 'rgba(80, 5, 32, 0.85)',
        backdropFilter: 'blur(32px)',
        WebkitBackdropFilter: 'blur(32px)'
      }
    : {
        background: 'rgba(146, 7, 56, 0.92)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        boxShadow: '0 4px 16px 0 rgba(0, 0, 0, 0.3)'
      };

  return (
    <header
      className="sticky top-0 z-20 transition-all duration-500 animate-fade-in-down"
      style={headerStyle}
    >
      <div
        style={{
          padding: 'var(--spacing-lg) var(--spacing-xl)'
        }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div
              className="bg-[#d946a0] flex items-center justify-center group cursor-pointer hover:scale-105 transition-all duration-300"
              style={{
                padding: 'var(--spacing-md)',
                borderRadius: 'var(--radius-lg)',
                boxShadow: isDark
                  ? '0 4px 16px rgba(217, 70, 160, 0.4)'
                  : '0 4px 16px rgba(146, 7, 56, 0.4)'
              }}
            >
              <Database className="w-8 h-8 text-white transition-transform duration-300" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="heading-2 text-white dark:text-white">
                Plataforma PILAR - Dashboard Analítico
              </h1>
              <p className="body-small text-white/90 dark:text-white/90 transition-colors"
                 style={{ marginTop: 'var(--spacing-xs)' }}>
                Universidad Nacional del Altiplano - UNAP | Vicerrectorado de Investigación
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            {/* Dark Mode Toggle */}
            <DarkModeToggle />

            {/* Última actualización */}
            <div className="hidden md:block text-right">
              <p className="label text-white/80 dark:text-white/80">
                ÚLTIMA ACTUALIZACIÓN
              </p>
              <p className="body-base font-semibold text-white dark:text-white"
                 style={{ marginTop: '2px' }}>
                Octubre 2025
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
