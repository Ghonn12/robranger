/**
 * Avatar — Displays a user avatar image or coloured initials fallback.
 *
 * @param {object}  props
 * @param {string}  props.src      — Image URL (optional)
 * @param {string}  props.name     — User display name (used for initials + colour)
 * @param {'sm'|'md'|'lg'|'xl'} props.size — Size preset
 * @param {boolean} props.online   — Show green online indicator
 * @param {string}  props.className — Extra Tailwind classes
 */

/* ── Size map ──────────────────────────────────────────────────────── */

const sizeStyles = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-14 h-14 text-lg',
  xl: 'w-20 h-20 text-2xl',
};

/* ── Colour palette for initials fallback ─────────────────────────── */

const avatarColors = [
  'bg-indigo-500',
  'bg-purple-500',
  'bg-cyan-500',
  'bg-amber-500',
  'bg-emerald-500',
  'bg-rose-500',
];

/**
 * Simple hash to pick a deterministic colour from a name string.
 */
const getColorFromName = (name) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return avatarColors[Math.abs(hash) % avatarColors.length];
};

/**
 * Derive initials from a name.
 * - Multi-word: first letter of each word (max 2).
 * - Single word: first 2 characters.
 */
const getInitials = (name) => {
  if (!name) return '?';
  const words = name.trim().split(/\s+/);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
};

/* ── Online indicator dot sizes (relative to avatar size) ─────────── */

const dotSizes = {
  sm: 'w-2 h-2 border',
  md: 'w-3 h-3 border-2',
  lg: 'w-3.5 h-3.5 border-2',
  xl: 'w-4 h-4 border-2',
};

/* ── Component ─────────────────────────────────────────────────────── */

const Avatar = ({
  src,
  name = '',
  size = 'md',
  online,
  className = '',
}) => {
  const sizeClass = sizeStyles[size] || sizeStyles.md;

  return (
    <div className={`relative inline-flex shrink-0 ${className}`}>
      {src ? (
        /* ── Image avatar ─────────────────────────────────────────── */
        <img
          src={src}
          alt={name || 'Avatar'}
          className={`${sizeClass} rounded-full object-cover`}
        />
      ) : (
        /* ── Initials fallback ────────────────────────────────────── */
        <div
          className={`
            ${sizeClass} ${getColorFromName(name)}
            rounded-full flex items-center justify-center
            font-semibold text-white select-none
          `}
        >
          {getInitials(name)}
        </div>
      )}

      {/* ── Online dot indicator ─────────────────────────────────── */}
      {online && (
        <span
          className={`
            absolute bottom-0 right-0
            ${dotSizes[size] || dotSizes.md}
            bg-emerald-400 rounded-full border-dark-900
          `}
        />
      )}
    </div>
  );
};

export default Avatar;
