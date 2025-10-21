import { useEffect, useState } from 'react';

/**
 * useDarkMode Hook
 *
 * Hook personalizado para manejar dark mode con persistencia en localStorage
 * Sigue las mejores prácticas 2025 de Tailwind CSS class strategy
 *
 * @returns {[boolean, function]} [isDark, toggleDarkMode]
 */
export function useDarkMode() {
  // Obtener preferencia inicial del localStorage o del sistema
  const [isDark, setIsDark] = useState(() => {
    // 1. Primero verificar localStorage
    const stored = localStorage.getItem('darkMode');
    if (stored !== null) {
      return stored === 'true';
    }

    // 2. Si no hay localStorage, usar preferencia del sistema
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Aplicar/remover clase 'dark' del elemento html
  useEffect(() => {
    const root = document.documentElement;

    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    // Guardar preferencia en localStorage
    localStorage.setItem('darkMode', isDark.toString());
  }, [isDark]);

  // Escuchar cambios en preferencia del sistema
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleChange = (e) => {
      // Solo actualizar si no hay preferencia guardada
      const stored = localStorage.getItem('darkMode');
      if (stored === null) {
        setIsDark(e.matches);
      }
    };

    mediaQuery.addEventListener('change', handleChange);

    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const toggleDarkMode = () => {
    setIsDark(prev => !prev);
  };

  return [isDark, toggleDarkMode];
}
