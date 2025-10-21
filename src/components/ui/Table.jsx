import PropTypes from 'prop-types';
import { cn } from '../../lib/utils';

/**
 * Table - Tabla profesional responsive con hover effects
 *
 * @param {Object} props
 * @param {string[]} props.headers - Array de encabezados de columna
 * @param {Array<Object>} props.data - Array de objetos con los datos (keys deben coincidir con headers)
 * @param {string} [props.className] - Clases CSS adicionales
 * @param {boolean} [props.striped=false] - Alternar colores de fila
 */
export default function Table({
  headers,
  data,
  className,
  striped = false
}) {
  return (
    <div className={cn('overflow-x-auto rounded-lg border border-secondary-200 dark:border-secondary-700 transition-colors', className)}>
      <table className="min-w-full divide-y divide-secondary-200 dark:divide-secondary-700">
        <thead className="bg-transparent dark:bg-secondary-800/30 transition-colors">
          <tr>
            {headers.map((header, index) => (
              <th
                key={index}
                className="px-6 py-3 text-left text-xs font-semibold text-secondary-700 dark:text-secondary-300 uppercase tracking-wider transition-colors"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-transparent dark:bg-secondary-900/30 divide-y divide-secondary-200/30 dark:divide-secondary-700 transition-colors">
          {data.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className={cn(
                'transition-colors duration-150',
                'hover:bg-primary-50/10 dark:hover:bg-secondary-800/50',
                striped && rowIndex % 2 === 1 && 'bg-secondary-25 dark:bg-secondary-800/30'
              )}
            >
              {headers.map((header, colIndex) => {
                // Convertir el header a una key válida (lowercase, sin espacios)
                const key = header.toLowerCase().replace(/\s+/g, '');
                const value = row[key] || row[header] || '';

                return (
                  <td
                    key={colIndex}
                    className="px-6 py-4 whitespace-nowrap text-sm text-secondary-900 dark:text-secondary-100 transition-colors"
                  >
                    {value}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

Table.propTypes = {
  headers: PropTypes.arrayOf(PropTypes.string).isRequired,
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
  className: PropTypes.string,
  striped: PropTypes.bool
};
