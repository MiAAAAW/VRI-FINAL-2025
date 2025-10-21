import PropTypes from 'prop-types';
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Database,
  Users,
  FileText,
  Activity,
  Award,
  CheckCircle,
  Calendar,
  GraduationCap,
  User,
  Percent
} from 'lucide-react';
import { cn } from '../../lib/utils';

// Mapa de iconos disponibles
const iconMap = {
  database: Database,
  users: Users,
  user: User,
  'file-text': FileText,
  activity: Activity,
  award: Award,
  'check-circle': CheckCircle,
  calendar: Calendar,
  'trending-up': TrendingUp,
  'trending-down': TrendingDown,
  'graduation-cap': GraduationCap,
  percent: Percent
};

/**
 * KPICard - Tarjeta especializada para mostrar KPIs (Indicadores Clave de Performance)
 *
 * @param {Object} props
 * @param {Object} [props.kpi] - Objeto KPI completo (alternativa a props individuales)
 * @param {string} props.title - Título del KPI
 * @param {string|number} props.value - Valor principal del KPI
 * @param {string} [props.description] - Descripción o contexto del KPI
 * @param {'up'|'down'|'stable'} [props.trend] - Tendencia del indicador
 * @param {string} [props.icon] - Nombre del icono (de lucide-react)
 * @param {string} [props.color='#6366f1'] - Color del indicador (hex)
 * @param {string} [props.className] - Clases CSS adicionales
 */
export default function KPICard({
  kpi,
  title: propTitle,
  value: propValue,
  description: propDescription,
  trend: propTrend,
  icon: propIcon = 'activity',
  color: propColor = '#6366f1',
  className
}) {
  // Soportar ambas APIs: objeto kpi o props individuales
  const title = kpi?.titulo || propTitle;
  const value = kpi?.valor || propValue;
  const description = kpi?.descripcion || propDescription;
  const trend = kpi?.tendencia || propTrend;
  const icon = kpi?.icono || propIcon;
  const color = kpi?.color || propColor;
  const Icon = iconMap[icon] || Activity;

  const TrendIcon = trend === 'up'
    ? TrendingUp
    : trend === 'down'
    ? TrendingDown
    : Minus;

  const trendColors = {
    up: 'text-accent-600',
    down: 'text-red-600',
    stable: 'text-gray-400'
  };

  return (
    <div
      className={cn(
        'group relative glass-card overflow-hidden animate-scale-in',
        'hover:-translate-y-2',
        'transition-all duration-500 ease-out',
        className
      )}
      style={{
        borderRadius: 'var(--radius-xl)',
        padding: '1.75rem'
      }}
    >
      {/* Animated gradient background decoration - REMOVED for cleaner look */}

      {/* Sparkle effect - REMOVED for cleaner look */}

      <div className="relative z-10">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-base font-semibold text-secondary-600 dark:text-secondary-400 mb-3 transition-colors uppercase tracking-wide">
              {title}
            </p>
            <p
              className="font-extrabold mb-1"
              style={{
                fontSize: '3rem',
                lineHeight: '1.1',
                color: color
              }}
            >
              {value}
            </p>
          </div>

          <div
            className="group-hover:scale-110 group-hover:rotate-6 animate-float transition-all duration-500"
            style={{
              backgroundColor: `${color}05`,
              borderRadius: 'var(--radius-lg)',
              padding: '1rem',
              boxShadow: `0 2px 8px ${color}08`,
              border: `1px solid ${color}10`
            }}
          >
            <Icon
              className="w-9 h-9 group-hover:drop-shadow-lg"
              style={{ color }}
              strokeWidth={2.5}
            />
          </div>
        </div>

        {description && (
          <p
            className="text-sm font-semibold text-secondary-600 dark:text-secondary-400 leading-relaxed border-l-3 mt-4 transition-colors"
            style={{
              paddingLeft: '0.75rem',
              borderColor: `${color}30`,
              borderLeftWidth: '3px'
            }}
          >
            {description}
          </p>
        )}

        {trend && (
          <div
            className={cn(
              'flex items-center gap-2 font-medium px-3 py-1.5 w-fit mt-3 transition-colors',
              trend === 'up' && 'bg-accent-50/50 dark:bg-accent-900/20 text-accent-700 dark:text-accent-400',
              trend === 'down' && 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400',
              trend === 'stable' && 'bg-primary-100/20 dark:bg-secondary-700 text-secondary-600 dark:text-secondary-400'
            )}
            style={{
              fontSize: 'var(--font-size-xs)',
              borderRadius: 'var(--radius-full)'
            }}
          >
            <TrendIcon className="w-3.5 h-3.5" strokeWidth={2.5} />
            <span className="capitalize">{trend}</span>
          </div>
        )}
      </div>
    </div>
  );
}

KPICard.propTypes = {
  kpi: PropTypes.shape({
    titulo: PropTypes.string,
    valor: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    descripcion: PropTypes.string,
    tendencia: PropTypes.oneOf(['up', 'down', 'stable']),
    icono: PropTypes.string,
    color: PropTypes.string,
  }),
  title: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  description: PropTypes.string,
  trend: PropTypes.oneOf(['up', 'down', 'stable']),
  icon: PropTypes.string,
  color: PropTypes.string,
  className: PropTypes.string
};
