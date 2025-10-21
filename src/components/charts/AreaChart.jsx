import PropTypes from 'prop-types';
import {
  AreaChart as RechartsAreaChart,
  Area,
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
 * AreaChart - Gráfico de área para evolución temporal (apilado o no)
 *
 * @param {Object} props
 * @param {Array<Object>} props.data - Array de objetos con los datos
 * @param {string} props.xKey - Key para el eje X
 * @param {string[]} [props.yKeys] - Array de keys para las áreas del eje Y (API antigua)
 * @param {Array<Object>} [props.areas] - Array de objetos {key, color, name} (API nueva)
 * @param {Object} [props.colors] - Objeto con colores por yKey (hex)
 * @param {string} [props.title] - Título del gráfico
 * @param {number} [props.height=400] - Altura en píxeles
 * @param {boolean} [props.stacked=false] - Si true, áreas apiladas
 * @param {string} [props.className] - Clases CSS adicionales
 */
export default function AreaChart({
  data = [],
  xKey,
  yKeys,
  areas,
  colors = {},
  title,
  height = 400,
  stacked = false,
  className
}) {
  const [isDark] = useDarkMode();

  const defaultColors = [
    '#3b82f6', // blue
    '#ef4444', // red
    '#f59e0b', // amber
    '#10b981', // green
    '#8b5cf6', // purple
    '#06b6d4'  // cyan
  ];

  // Soportar ambas APIs: yKeys+colors o areas
  const areaData = areas || (yKeys || []).map((key, index) => ({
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
        <RechartsAreaChart
          data={data}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <defs>
            {areaData.map((area) => (
              <linearGradient
                key={area.key}
                id={`gradient-${area.key}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="5%" stopColor={area.color} stopOpacity={0.8} />
                <stop offset="95%" stopColor={area.color} stopOpacity={0.1} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={themeColors.grid} />
          <XAxis
            dataKey={xKey}
            stroke={themeColors.axis}
            style={{ fontSize: '12px', fill: themeColors.axis }}
          />
          <YAxis
            stroke={themeColors.axis}
            style={{ fontSize: '12px', fill: themeColors.axis }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: themeColors.tooltipBg,
              border: `1px solid ${themeColors.tooltipBorder}`,
              borderRadius: '8px',
              padding: '12px',
              color: themeColors.tooltipText
            }}
          />
          <Legend
            wrapperStyle={{ paddingTop: '20px' }}
          />
          {areaData.map((area) => (
            <Area
              key={area.key}
              type="monotone"
              dataKey={area.key}
              stroke={area.color}
              fill={`url(#gradient-${area.key})`}
              strokeWidth={2}
              stackId={stacked ? 'stack' : undefined}
              name={area.name || area.key}
            />
          ))}
        </RechartsAreaChart>
      </ResponsiveContainer>
    </div>
  );
}

AreaChart.propTypes = {
  data: PropTypes.arrayOf(PropTypes.object),
  xKey: PropTypes.string.isRequired,
  yKeys: PropTypes.arrayOf(PropTypes.string),
  areas: PropTypes.arrayOf(PropTypes.shape({
    key: PropTypes.string.isRequired,
    color: PropTypes.string.isRequired,
    name: PropTypes.string
  })),
  colors: PropTypes.object,
  title: PropTypes.string,
  height: PropTypes.number,
  stacked: PropTypes.bool,
  className: PropTypes.string
};
