import PropTypes from 'prop-types';
import KPICard from './ui/KPICard';
import { cn } from '../lib/utils';

/**
 * StatsGrid - Grid responsive de KPI Cards
 *
 * @param {Object} props
 * @param {Array<Object>} props.kpis - Array de objetos KPI con estructura:
 *   - title: string (requerido)
 *   - value: string|number (requerido)
 *   - description: string (opcional)
 *   - icon: string (opcional)
 *   - color: string hex (opcional)
 *   - trend: 'up'|'down'|'stable' (opcional)
 * @param {string} [props.className] - Clases CSS adicionales
 * @param {number} [props.columns] - Número de columnas en desktop (2, 3 o 4)
 */
export default function StatsGrid({
  kpis,
  className,
  columns = 4
}) {
  const gridCols = {
    2: 'lg:grid-cols-2',
    3: 'lg:grid-cols-3',
    4: 'lg:grid-cols-4'
  };

  return (
    <div
      className={cn(
        'grid grid-cols-1 md:grid-cols-2 gap-8',
        gridCols[columns] || gridCols[4],
        className
      )}
    >
      {kpis.map((kpi, index) => (
        <KPICard
          key={index}
          title={kpi.title || kpi.nombre}
          value={kpi.value || kpi.valor}
          description={kpi.description || kpi.descripcion}
          icon={kpi.icon || kpi.icono}
          color={kpi.color}
          trend={kpi.trend || kpi.tendencia}
        />
      ))}
    </div>
  );
}

StatsGrid.propTypes = {
  kpis: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string,
      nombre: PropTypes.string,
      value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      valor: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      description: PropTypes.string,
      descripcion: PropTypes.string,
      icon: PropTypes.string,
      icono: PropTypes.string,
      color: PropTypes.string,
      trend: PropTypes.oneOf(['up', 'down', 'stable']),
      tendencia: PropTypes.oneOf(['up', 'down', 'stable'])
    })
  ).isRequired,
  className: PropTypes.string,
  columns: PropTypes.oneOf([2, 3, 4])
};
