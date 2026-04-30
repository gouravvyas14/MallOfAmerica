import { useState, useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';

const SIZES = {
  xl: 'clamp(3.5rem, 6vw, 6rem)',
  lg: 'clamp(2.5rem, 4vw, 4rem)',
  md: 'clamp(1.75rem, 3vw, 2.75rem)',
  sm: 'clamp(1.4rem, 2.5vw, 2rem)',
};

export default function AnimatedStat({ value, suffix = '', label, description, size = 'lg' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const target = parseFloat(value);
    const steps = 60;
    const duration = 1800;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const eased = 1 - Math.pow(1 - step / steps, 2);
      const cur = target * eased;
      setCount(target % 1 !== 0 ? parseFloat(cur.toFixed(1)) : Math.round(cur));
      if (step >= steps) clearInterval(timer);
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <div ref={ref}>
      <div style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: SIZES[size], color: 'var(--c-gold)', lineHeight: 1, letterSpacing: '-0.02em' }}>
        {count % 1 !== 0 ? count.toFixed(1) : count.toLocaleString()}{suffix}
      </div>
      {label && (
        <div style={{ fontFamily: 'Outfit', fontSize: '0.7rem', fontWeight: 500, color: 'var(--c-cream)', marginTop: 7, letterSpacing: '0.04em' }}>
          {label}
        </div>
      )}
      {description && (
        <div style={{ fontFamily: 'Outfit', fontSize: '0.64rem', color: 'var(--c-grey)', marginTop: 3, fontWeight: 300 }}>
          {description}
        </div>
      )}
    </div>
  );
}
