import { motion } from 'framer-motion';

/**
 * Button — Reusable animated button component.
 *
 * @param {object}  props
 * @param {React.ReactNode}  props.children    — Button label / content
 * @param {'primary'|'secondary'|'danger'|'ghost'} props.variant — Visual style
 * @param {'sm'|'md'|'lg'} props.size          — Sizing preset
 * @param {string}  props.className             — Extra Tailwind classes
 * @param {boolean} props.disabled              — Disable interactions
 * @param {boolean} props.loading               — Show spinner & disable
 * @param {React.ReactNode} props.icon          — Icon element rendered before label
 * @param {Function} props.onClick              — Click handler
 * @param {string}  props.type                  — HTML button type
 */

/* ── Style maps ────────────────────────────────────────────────────── */

const variantStyles = {
  primary:
    'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40',
  secondary:
    'bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20',
  danger:
    'bg-red-500/20 text-red-400 hover:bg-red-500/30',
  ghost:
    'transparent text-slate-300 hover:bg-white/5',
};

const sizeStyles = {
  sm: 'px-3 py-1.5 text-sm gap-1.5',
  md: 'px-5 py-2.5 gap-2',
  lg: 'px-8 py-3 text-lg gap-2.5',
};

/* ── Spinner SVG ───────────────────────────────────────────────────── */

const Spinner = () => (
  <svg
    className="animate-spin h-4 w-4"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    />
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
    />
  </svg>
);

/* ── Component ─────────────────────────────────────────────────────── */

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  loading = false,
  icon,
  onClick,
  type = 'button',
  ...rest
}) => {
  const isDisabled = disabled || loading;

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      whileHover={isDisabled ? {} : { scale: 1.02 }}
      whileTap={isDisabled ? {} : { scale: 0.98 }}
      className={`
        inline-flex items-center justify-center font-medium rounded-xl
        transition-all duration-200 cursor-pointer
        ${variantStyles[variant] || variantStyles.primary}
        ${sizeStyles[size] || sizeStyles.md}
        ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}
        ${className}
      `}
      {...rest}
    >
      {/* Loading spinner replaces the icon slot */}
      {loading ? <Spinner /> : icon && <span className="shrink-0">{icon}</span>}
      {children}
    </motion.button>
  );
};

export default Button;
