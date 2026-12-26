// Animation primitives built on Motion (MIT, motion.dev).
// Everything respects the visitor's reduced-motion setting through <MotionConfig reducedMotion="user"> in main.jsx.
import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'motion/react';

export const ease = [0.2, 0.7, 0.2, 1];

/** Fades and lifts its children into place the first time they scroll into view. */
export function Reveal({ children, delay = 0, y = 18, as = 'div', className, style, id }) {
  const M = motion[as];
  return (
    <M
      id={id}
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.6, ease, delay }}
    >
      {children}
    </M>
  );
}

/** Staggers a list of children into view. */
export function Stagger({ children, className, style, gap = 0.07 }) {
  return (
    <motion.div
      className={className}
      style={style}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      variants={{ show: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </motion.div>
  );
}
export const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

/** Splits "$850M", "−45%", "6 mo → 3 wk" into prefix / first number / suffix so the number can animate. */
function parse(text) {
  const m = String(text).match(/^(.*?)(-?\d[\d,]*\.?\d*)(.*)$/s);
  if (!m) return null;
  const raw = m[2].replace(/,/g, '');
  return { pre: m[1], num: parseFloat(raw), dec: (raw.split('.')[1] || '').length, comma: m[2].includes(','), post: m[3] };
}
function fmt(n, p) {
  const s = n.toFixed(p.dec);
  return p.comma ? Number(s).toLocaleString('en-US', { minimumFractionDigits: p.dec }) : s;
}

/**
 * Animates a figure. With a string ("$850M") it counts up once when scrolled into view.
 * With a number it tweens from the previous value whenever the value changes (used by the demos).
 */
export function AnimatedNumber({ value, format = (n) => Math.round(n).toString(), duration = 0.6 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -40px 0px' });
  const reduce = useReducedMotion();
  const isNum = typeof value === 'number';
  const parsed = isNum ? null : parse(value);
  const target = isNum ? value : parsed?.num;
  const [shown, setShown] = useState(isNum ? value : 0);
  const current = useRef(shown); // what is on screen right now; every animation starts from here

  useEffect(() => {
    if (target == null || Number.isNaN(target)) return;
    if (!isNum && !inView) return;
    if (reduce || current.current === target) { current.current = target; setShown(target); return; }
    const ctl = animate(current.current, target, {
      duration: isNum ? duration : 1.1,
      ease,
      onUpdate: (v) => { current.current = v; setShown(v); },
    });
    return () => ctl.stop();
  }, [target, inView, reduce, isNum, duration]);

  if (!isNum && !parsed) return <span ref={ref}>{value}</span>;
  return (
    <span ref={ref} style={{ fontVariantNumeric: 'tabular-nums' }}>
      {isNum ? format(shown) : `${parsed.pre}${fmt(shown, parsed)}${parsed.post}`}
    </span>
  );
}

/** Route-level transition. Keyed by pathname from App.jsx. */
export function Page({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.35, ease }}
    >
      {children}
    </motion.div>
  );
}
