import { motion } from 'framer-motion';

/**
 * GlassCard — Glassmorphism-styled container.
 *
 * @param {object}  props
 * @param {React.ReactNode} props.children  — Card content
 * @param {string}  props.className         — Extra Tailwind classes
 * @param {boolean} props.hover             — Enable lift + glow on hover
 * @param {string}  props.padding           — Padding utility class (default 'p-6')
 * @param {Function} props.onClick          — Click handler
 */

const GlassCard = ({
  children,
  className = '',
  hover = false,
  padding = 'p-6',
  onClick,
}) => {
  /* ── Base classes shared by both static & hoverable variants ────── */
  const baseClasses = `
    bg-white/5 backdrop-blur-xl border border-white/10
    rounded-2xl overflow-hidden
    ${padding}
    ${onClick ? 'cursor-pointer' : ''}
    ${className}
  `;

  /* ── Hoverable variant uses motion.div ─────────────────────────── */
  if (hover) {
    return (
      <motion.div
        onClick={onClick}
        className={baseClasses}
        whileHover={{
          y: -4,
          boxShadow: '0 20px 40px rgba(99, 102, 241, 0.15)',
          borderColor: 'rgba(255, 255, 255, 0.15)',
        }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.div>
    );
  }

  /* ── Static variant — plain div ────────────────────────────────── */
  return (
    <div onClick={onClick} className={baseClasses}>
      {children}
    </div>
  );
};

export default GlassCard;
