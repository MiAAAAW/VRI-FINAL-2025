import { Moon, Sun } from 'lucide-react';
import { useDarkMode } from '../../contexts/DarkModeContext';

/**
 * DarkModeToggle - Botón para alternar entre modo claro y oscuro
 *
 * Usa el hook useDarkMode para manejar el estado
 * Guarda la preferencia en localStorage
 * Animaciones suaves de transición
 */
export default function DarkModeToggle() {
  const [isDark, toggleDarkMode] = useDarkMode();

  return (
    <button
      onClick={toggleDarkMode}
      className="relative p-2 rounded-lg transition-all duration-200 hover:scale-110 active:scale-95"
      style={{
        background: isDark
          ? 'linear-gradient(135deg, #1e293b 0%, #334155 100%)'
          : 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
        boxShadow: isDark
          ? '0 4px 12px rgba(139, 92, 246, 0.3)'
          : '0 4px 12px rgba(59, 130, 246, 0.3)'
      }}
      aria-label={isDark ? 'Activar modo claro' : 'Activar modo oscuro'}
      title={isDark ? 'Modo Claro' : 'Modo Oscuro'}
    >
      {/* Iconos con animación */}
      <div className="relative w-6 h-6">
        {/* Sol (modo claro) */}
        <Sun
          className={`absolute inset-0 text-white transition-all duration-300 ${
            isDark
              ? 'opacity-0 rotate-90 scale-0'
              : 'opacity-100 rotate-0 scale-100'
          }`}
          strokeWidth={2.5}
        />

        {/* Luna (modo oscuro) */}
        <Moon
          className={`absolute inset-0 text-white transition-all duration-300 ${
            isDark
              ? 'opacity-100 rotate-0 scale-100'
              : 'opacity-0 -rotate-90 scale-0'
          }`}
          strokeWidth={2.5}
        />
      </div>
    </button>
  );
}
