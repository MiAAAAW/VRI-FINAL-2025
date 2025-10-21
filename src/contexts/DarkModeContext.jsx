import { createContext, useContext, useEffect, useState } from 'react';
import PropTypes from 'prop-types';

/**
 * DarkModeContext - Context para compartir el estado de dark mode globalmente
 */
const DarkModeContext = createContext();

/**
 * DarkModeProvider - Provider que maneja el estado global de dark mode
 */
export function DarkModeProvider({ children }) {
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

  return (
    <DarkModeContext.Provider value={{ isDark, toggleDarkMode }}>
      {children}
    </DarkModeContext.Provider>
  );
}

DarkModeProvider.propTypes = {
  children: PropTypes.node.isRequired
};

/**
 * useDarkMode Hook - Hook para usar el contexto de dark mode
 * @returns {[boolean, function]} [isDark, toggleDarkMode]
 */
export function useDarkMode() {
  const context = useContext(DarkModeContext);

  if (!context) {
    throw new Error('useDarkMode debe usarse dentro de DarkModeProvider');
  }

  return [context.isDark, context.toggleDarkMode];
}
