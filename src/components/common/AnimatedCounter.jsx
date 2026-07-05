import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

/**
 * AnimatedCounter — Smoothly counts from 0 to a target value.
 *
 * Uses requestAnimationFrame with ease-out interpolation and
 * formats the displayed number with locale-aware commas.
 *
 * @param {object}  props
 * @param {number}  props.value     — Target number to count to
 * @param {number}  props.duration  — Animation duration in ms
 * @param {string}  props.prefix    — Text before the number (e.g. '$')
 * @param {string}  props.suffix    — Text after the number (e.g. '%')
 * @param {string}  props.className — Extra Tailwind classes
 */

/* ── Ease-out function (deceleration curve) ────────────────────────── */

const easeOut = (t) => 1 - Math.pow(1 - t, 3);

/* ── Component ─────────────────────────────────────────────────────── */

const AnimatedCounter = ({
  value,
  duration = 2000,
  prefix = '',
  suffix = '',
  className = '',
}) => {
  const [displayValue, setDisplayValue] = useState(0);
  const frameRef = useRef(null);

  useEffect(() => {
    const startTime = performance.now();
    const startValue = 0;
    const endValue = value;

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1); // 0 → 1
      const easedProgress = easeOut(progress);

      setDisplayValue(Math.round(startValue + (endValue - startValue) * easedProgress));

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      }
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [value, duration]);

  return (
    <motion.span
      className={className}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {prefix}
      {displayValue.toLocaleString()}
      {suffix}
    </motion.span>
  );
};

export default AnimatedCounter;
