import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';

/**
 * Input — Styled form input with optional icon, label, error, and
 *         password visibility toggle.
 *
 * @param {object}  props
 * @param {string}  props.label       — Field label
 * @param {string}  props.type        — Input type (text, email, password …)
 * @param {string}  props.value       — Controlled value
 * @param {Function} props.onChange    — Change handler
 * @param {string}  props.placeholder — Placeholder text
 * @param {string}  props.error       — Validation error message
 * @param {React.ElementType} props.icon — Lucide icon component
 * @param {string}  props.className   — Extra Tailwind classes on wrapper
 */

const Input = ({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  icon: Icon,
  className = '',
  ...rest
}) => {
  /* ── Password visibility toggle ────────────────────────────────── */
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const resolvedType = isPassword && showPassword ? 'text' : type;

  return (
    <motion.div
      className={`w-full ${className}`}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Label */}
      {label && (
        <label className="block text-sm font-medium text-slate-300 mb-1.5">
          {label}
        </label>
      )}

      {/* Input wrapper */}
      <div className="relative">
        {/* Leading icon */}
        {Icon && (
          <Icon
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />
        )}

        <input
          type={resolvedType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`
            w-full bg-white/5 border border-white/10 rounded-xl
            px-4 py-3 text-white placeholder-slate-500
            focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50
            transition-all duration-200
            ${Icon ? 'pl-11' : ''}
            ${isPassword ? 'pr-11' : ''}
            ${error ? 'border-red-400/60 focus:border-red-400 focus:ring-red-400/30' : ''}
          `}
          {...rest}
        />

        {/* Password toggle */}
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
            tabIndex={-1}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>

      {/* Error message */}
      {error && (
        <p className="text-sm text-red-400 mt-1">{error}</p>
      )}
    </motion.div>
  );
};

export default Input;
