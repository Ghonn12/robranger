import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

/**
 * Modal — Animated dialog overlay with glassmorphism styling.
 *
 * @param {object}  props
 * @param {boolean} props.isOpen   — Controls visibility
 * @param {Function} props.onClose — Called when overlay or close button is clicked
 * @param {string}  props.title    — Header title text
 * @param {React.ReactNode} props.children — Modal body
 * @param {'sm'|'md'|'lg'} props.size     — Content width preset
 */

/* ── Size map ──────────────────────────────────────────────────────── */

const sizeStyles = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
};

/* ── Animation variants ────────────────────────────────────────────── */

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const contentVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0 },
};

/* ── Component ─────────────────────────────────────────────────────── */

const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
}) => (
  <AnimatePresence>
    {isOpen && (
      /* ── Overlay ─────────────────────────────────────────────────── */
      <motion.div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        variants={overlayVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
        transition={{ duration: 0.2 }}
        onClick={onClose}
      >
        {/* ── Content card ───────────────────────────────────────── */}
        <motion.div
          className={`
            w-full ${sizeStyles[size] || sizeStyles.md}
            bg-dark-800/95 backdrop-blur-xl border border-white/10
            rounded-2xl overflow-hidden shadow-2xl
          `}
          variants={contentVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          transition={{ duration: 0.25, ease: 'easeOut' }}
          onClick={(e) => e.stopPropagation()} // prevent close on content click
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
            <h3 className="text-lg font-semibold text-white">{title}</h3>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>
          </div>

          {/* Body */}
          <div className="px-6 py-5">{children}</div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

export default Modal;
