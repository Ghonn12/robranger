/**
 * LoadingSkeleton — Placeholder shimmer skeleton for loading states.
 *
 * Uses the `.skeleton` CSS class defined in index.css for the
 * animated shimmer gradient.
 *
 * @param {object}  props
 * @param {'text'|'card'|'avatar'|'chart'} props.variant — Shape preset
 * @param {number}  props.count     — Number of skeleton rows (text variant)
 * @param {string}  props.className — Extra Tailwind classes
 */

/* ── Width pattern for text lines (visual variety) ────────────────── */

const textWidths = ['w-full', 'w-5/6', 'w-4/6', 'w-3/4', 'w-2/3'];

/* ── Component ─────────────────────────────────────────────────────── */

const LoadingSkeleton = ({
  variant = 'text',
  count = 1,
  className = '',
}) => {
  /* ── Text variant: multiple shimmer lines ──────────────────────── */
  if (variant === 'text') {
    return (
      <div className={`space-y-3 ${className}`}>
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className={`
              skeleton bg-white/5 h-4 rounded
              ${textWidths[i % textWidths.length]}
            `}
          />
        ))}
      </div>
    );
  }

  /* ── Card variant ──────────────────────────────────────────────── */
  if (variant === 'card') {
    return (
      <div
        className={`skeleton bg-white/5 h-48 w-full rounded-2xl ${className}`}
      />
    );
  }

  /* ── Avatar variant ────────────────────────────────────────────── */
  if (variant === 'avatar') {
    return (
      <div
        className={`skeleton bg-white/5 w-12 h-12 rounded-full ${className}`}
      />
    );
  }

  /* ── Chart variant ─────────────────────────────────────────────── */
  if (variant === 'chart') {
    return (
      <div
        className={`skeleton bg-white/5 h-64 w-full rounded-2xl ${className}`}
      />
    );
  }

  /* Fallback */
  return null;
};

export default LoadingSkeleton;
