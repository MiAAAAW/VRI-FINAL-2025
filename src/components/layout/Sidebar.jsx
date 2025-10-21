import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Database,
  FileText,
  Clock,
  GraduationCap,
  Code,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '../../lib/utils';

/**
 * Sidebar - Navegación lateral del dashboard PILAR
 *
 * Items de navegación activos:
 * - Dashboard (/) - Icono: LayoutDashboard
 * - Trámites (/tramites) - Icono: FileText
 * - Timeline (/timeline) - Icono: Clock
 * - Desarrolladores (/desarrolladores) - Icono: Code
 *
 * Items comentados temporalmente:
 * - Bases de Datos (/databases) - Icono: Database (PRÓXIMAMENTE)
 * - Carreras (/carreras) - Icono: GraduationCap (PRÓXIMAMENTE)
 *
 * Responsive: Colapsable en móvil
 */
export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const navigationItems = [
    {
      name: 'Dashboard',
      path: '/',
      icon: LayoutDashboard,
      exact: true
    },
    // {
    //   name: 'Bases de Datos',
    //   path: '/databases',
    //   icon: Database
    // },
    {
      name: 'Trámites',
      path: '/tramites',
      icon: FileText
    },
    {
      name: 'Timeline',
      path: '/timeline',
      icon: Clock
    },
    // {
    //   name: 'TOP 15 Carreras',
    //   path: '/carreras',
    //   icon: GraduationCap
    // },
    {
      name: 'Desarrolladores',
      path: '/desarrolladores',
      icon: Code
    }
  ];

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-white dark:bg-white/10 shadow-lg shadow-[#920738]/30 dark:shadow-md border-2 border-[#920738]/50 dark:border-secondary-500/30 transition-all hover:scale-110"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-[#920738] dark:text-secondary-300" />
        ) : (
          <Menu className="w-6 h-6 text-[#920738] dark:text-secondary-300" />
        )}
      </button>

      {/* Overlay para móvil */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed lg:static inset-y-0 left-0 z-40',
          'w-72 bg-[#920738] dark:bg-[#500520]',
          'shadow-xl shadow-black/40 dark:shadow-black/50 border-r-2 border-[#d946a0]/40 dark:border-[#d946a0]/30',
          'transition-all duration-500 ease-in-out',
          'lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
        style={{
          backgroundImage: ''
        }}
      >
        <div className="flex flex-col h-full">
          {/* Logo/Header */}
          <div className="p-6 border-b-2 border-[#d946a0]/40 dark:border-[#d946a0]/30 backdrop-blur-sm animate-fade-in">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-[#d946a0] dark:bg-[#d946a0] rounded-xl flex items-center justify-center shadow-lg shadow-[#d946a0]/50 dark:shadow-glow-md animate-bounce-gentle">
                <Database className="w-6 h-6 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <h2 className="text-xl font-black text-white dark:text-white">
                  PILAR Dashboard
                </h2>
                <p className="text-xs text-[#fce7f0] dark:text-[#fce7f0] font-medium">
                  Plataforma de Investigación
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.exact}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'group flex items-center px-4 py-3.5 rounded-xl',
                      'text-sm font-semibold transition-all duration-500',
                      'relative overflow-hidden animate-slide-in-left',
                      isActive
                        ? 'bg-[#d946a0] dark:bg-[#d946a0] text-white dark:text-white shadow-lg shadow-[#d946a0]/40 dark:shadow-vintage'
                        : 'text-white dark:text-[#fce7f0] hover:bg-[#a91d5a] dark:hover:bg-[#a91d5a] hover:text-white dark:hover:text-white hover:shadow-md backdrop-blur-sm'
                    )
                  }
                >
                  {({ isActive }) => (
                    <>

                      <div className={cn(
                        "rounded-lg p-2 mr-3 relative z-10 transition-all duration-500",
                        "group-hover:scale-110 group-hover:rotate-6",
                        isActive ? "bg-white/30 dark:bg-white/30 shadow-md" : "bg-[#a91d5a] dark:bg-[#a91d5a]"
                      )}>
                        <Icon className={cn("w-5 h-5", isActive ? "text-white dark:text-white" : "text-white dark:text-[#fce7f0]")} strokeWidth={2.5} />
                      </div>
                      <span className="relative z-10">{item.name}</span>

                      {/* Active indicator */}
                      {isActive && (
                        <div className="ml-auto w-2 h-2 rounded-full bg-white dark:bg-white shadow-lg" />
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="p-6 border-t-2 border-[#d946a0]/40 dark:border-[#d946a0]/30 backdrop-blur-sm animate-fade-in-up">
            <div className="bg-[#a91d5a] dark:bg-[#a91d5a] rounded-xl p-4 border-2 border-[#d946a0]/50 dark:border-[#d946a0]/40 shadow-lg shadow-black/20">
              <p className="text-xs text-white dark:text-white text-center font-bold">
                PILAR - UNAP
              </p>
              <p className="text-xs text-[#fce7f0] dark:text-[#fce7f0] text-center mt-1">
                10 Años de Excelencia
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
