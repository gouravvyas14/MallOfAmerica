import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import AnimatedStat from '../ui/AnimatedStat';
import ClipReveal from '../ui/ClipReveal';
import RevealBlock from '../ui/RevealBlock';
import { KEY_STATS } from '../../data/mallData';

/* Visual zone images — story of the full destination */
const ZONES = [
  { img: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=600&q=75', label: 'Retail' },
  { img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=75', label: 'Dining' },
  { img: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=600&q=75', label: 'Entertainment' },
  { img: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=600&q=75', label: 'Events' },
];

export default function OverviewSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section id="overview" ref={ref} style={{
      minHeight: '100vh', background: 'var(--c-base)',
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
      padding: '100px 6vw', position: 'relative', overflow: 'hidden',
    }}>
      {/* Atmospheric aerial background */}
      <motion.div style={{ position: 'absolute', inset: 0, y: bgY }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1920&q=60)',
          backgroundSize: 'cover', backgroundPosition: 'center',
          opacity: 0.08,
        }} />
      </motion.div>

      <div className="section-number" style={{ right: '-4vw', top: '50%', transform: 'translateY(-50%)' }}>01</div>

      <RevealBlock delay={0} y={12} blur={false} style={{ marginBottom: '0.75rem' }}>
        <div className="chapter-label">Chapter 01 — The Numbers</div>
      </RevealBlock>

      {/* Headline */}
      <div style={{ marginBottom: '4rem' }}>
        <div style={{
          fontFamily: 'Cormorant Garamond', fontWeight: 300,
          fontSize: 'clamp(2.8rem, 6vw, 6rem)',
          lineHeight: 0.9, letterSpacing: '-0.03em',
          maxWidth: 700,
        }}>
          <ClipReveal delay={0.05}>
            <span style={{ color: 'var(--c-cream)' }}>40 million stories,</span>
          </ClipReveal>
          <ClipReveal delay={0.2}>
            <span className="gold-text" style={{ fontStyle: 'italic' }}>one address.</span>
          </ClipReveal>
        </div>
      </div>

      {/* Giant stat display — the visual centrepiece */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 1, background: 'rgba(200,164,84,0.07)',
        marginBottom: '2px',
        alignItems: 'stretch',
      }}>
        {KEY_STATS.map((s, i) => (
          <RevealBlock key={s.label} delay={0.08 + i * 0.1} y={32} scale={0.96} style={{ display: 'flex' }}>
            <motion.div
              whileHover={{ background: i === 0 ? '#1A1812' : '#121008' }}
              transition={{ duration: 0.25 }}
              style={{
                background: i === 0 ? 'var(--c-card)' : 'var(--c-surface)',
                borderTop: `2px solid ${i === 0 ? 'var(--c-gold)' : 'rgba(200,164,84,0.1)'}`,
                padding: '2.75rem 2rem',
                textAlign: 'center',
                /* Fixed equal height — prevents suffix wrapping from sizing one card differently */
                minHeight: 'clamp(210px, 28vh, 280px)',
                width: '100%',
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
              }}
            >
              <AnimatedStat value={s.value} suffix={s.suffix} label={s.label} size="xl" />
              <div style={{ fontFamily: 'Outfit', fontSize: '0.64rem', color: 'rgba(200,164,84,0.35)', marginTop: 8, fontWeight: 300 }}>
                {s.description}
              </div>
            </motion.div>
          </RevealBlock>
        ))}
      </div>

      {/* 4-zone image strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 2 }}>
        {ZONES.map((z, i) => (
          <RevealBlock key={z.label} delay={0.14 + i * 0.08} y={20} blur={false}>
            <div style={{ position: 'relative', overflow: 'hidden', height: 180 }}>
              <motion.div
                whileHover={{ scale: 1.07 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: 'absolute', inset: 0,
                  backgroundImage: `url(${z.img})`,
                  backgroundSize: 'cover', backgroundPosition: 'center',
                }}
              />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(7,6,4,0.82) 0%, rgba(7,6,4,0.1) 55%)',
              }} />
              <div style={{
                position: 'absolute', bottom: 14, left: 14,
                fontFamily: 'Outfit', fontSize: '0.58rem', fontWeight: 700,
                letterSpacing: '0.22em', textTransform: 'uppercase',
                color: 'var(--c-gold)',
              }}>{z.label}</div>
            </div>
          </RevealBlock>
        ))}
      </div>
    </section>
  );
}
