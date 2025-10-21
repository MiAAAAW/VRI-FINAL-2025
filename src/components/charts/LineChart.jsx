import PropTypes from 'prop-types';
import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { cn } from '../../lib/utils';
import { useDarkMode } from '../../contexts/DarkModeContext';

/**
 * LineChart - Gráfico de líneas responsive con Recharts
 *
 * @param {Object} props
 * @param {Array<Object>} props.data - Array de objetos con los datos
 * @param {string} props.xKey - Key para el eje X
 * @param {string[]} [props.yKeys] - Array de keys para las líneas del eje Y (API antigua)
 * @param {Array<Object>} [props.lines] - Array de objetos {key, color, name} (API nueva)
 * @param {Object} [props.colors] - Objeto con colores por yKey (hex)
 * @param {string} [props.title] - Título del gráfico
 * @param {number} [props.height=400] - Altura en píxeles
 * @param {string} [props.className] - Clases CSS adicionales
 */
export default function LineChart({
  data = [],
  xKey,
  yKeys,
  lines,
  colors = {},
  title,
  height = 400,
  className
}) {
  const [isDark] = useDarkMode();

  // Colores por defecto si no se proporcionan
  const defaultColors = [
    '#3b82f6', // blue
    '#ef4444', // red
    '#f59e0b', // amber
    '#10b981', // green
    '#8b5cf6', // purple
    '#06b6d4'  // cyan
  ];

  // Soportar ambas APIs: yKeys+colors o lines
  const lineData = lines || (yKeys || []).map((key, index) => ({
    key,
    color: colors[key] || defaultColors[index % defaultColors.length],
    name: key
  }));

  // Colores adaptativos para el tema
  const themeColors = {
    grid: isDark ? '#374151' : '#e5e7eb',
    axis: isDark ? '#9ca3af' : '#6b7280',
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
      <ResponsiveContainer width="100%" height={height}>
        <RechartsLineChart
          data={data}
          margin={{ top: 15, right: 50, left: 40, bottom: 15 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke={themeColors.grid} strokeWidth={2} />
          <XAxis
            dataKey={xKey}
            stroke={themeColors.axis}
            style={{ fontSize: '22px', fill: themeColors.axis, fontWeight: 'bold' }}
            tickMargin={15}
          />
          <YAxis
            stroke={themeColors.axis}
            style={{ fontSize: '22px', fill: themeColors.axis, fontWeight: 'bold' }}
            tickMargin={15}
          />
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
          />
          <Legend
            wrapperStyle={{ paddingTop: '30px', fontSize: '20px', fontWeight: 'bold' }}
            iconSize={24}
          />
          {lineData.map((line) => (
            <Line
              key={line.key}
              type="monotone"
              dataKey={line.key}
              stroke={line.color}
              strokeWidth={6}
              dot={{ r: 8, strokeWidth: 3 }}
              activeDot={{ r: 12, strokeWidth: 4 }}
              name={line.name || line.key}
            />
          ))}
        </RechartsLineChart>
      </ResponsiveContainer>
    </div>
  );
}

LineChart.propTypes = {
  data: PropTypes.arrayOf(PropTypes.object),
  xKey: PropTypes.string.isRequired,
  yKeys: PropTypes.arrayOf(PropTypes.string),
  lines: PropTypes.arrayOf(PropTypes.shape({
    key: PropTypes.string.isRequired,
    color: PropTypes.string.isRequired,
    name: PropTypes.string
  })),
  colors: PropTypes.object,
  title: PropTypes.string,
  height: PropTypes.number,
  className: PropTypes.string
};
