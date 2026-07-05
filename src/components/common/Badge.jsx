/**
 * Badge — Small pill-shaped tag for status / category labels.
 *
 * @param {object}  props
 * @param {React.ReactNode} props.children   — Badge text
 * @param {'success'|'warning'|'danger'|'info'|'primary'|'default'} props.variant
 * @param {string}  props.className          — Extra Tailwind classes
 * @param {React.ReactNode} props.icon       — Optional icon before text
 */

/* ── Variant colour map ────────────────────────────────────────────── */

const variantStyles = {
  success: 'bg-emerald-400/10 text-emerald-400 border border-emerald-400/20',
  warning: 'bg-amber-400/10 text-amber-400 border border-amber-400/20',
  danger:  'bg-red-400/10 text-red-400 border border-red-400/20',
  info:    'bg-cyan-400/10 text-cyan-400 border border-cyan-400/20',
  primary: 'bg-indigo-400/10 text-indigo-400 border border-indigo-400/20',
  default: 'bg-white/10 text-slate-300 border border-white/10',
};

/* ── Component ─────────────────────────────────────────────────────── */

const Badge = ({
  children,
  variant = 'default',
  className = '',
  icon,
}) => (
  <span
    className={`
      inline-flex items-center gap-1 px-2.5 py-0.5
      rounded-full text-xs font-medium
      ${variantStyles[variant] || variantStyles.default}
      ${className}
    `}
  >
    {icon && <span className="shrink-0">{icon}</span>}
    {children}
  </span>
);

export default Badge;
