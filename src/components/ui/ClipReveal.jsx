import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const CLIPS = {
  up:    { start: 'inset(100% 0 0% 0)', end: 'inset(0% 0 0% 0)', yStart: 24, yEnd: 0 },
  down:  { start: 'inset(0% 0 100% 0)', end: 'inset(0% 0 0% 0)', yStart: -24, yEnd: 0 },
  left:  { start: 'inset(0% 100% 0% 0)', end: 'inset(0% 0% 0% 0)', yStart: 0, yEnd: 0 },
  right: { start: 'inset(0% 0% 0% 100%)', end: 'inset(0% 0% 0% 0%)', yStart: 0, yEnd: 0 },
};

export default function ClipReveal({ children, delay = 0, direction = 'up', style, className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-6%' });
  const { start, end, yStart, yEnd } = CLIPS[direction];

  return (
    <div ref={ref} style={{ overflow: 'hidden', ...style }} className={className}>
      <motion.div
        initial={{ clipPath: start, y: yStart }}
        animate={inView ? { clipPath: end, y: yEnd } : {}}
        transition={{ duration: 1.05, delay, ease: [0.76, 0, 0.24, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
