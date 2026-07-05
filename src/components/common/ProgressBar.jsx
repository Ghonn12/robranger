import { motion } from 'framer-motion';

/**
 * ProgressBar — Animated horizontal progress bar.
 *
 * @param {object}  props
 * @param {number}  props.value      — Progress percentage (0–100)
 * @param {boolean} props.showLabel  — Show percentage text above bar
 * @param {'sm'|'md'|'lg'} props.size — Bar thickness
 * @param {string}  props.color      — Tailwind colour name (e.g. 'indigo', 'emerald')
 * @param {string}  props.className  — Extra Tailwind classes
 */

/* ── Size map ──────────────────────────────────────────────────────── */

const sizeStyles = {
  sm: 'h-1.5',
  md: 'h-2.5',
  lg: 'h-4',
};

/* ── Colour gradient map ───────────────────────────────────────────── */

const colorGradients = {
  indigo:  'from-indigo-500 to-purple-500',
  purple:  'from-purple-500 to-purple-400',
  cyan:    'from-cyan-500 to-cyan-400',
  amber:   'from-amber-500 to-amber-400',
  emerald: 'from-emerald-500 to-emerald-400',
  rose:    'from-rose-500 to-rose-400',
};

/* ── Component ─────────────────────────────────────────────────────── */

const ProgressBar = ({
  value = 0,
  showLabel = false,
  size = 'md',
  color = 'indigo',
  className = '',
}) => {
  /* Clamp between 0 and 100 */
  const clampedValue = Math.min(100, Math.max(0, value));
  const gradient = colorGradients[color] || colorGradients.indigo;

  return (
    <div className={`w-full ${className}`}>
      {/* Optional percentage label */}
      {showLabel && (
        <div className="flex justify-end mb-1">
          <span className="text-xs font-medium text-slate-400">
            {Math.round(clampedValue)}%
          </span>
        </div>
      )}

      {/* Track */}
      <div
        className={`
          w-full bg-white/10 rounded-full overflow-hidden
          ${sizeStyles[size] || sizeStyles.md}
        `}
      >
        {/* Animated fill */}
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${gradient}`}
          initial={{ width: '0%' }}
          animate={{ width: `${clampedValue}%` }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
