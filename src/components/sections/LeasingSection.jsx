import { useRef } from 'react';
import { motion } from 'framer-motion';
import { LEASING_PATHS } from '../../data/mallData';
import { scrollToSection } from '../../hooks/useActiveSection';
import ClipReveal from '../ui/ClipReveal';
import RevealBlock from '../ui/RevealBlock';

/* Real space images for each leasing tier */
const TIER_BG = [
  'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=900&q=80',
];

export default function LeasingSection() {
  return (
    <section id="leasing" style={{
      minHeight: '100vh', background: 'var(--c-surface)',
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
      padding: '100px 6vw', position: 'relative', overflow: 'hidden',
    }}>
      {/* Fine grid */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'linear-gradient(rgba(200,164,84,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(200,164,84,0.02) 1px, transparent 1px)',
        backgroundSize: '56px 56px',
      }} />

      <div className="section-number" style={{ right: '-2vw', top: '8vh' }}>06</div>

      <RevealBlock delay={0} y={12} blur={false} style={{ marginBottom: '0.75rem' }}>
        <div className="chapter-label">Chapter 06 — Find Your Space</div>
      </RevealBlock>

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div style={{
          fontFamily: 'Cormorant Garamond', fontWeight: 300,
          fontSize: 'clamp(2.8rem, 6vw, 5.5rem)', lineHeight: 0.9,
          marginBottom: '0.75rem',
        }}>
          <ClipReveal delay={0.06}>
            <span style={{ color: 'var(--c-cream)' }}>Your space</span>
          </ClipReveal>
          <ClipReveal delay={0.2}>
            <span className="gold-text" style={{ fontStyle: 'italic' }}>is waiting.</span>
          </ClipReveal>
        </div>
      </div>

      {/* Image cards — replace text cards entirely */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 3, alignItems: 'stretch' }}>
        {LEASING_PATHS.map((path, i) => (
          <RevealBlock key={path.tier} delay={0.1 + i * 0.13} y={44} scale={0.95} blur={false}>
            <motion.div
              whileHover="hovered"
              style={{
                position: 'relative', overflow: 'hidden',
                height: 'clamp(380px, 52vh, 580px)',
                display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
                border: `1px solid ${path.featured ? 'rgba(200,164,84,0.25)' : 'rgba(200,164,84,0.07)'}`,
              }}
            >
              {/* Background image */}
              <motion.div
                variants={{ hovered: { scale: 1.05 } }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: 'absolute', inset: 0,
                  backgroundImage: `url(${TIER_BG[i]})`,
                  backgroundSize: 'cover', backgroundPosition: 'center',
                }}
              />
              {/* Dark gradient overlay */}
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(7,6,4,0.97) 0%, rgba(7,6,4,0.55) 50%, rgba(7,6,4,0.15) 100%)',
              }} />
              {/* Gold top accent on featured */}
              {path.featured && (
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'var(--c-gold)' }} />
              )}
              {/* "Most Popular" tag */}
              {path.featured && (
                <div style={{
                  position: 'absolute', top: 16, right: 16,
                  background: 'var(--c-gold)', color: '#000',
                  fontFamily: 'Outfit', fontSize: '0.5rem', fontWeight: 700,
                  letterSpacing: '0.14em', textTransform: 'uppercase', padding: '4px 12px',
                }}>Most Popular</div>
              )}

              {/* Content overlay */}
              <div style={{ position: 'relative', zIndex: 2, padding: '2rem' }}>
                <div style={{ fontFamily: 'Outfit', fontSize: '0.52rem', fontWeight: 700, letterSpacing: '0.26em', textTransform: 'uppercase', color: 'var(--c-gold)', marginBottom: '0.5rem' }}>
                  {path.tier}
                </div>
                <h3 style={{ fontFamily: 'Cormorant Garamond', fontWeight: 400, fontSize: 'clamp(1.35rem, 1.8vw, 1.75rem)', color: 'var(--c-cream)', lineHeight: 1.15, marginBottom: '0.85rem' }}>
                  {path.headline}
                </h3>

                {/* Key specs — 2 pills only */}
                <div style={{ display: 'flex', gap: 6, marginBottom: '1.25rem', flexWrap: 'wrap' }}>
                  {[path.duration, path.size].map(m => (
                    <span key={m} style={{
                      fontFamily: 'Outfit', fontSize: '0.58rem', fontWeight: 500,
                      color: 'var(--c-grey)', background: 'rgba(200,164,84,0.08)',
                      border: '1px solid rgba(200,164,84,0.15)', padding: '3px 10px',
                    }}>{m}</span>
                  ))}
                </div>

                <motion.button
                  onClick={() => scrollToSection('contact')}
                  whileHover={path.featured
                    ? { scale: 1.02, background: '#E8C86C' }
                    : { scale: 1.02, background: '#C8A454', color: '#000000' }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.22 }}
                  style={{
                    background: path.featured ? '#C8A454' : 'transparent',
                    color: path.featured ? '#000000' : '#C8A454',
                    border: `1px solid ${path.featured ? '#C8A454' : 'rgba(200,164,84,0.35)'}`,
                    fontFamily: 'Outfit', fontSize: '0.6rem', fontWeight: 700,
                    letterSpacing: '0.14em', textTransform: 'uppercase',
                    padding: '10px 20px', cursor: 'none', width: '100%',
                  }}
                >{path.cta}</motion.button>
              </div>
            </motion.div>
          </RevealBlock>
        ))}
      </div>
    </section>
  );
}
