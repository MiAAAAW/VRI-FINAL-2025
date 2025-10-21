import PropTypes from 'prop-types';
import { cn } from '../../lib/utils';

/**
 * Badge - Insignia/etiqueta para mostrar estados, categorías o información breve
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - Contenido del badge
 * @param {'success'|'warning'|'error'|'info'|'neutral'} [props.variant='neutral'] - Variante de color
 * @param {string} [props.className] - Clases CSS adicionales
 */
export default function Badge({
  children,
  variant = 'neutral',
  className
}) {
  const variantStyles = {
    success: 'bg-emerald-200 dark:bg-emerald-900/40 text-emerald-900 dark:text-emerald-300 border-2 border-emerald-600/50 dark:border-emerald-600/40 font-semibold',
    warning: 'bg-amber-200 dark:bg-amber-900/40 text-amber-900 dark:text-amber-300 border-2 border-amber-600/50 dark:border-amber-600/40 font-semibold',
    error: 'bg-red-200 dark:bg-red-900/40 text-red-900 dark:text-red-300 border-2 border-red-600/50 dark:border-red-600/40 font-semibold',
    info: 'bg-blue-200 dark:bg-blue-900/40 text-blue-900 dark:text-blue-300 border-2 border-blue-600/50 dark:border-blue-600/40 font-semibold',
    neutral: 'bg-gray-200 dark:bg-gray-800/50 text-gray-900 dark:text-gray-300 border-2 border-gray-500/50 dark:border-gray-600/40 font-semibold',
    default: 'bg-gradient-to-r from-purple-200 to-pink-200 dark:from-purple-900/30 dark:to-pink-900/40 text-purple-900 dark:text-purple-300 border-2 border-purple-600/50 dark:border-purple-600/40 font-semibold'
  };

  return (
    <span
      className={cn(
        'inline-flex items-center font-medium border',
        'transition-all',
        variantStyles[variant],
        className
      )}
      style={{
        paddingLeft: 'var(--spacing-md)',
        paddingRight: 'var(--spacing-md)',
        paddingTop: 'var(--spacing-xs)',
        paddingBottom: 'var(--spacing-xs)',
        borderRadius: 'var(--radius-full)',
        fontSize: 'var(--font-size-xs)',
        fontWeight: 'var(--font-weight-semibold)',
        transitionDuration: 'var(--transition-base)'
      }}
    >
      {children}
    </span>
  );
}

Badge.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['success', 'warning', 'error', 'info', 'neutral', 'default']),
  className: PropTypes.string
};
