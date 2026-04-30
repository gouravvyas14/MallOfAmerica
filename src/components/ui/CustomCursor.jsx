import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const isTouch = window.matchMedia('(pointer: coarse)').matches;

  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const mX = useMotionValue(-200);
  const mY = useMotionValue(-200);

  const ringX = useSpring(mX, { stiffness: 160, damping: 20, mass: 0.5 });
  const ringY = useSpring(mY, { stiffness: 160, damping: 20, mass: 0.5 });

  useEffect(() => {
    if (isTouch) return;
    const onMove = (e) => { mX.set(e.clientX); mY.set(e.clientY); };
    const onOver = (e) => {
      setVisible(true);
      setHovering(!!e.target.closest('button, a, input, textarea, select, [role="button"]'));
    };
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [mX, mY, isTouch]);

  if (isTouch) return null;

  return (
    <>
      {/* Dot — tracks directly */}
      <motion.div
        style={{
          position: 'fixed', zIndex: 99999, pointerEvents: 'none',
          x: mX, y: mY,
          translateX: '-50%', translateY: '-50%',
        }}
      >
        <motion.div
          animate={{ width: hovering ? 0 : 7, height: hovering ? 0 : 7, opacity: visible ? 1 : 0 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          style={{ borderRadius: '50%', background: 'var(--c-gold)' }}
        />
      </motion.div>

      {/* Ring — spring-lagged */}
      <motion.div
        style={{
          position: 'fixed', zIndex: 99998, pointerEvents: 'none',
          x: ringX, y: ringY,
          translateX: '-50%', translateY: '-50%',
        }}
      >
        <motion.div
          animate={{
            width:   hovering ? 56 : 36,
            height:  hovering ? 56 : 36,
            opacity: visible ? (hovering ? 0.8 : 0.35) : 0,
          }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          style={{
            borderRadius: '50%',
            border: `1px solid ${hovering ? 'rgba(200,164,84,0.9)' : 'var(--c-gold)'}`,
          }}
        />
      </motion.div>
    </>
  );
}
