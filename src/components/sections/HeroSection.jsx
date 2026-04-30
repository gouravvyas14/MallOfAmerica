import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { scrollToSection } from '../../hooks/useActiveSection';
import { KEY_STATS } from '../../data/mallData';
import ClipReveal from '../ui/ClipReveal';

const BASE_DELAY = 0.4;

export default function HeroSection({ splashDone }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const textY   = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const imgY    = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const opacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const d = splashDone ? BASE_DELAY : BASE_DELAY + 0.3;

  return (
    <section id="hero" ref={ref} style={{
      position: 'relative', height: '100vh',
      background: 'var(--c-void)', overflow: 'hidden',
      display: 'flex', flexDirection: 'column',
    }}>
      {/* Full-bleed background image — much more visible now */}
      <motion.div style={{ position: 'absolute', inset: 0, y: imgY }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1920&q=80)',
          backgroundSize: 'cover', backgroundPosition: 'center',
          opacity: 0.28,
        }} />
        {/* Warm cinematic grade */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, rgba(7,6,4,0.55) 0%, rgba(7,6,4,0.2) 45%, rgba(7,6,4,0.7) 100%)',
        }} />
      </motion.div>

      {/* Gold dot grid — faint */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(circle, rgba(200,164,84,0.1) 1px, transparent 1px)',
        backgroundSize: '40px 40px', opacity: 0.4,
      }} />

      {/* Diagonal accent */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={splashDone ? { scaleX: 1, opacity: 0.3 } : {}}
        transition={{ duration: 2, delay: d + 1.1, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'absolute', top: '40%', left: '54%', right: 0, height: 1,
          background: 'linear-gradient(to right, var(--c-gold), transparent)',
          transformOrigin: 'left', zIndex: 2,
        }}
      />

      {/* Watermark */}
      <div aria-hidden style={{
        position: 'absolute', right: '-3vw', bottom: '8vh',
        fontFamily: 'Cormorant Garamond', fontWeight: 300,
        fontSize: 'clamp(220px, 36vw, 600px)',
        color: 'rgba(200,164,84,0.025)',
        lineHeight: 1, userSelect: 'none', pointerEvents: 'none',
        letterSpacing: '-0.04em',
      }}>40M</div>

      {/* Main content */}
      <motion.div style={{
        flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center',
        position: 'relative', zIndex: 10,
        padding: '0 6vw', paddingTop: 80,
        y: textY, opacity,
      }}>
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          animate={splashDone ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, delay: d, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: '2rem' }}
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={splashDone ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: d - 0.05 }}
            style={{ width: 44, height: 1, background: 'var(--c-gold)', transformOrigin: 'left', flexShrink: 0 }}
          />
          <span className="eyebrow">Bloomington, Minnesota · Est. 1992</span>
        </motion.div>

        {/* Mega headline — clip reveal */}
        <div style={{
          fontFamily: 'Cormorant Garamond', fontWeight: 300,
          fontSize: 'clamp(72px, 13vw, 220px)',
          lineHeight: 0.87, letterSpacing: '-0.03em',
        }}>
          <div style={{ overflow: 'hidden' }}>
            <motion.div
              initial={{ y: '105%' }}
              animate={splashDone ? { y: 0 } : {}}
              transition={{ duration: 1.1, delay: d + 0.1, ease: [0.22, 1, 0.36, 1] }}
              style={{ color: 'var(--c-cream)' }}
            >MALL OF</motion.div>
          </div>
          <div style={{ overflow: 'hidden' }}>
            <motion.div
              initial={{ y: '105%' }}
              animate={splashDone ? { y: 0 } : {}}
              transition={{ duration: 1.1, delay: d + 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="gold-text" style={{ fontStyle: 'italic' }}
            >AMERICA</motion.div>
          </div>
        </div>

        {/* Sweep rule + single CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={splashDone ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: d + 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: 'flex', alignItems: 'center', gap: 20, marginTop: '2.5rem' }}
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={splashDone ? { scaleX: 1 } : {}}
            transition={{ duration: 1.2, delay: d + 0.55 }}
            style={{ width: 44, height: 1, background: 'var(--c-gold)', transformOrigin: 'left', flexShrink: 0 }}
          />
          <motion.button
            onClick={() => scrollToSection('overview')}
            whileHover={{ scale: 1.03, y: -2, background: '#E8C86C' }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.22 }}
            style={{
              background: '#C8A454', color: '#000',
              border: 'none', padding: '14px 36px',
              fontFamily: 'Outfit', fontSize: '0.64rem',
              fontWeight: 700, letterSpacing: '0.18em',
              textTransform: 'uppercase', cursor: 'none',
            }}
          >
            Explore the Opportunity
          </motion.button>
          <motion.button
            onClick={() => scrollToSection('contact')}
            whileHover={{ color: '#C8A454', x: 2 }}
            transition={{ duration: 0.2 }}
            style={{
              background: 'transparent', border: 'none',
              fontFamily: 'Outfit', fontSize: '0.62rem',
              fontWeight: 500, letterSpacing: '0.14em',
              textTransform: 'uppercase', cursor: 'none',
              color: '#6E6860',
            }}
          >
            Contact Leasing →
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Stat strip */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={splashDone ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, delay: d + 0.85 }}
        style={{
          position: 'relative', zIndex: 10,
          background: 'rgba(5,4,2,0.88)',
          backdropFilter: 'blur(24px)',
          borderTop: '1px solid rgba(200,164,84,0.1)',
          display: 'flex',
        }}
      >
        {KEY_STATS.map((s, i) => (
          <div key={i} style={{
            flex: 1, padding: '22px 12px',
            borderRight: i < KEY_STATS.length - 1 ? '1px solid rgba(200,164,84,0.07)' : 'none',
            textAlign: 'center',
          }}>
            <div style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: 'clamp(1.1rem, 2vw, 1.7rem)', color: 'var(--c-gold)', lineHeight: 1 }}>
              {s.value}{s.suffix}
            </div>
            <div style={{ fontFamily: 'Outfit', fontSize: '0.5rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(200,164,84,0.38)', marginTop: 6 }}>
              {s.label}
            </div>
          </div>
        ))}
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={splashDone ? { opacity: 1 } : {}}
        transition={{ delay: d + 1.6 }}
        style={{ position: 'absolute', bottom: 80, right: '5.5vw', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}
      >
        <span style={{ fontFamily: 'Outfit', fontSize: '0.46rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: 'rgba(200,164,84,0.35)', writingMode: 'vertical-rl' }}>Scroll</span>
        <div style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, var(--c-gold), transparent)', animation: 'pulse-line 2s ease-in-out infinite' }} />
      </motion.div>
    </section>
  );
}
