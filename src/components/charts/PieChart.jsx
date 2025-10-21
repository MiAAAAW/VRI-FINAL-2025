import PropTypes from 'prop-types';
import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { cn } from '../../lib/utils';
import { useDarkMode } from '../../contexts/DarkModeContext';

/**
 * PieChart - Gráfico circular profesional con leyenda lateral
 *
 * @param {Object} props
 * @param {Array<Object>} props.data - Array de objetos con los datos
 * @param {string} props.nameKey - Key para el nombre de cada segmento
 * @param {string} props.valueKey - Key para el valor de cada segmento
 * @param {string[]} [props.colors] - Array de colores (hex) para cada segmento
 * @param {string} [props.title] - Título del gráfico
 * @param {number} [props.height=400] - Altura en píxeles
 * @param {string} [props.className] - Clases CSS adicionales
 */
export default function PieChart({
  data = [],
  nameKey,
  valueKey,
  colors,
  title,
  height = 400,
  className
}) {
  const [isDark] = useDarkMode();

  const defaultColors = [
    '#3b82f6', // blue
    '#10b981', // green
    '#f59e0b', // amber
    '#ef4444', // red
    '#8b5cf6', // purple
    '#06b6d4', // cyan
    '#6b7280'  // gray
  ];

  // Si los datos ya tienen color en cada objeto, usarlos
  const getColors = () => {
    if (colors && colors.length > 0) {
      return colors;
    }
    // Si cada objeto tiene un campo 'color', usar esos
    if (data && data.length > 0 && data[0]?.color) {
      return data.map(item => item.color);
    }
    return defaultColors;
  };

  const colorArray = getColors();

  // Calcular el total para los porcentajes
  const total = data.reduce((sum, item) => sum + (item[valueKey] || 0), 0);

  // Colores adaptativos para el tema
  const themeColors = {
    tooltipBg: isDark ? 'rgba(30, 41, 59, 0.95)' : 'rgba(255, 255, 255, 0.95)',
    tooltipBorder: isDark ? '#475569' : '#e5e7eb',
    tooltipText: isDark ? '#f1f5f9' : '#1f2937'
  };

  return (
    <div className={cn('w-full', className)}>
      {title && (
        <h3 className="text-lg font-semibold text-secondary-900 dark:text-secondary-50 mb-4 transition-colors">
          {title}
        </h3>
      )}
      <div className="flex flex-col items-center justify-center gap-4 w-full">
        {/* Gráfico de Pie */}
        <div className="flex-shrink-0 w-full flex justify-center">
          <div style={{ width: '280px', height: '280px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPieChart>
                <Pie
                  data={data}
                  dataKey={valueKey}
                  nameKey={nameKey}
                  cx="50%"
                  cy="50%"
                  outerRadius={120}
                  innerRadius={0}
                  paddingAngle={4}
                  label={false}
                  labelLine={false}
                >
                  {data.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={colorArray[index % colorArray.length]}
                      stroke={isDark ? '#1e293b' : '#ffffff'}
                      strokeWidth={4}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: themeColors.tooltipBg,
                    border: `3px solid ${themeColors.tooltipBorder}`,
                    borderRadius: '12px',
                    padding: '20px',
                    color: themeColors.tooltipText,
                    fontSize: '20px',
                    fontWeight: 'bold'
                  }}
                  formatter={(value) => {
                    const percentage = total > 0 ? ((value / total) * 100).toFixed(2) : 0;
                    return `${value.toLocaleString()} (${percentage}%)`;
                  }}
                />
              </RechartsPieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Leyenda profesional */}
        <div className="w-full max-w-full mx-auto px-2">
          <div className="space-y-2.5">
            {data.map((item, index) => {
              const value = item[valueKey] || 0;
              const percentage = total > 0 ? ((value / total) * 100).toFixed(2) : 0;

              return (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg bg-[#920738]/5 dark:bg-white/5 hover:bg-[#920738]/10 dark:hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div
                      className="w-5 h-5 rounded-sm flex-shrink-0"
                      style={{ backgroundColor: colorArray[index % colorArray.length] }}
                    />
                    <span className="text-base font-bold text-[#920738] dark:text-white transition-colors truncate">
                      {item[nameKey]}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <span className="text-base font-semibold text-[#920738]/70 dark:text-white/70 transition-colors">
                      {value.toLocaleString()}
                    </span>
                    <span className="text-xl font-bold text-[#920738] dark:text-white transition-colors min-w-[75px] text-right">
                      {percentage}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

PieChart.propTypes = {
  data: PropTypes.arrayOf(PropTypes.object),
  nameKey: PropTypes.string.isRequired,
  valueKey: PropTypes.string.isRequired,
  colors: PropTypes.arrayOf(PropTypes.string),
  title: PropTypes.string,
  height: PropTypes.number,
  className: PropTypes.string
};
