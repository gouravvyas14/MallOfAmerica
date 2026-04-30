import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * Wraps children in a 3-D mouse-tracking tilt effect.
 * strength: max rotation degrees (default 12)
 * glare: show a subtle light-sweep on the card face
 */
export default function TiltCard({ children, strength = 12, glare = true, style = {}, className = '' }) {
  const ref = useRef(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const spring = { stiffness: 280, damping: 22 };
  const rotateY = useSpring(rawX, spring);
  const rotateX = useSpring(rawY, spring);

  // glare position follows cursor
  const glareX = useTransform(rawX, [-strength, strength], ['0%', '100%']);
  const glareY = useTransform(rawY, [-strength, strength], ['100%', '0%']);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const { left, top, width, height } = el.getBoundingClientRect();
    const x = ((e.clientX - left) / width - 0.5) * 2;   // -1 → +1
    const y = ((e.clientY - top)  / height - 0.5) * 2;
    rawX.set(x * strength);
    rawY.set(-y * strength);
  };

  const onLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        perspective: 'var(--perspective)',
        position: 'relative',
        ...style,
      }}
      className={className}
    >
      {/* Card face — slightly pushed forward in Z so children sit "above" the perspective plane */}
      <div style={{ transform: 'translateZ(0px)', transformStyle: 'preserve-3d' }}>
        {children}
      </div>

      {/* Glare sweep */}
      {glare && (
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            borderRadius: 'inherit',
            background: useTransform(
              [glareX, glareY],
              ([gx, gy]) =>
                `radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.08) 0%, transparent 60%)`
            ),
            zIndex: 2,
          }}
        />
      )}
    </motion.div>
  );
}
