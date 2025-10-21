import PropTypes from 'prop-types';
import Sidebar from './Sidebar';
import Header from './Header';

/**
 * Layout - Componente wrapper principal que combina Sidebar, Header y contenido
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - Contenido de la página
 */
export default function Layout({ children }) {
  return (
    <div className="flex h-screen bg-[#920738] dark:bg-[#500520] transition-all duration-700 relative overflow-hidden">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        {/* Header */}
        <Header />

        {/* Page Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-[#920738] dark:bg-[#500520] transition-colors duration-700">
          <div className="container mx-auto px-6 py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

Layout.propTypes = {
  children: PropTypes.node.isRequired
};
