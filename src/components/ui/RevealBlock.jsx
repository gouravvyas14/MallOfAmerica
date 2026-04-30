import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function RevealBlock({
  children,
  delay = 0,
  y = 32,
  blur = true,
  scale = 0.97,
  className,
  style,
  once = true,
  margin = '-8%',
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y, scale, filter: blur ? 'blur(8px)' : 'none' }}
      animate={inView ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' } : {}}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}
