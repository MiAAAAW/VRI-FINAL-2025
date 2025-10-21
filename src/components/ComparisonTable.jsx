import PropTypes from 'prop-types';
import Badge from './ui/Badge';
import { cn } from '../lib/utils';

/**
 * ComparisonTable - Tabla comparativa especializada para tipos de trámites
 *
 * @param {Object} props
 * @param {Array<Object>} props.data - Array de objetos de comparación con estructura:
 *   - metrica: string (nombre de la métrica)
 *   - tipo3: string|number (valor para Tipo 3)
 *   - tipo1: string|number (valor para Tipo 1)
 *   - tipo2: string|number (valor para Tipo 2)
 * @param {string} [props.className] - Clases CSS adicionales
 */
export default function ComparisonTable({
  data,
  className
}) {
  // Colores según metadata.json
  const typeColors = {
    tipo3: {
      bg: 'bg-red-50 dark:bg-red-900/20',
      text: 'text-red-700 dark:text-red-300',
      border: 'border-red-200 dark:border-red-700'
    },
    tipo1: {
      bg: 'bg-blue-50 dark:bg-blue-900/20',
      text: 'text-blue-700 dark:text-blue-300',
      border: 'border-blue-200 dark:border-blue-700'
    },
    tipo2: {
      bg: 'bg-amber-50 dark:bg-amber-900/20',
      text: 'text-amber-700 dark:text-amber-300',
      border: 'border-amber-200 dark:border-amber-700'
    }
  };

  const headers = [
    { key: 'metrica', label: 'Métrica', color: null },
    { key: 'tipo3', label: 'Tipo 3 (Sustentación)', color: typeColors.tipo3 },
    { key: 'tipo1', label: 'Tipo 1 (Proyectos)', color: typeColors.tipo1 },
    { key: 'tipo2', label: 'Tipo 2 (Borradores)', color: typeColors.tipo2 }
  ];

  return (
    <div className={cn('overflow-x-auto rounded-lg border border-secondary-200 dark:border-secondary-700 shadow-sm transition-colors', className)}>
      <table className="min-w-full divide-y divide-secondary-200 dark:divide-secondary-700">
        <thead className="bg-transparent dark:bg-secondary-800/30 transition-colors">
          <tr>
            {headers.map((header, index) => (
              <th
                key={index}
                className={cn(
                  'px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider transition-colors',
                  header.color
                    ? cn(header.color.bg, header.color.text, 'border-l-2', header.color.border)
                    : 'text-secondary-700 dark:text-secondary-300'
                )}
              >
                {header.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-transparent dark:bg-secondary-900/30 divide-y divide-secondary-200/30 dark:divide-secondary-700 transition-colors">
          {data.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className="hover:bg-primary-50/10 dark:hover:bg-secondary-800/50 transition-colors duration-150"
            >
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-secondary-900 dark:text-white transition-colors">
                {row.metrica}
              </td>
              <td className={cn(
                'px-6 py-4 whitespace-nowrap text-sm border-l-2',
                typeColors.tipo3.text,
                typeColors.tipo3.border
              )}>
                {row.tipo3}
              </td>
              <td className={cn(
                'px-6 py-4 whitespace-nowrap text-sm border-l-2',
                typeColors.tipo1.text,
                typeColors.tipo1.border
              )}>
                {row.tipo1}
              </td>
              <td className={cn(
                'px-6 py-4 whitespace-nowrap text-sm border-l-2',
                typeColors.tipo2.text,
                typeColors.tipo2.border
              )}>
                {row.tipo2}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Leyenda de colores */}
      <div className="bg-transparent dark:bg-secondary-800/30 px-6 py-3 border-t border-secondary-200 dark:border-secondary-700 flex flex-wrap gap-4 transition-colors">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <span className="text-xs text-secondary-600 dark:text-secondary-400 transition-colors">Tipo 3: Etapa Sustentación (Descontinuado)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-blue-500" />
          <span className="text-xs text-secondary-600 dark:text-secondary-400 transition-colors">Tipo 1: Etapa Proyectos (Principal)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-amber-500" />
          <span className="text-xs text-secondary-600 dark:text-secondary-400 transition-colors">Tipo 2: Etapa Borradores (En Revisión)</span>
        </div>
      </div>
    </div>
  );
}

ComparisonTable.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      metrica: PropTypes.string.isRequired,
      tipo3: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      tipo1: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      tipo2: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired
    })
  ).isRequired,
  className: PropTypes.string
};
