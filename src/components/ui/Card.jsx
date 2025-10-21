import PropTypes from 'prop-types';
import { cn } from '../../lib/utils';

/**
 * Card - Tarjeta base reutilizable con variantes de estilo
 *
 * @param {Object} props
 * @param {string} [props.title] - Título opcional de la tarjeta
 * @param {React.ReactNode} props.children - Contenido de la tarjeta
 * @param {string} [props.className] - Clases CSS adicionales
 * @param {'default'|'accent'|'danger'|'success'} [props.variant='default'] - Variante de estilo
 * @param {Function} [props.onClick] - Handler de click (hace la card clickeable)
 */
export default function Card({
  title,
  children,
  className,
  variant = 'default',
  onClick
}) {
  const variantStyles = {
    default: 'glass-card',
    accent: 'bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/40 dark:to-purple-800/50 border-2 border-purple-400/50 dark:border-purple-500/10 shadow-lg shadow-purple-200/50',
    danger: 'bg-gradient-to-br from-red-100 to-pink-100 dark:from-red-900/40 dark:to-pink-900/40 border-2 border-red-400/50 dark:border-red-500/10 shadow-lg shadow-red-200/50',
    success: 'bg-gradient-to-br from-emerald-100 to-green-100 dark:from-emerald-900/40 dark:to-green-800/50 border-2 border-emerald-400/50 dark:border-emerald-500/10 shadow-lg shadow-emerald-200/50'
  };

  const hoverStyles = onClick
    ? 'cursor-pointer hover:scale-[1.02] active:scale-[0.98]'
    : 'hover:scale-[1.005]';

  return (
    <div
      onClick={onClick}
      className={cn(
        'backdrop-blur-xl animate-fade-in-up',
        'hover:-translate-y-1',
        'transition-all duration-500 ease-out',
        variantStyles[variant],
        hoverStyles,
        className
      )}
      style={{
        borderRadius: 'var(--radius-xl)',
        padding: 'var(--spacing-xl)',
        transitionDuration: '400ms'
      }}
    >
      {title && (
        <h3
          className="heading-3 bg-gradient-to-r from-primary-600 via-accent-600 to-vintage-600 dark:from-primary-400 dark:via-accent-400 dark:to-vintage-400 bg-clip-text text-transparent mb-6 flex items-center gap-3 animate-fade-in-down"
        >
          <div
            className="animate-shimmer"
            style={{
              height: '4px',
              width: '48px',
              background: 'linear-gradient(90deg, #ec4899, #a855f7, #d946ef)',
              borderRadius: 'var(--radius-full)',
              boxShadow: '0 0 10px rgba(236, 72, 153, 0.5)'
            }}
          />
          {title}
        </h3>
      )}
      {children}
    </div>
  );
}

Card.propTypes = {
  title: PropTypes.string,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  variant: PropTypes.oneOf(['default', 'accent', 'danger', 'success']),
  onClick: PropTypes.func
};
