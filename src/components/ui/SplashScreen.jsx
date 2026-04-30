import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SplashScreen({ onComplete }) {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const exit = setTimeout(() => setGone(true), 2400);
    const done = setTimeout(() => onComplete?.(), 3100);
    return () => { clearTimeout(exit); clearTimeout(done); };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div
          key="splash"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          style={{
            position: 'fixed', inset: 0, zIndex: 99997,
            background: 'var(--c-void)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {/* Expanding radial glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.3 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'absolute', inset: 0, pointerEvents: 'none',
              background: 'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(200,164,84,0.09) 0%, transparent 70%)',
            }}
          />

          {/* Pulsing ring */}
          {[0, 0.6, 1.2].map((d, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, scale: 0.2 }}
              animate={{ opacity: [0, 0.25, 0], scale: [0.2, 1.8] }}
              transition={{ duration: 2.4, delay: d, ease: 'easeOut', repeat: Infinity, repeatDelay: 1 }}
              style={{
                position: 'absolute',
                width: 500, height: 500,
                borderRadius: '50%',
                border: '1px solid rgba(200,164,84,0.35)',
                pointerEvents: 'none',
              }}
            />
          ))}

          {/* Center text block */}
          <div style={{ position: 'relative', textAlign: 'center', padding: '0 5vw' }}>

            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              style={{
                fontFamily: 'Outfit', fontSize: '0.55rem',
                letterSpacing: '0.42em', textTransform: 'uppercase',
                color: 'var(--c-gold)', marginBottom: '2rem',
              }}
            >
              A Sales Presentation
            </motion.div>

            {/* "Mall of" — clip reveal */}
            <div style={{ overflow: 'hidden', lineHeight: 0.88 }}>
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  fontFamily: 'Cormorant Garamond', fontWeight: 300,
                  fontSize: 'clamp(56px, 11vw, 148px)',
                  letterSpacing: '-0.03em', color: 'var(--c-cream)',
                }}
              >
                Mall of
              </motion.div>
            </div>

            {/* "America." — gold italic clip reveal */}
            <div style={{ overflow: 'hidden', lineHeight: 0.88 }}>
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  fontFamily: 'Cormorant Garamond', fontWeight: 300, fontStyle: 'italic',
                  fontSize: 'clamp(56px, 11vw, 148px)',
                  letterSpacing: '-0.03em',
                  background: 'linear-gradient(115deg,#886010 0%,#E8C86C 45%,#886010 70%,#C8A454 100%)',
                  backgroundSize: '200% auto',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  animation: 'shimmer-gold 6s linear infinite',
                }}
              >
                America.
              </motion.div>
            </div>

            {/* Gold thin rule */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.4, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
              style={{
                height: 1, width: '100%',
                background: 'linear-gradient(to right, transparent, rgba(200,164,84,0.6), transparent)',
                margin: '2rem 0', transformOrigin: 'left',
              }}
            />

            {/* Progress bar */}
            <div style={{ height: 1, background: 'rgba(200,164,84,0.12)', overflow: 'hidden' }}>
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 2.2, delay: 0.3, ease: 'linear' }}
                style={{ height: '100%', background: 'rgba(200,164,84,0.45)' }}
              />
            </div>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              style={{
                fontFamily: 'Outfit', fontSize: '0.55rem', letterSpacing: '0.24em',
                textTransform: 'uppercase', color: 'rgba(200,164,84,0.35)',
                marginTop: '1.25rem',
              }}
            >
              Bloomington, Minnesota · Est. 1992
            </motion.div>
          </div>

          {/* Corner decorations */}
          {[
            { top: 32, left: 32 },
            { top: 32, right: 32 },
            { bottom: 32, left: 32 },
            { bottom: 32, right: 32 },
          ].map((pos, i) => (
            <motion.div key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
              style={{
                position: 'absolute', ...pos,
                width: 20, height: 20,
                borderTop: i < 2 ? '1px solid rgba(200,164,84,0.25)' : 'none',
                borderBottom: i >= 2 ? '1px solid rgba(200,164,84,0.25)' : 'none',
                borderLeft: i % 2 === 0 ? '1px solid rgba(200,164,84,0.25)' : 'none',
                borderRight: i % 2 === 1 ? '1px solid rgba(200,164,84,0.25)' : 'none',
                pointerEvents: 'none',
              }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
