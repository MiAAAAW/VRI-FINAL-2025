import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from '@/components';
import { DarkModeProvider } from './contexts/DarkModeContext';
import DashboardPage from './pages/DashboardPage';
// import DatabasesPage from './pages/DatabasesPage'; // COMENTADO - No disponible aún
import TramitesPage from './pages/TramitesPage';
import TimelinePage from './pages/TimelinePage';
// import CarrerasPage from './pages/CarrerasPage'; // COMENTADO - No disponible aún
import DesarrolladoresPage from './pages/DesarrolladoresPage';

/**
 * App - Aplicación Principal del Dashboard PILAR
 *
 * Configuración del router con 4 páginas activas:
 * - /          : Dashboard principal con resumen ejecutivo
 * - /tramites  : Análisis completo de trámites y carreras
 * - /timeline  : Línea temporal y evolución histórica
 * - /desarrolladores : Dedicatoria a los desarrolladores de PILAR
 *
 * Páginas comentadas temporalmente:
 * - /databases : Análisis de bases de datos (PRÓXIMAMENTE)
 * - /carreras  : Ranking TOP 15 de carreras (PRÓXIMAMENTE)
 *
 * Todas las páginas están envueltas en el componente Layout
 * que provee la navegación y estructura común.
 */
function App() {
  return (
    <DarkModeProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            {/* <Route path="/databases" element={<DatabasesPage />} /> */}
            <Route path="/tramites" element={<TramitesPage />} />
            <Route path="/timeline" element={<TimelinePage />} />
            {/* <Route path="/carreras" element={<CarrerasPage />} /> */}
            <Route path="/desarrolladores" element={<DesarrolladoresPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </DarkModeProvider>
  );
}

export default App;
