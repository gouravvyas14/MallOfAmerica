import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { EVENTS_STATS } from '../../data/mallData';
import AnimatedStat from '../ui/AnimatedStat';
import ClipReveal from '../ui/ClipReveal';
import RevealBlock from '../ui/RevealBlock';
import { scrollToSection } from '../../hooks/useActiveSection';

/* Visual venue cards — image-driven */
const VENUE_VISUALS = [
  {
    img: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=800&q=80',
    name: 'The Rotunda',
    cap: '1,500+',
    use: 'Concerts · Launches',
  },
  {
    img: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
    name: 'Exhibition Center',
    cap: '5,000+',
    use: 'Trade Shows · Conferences',
  },
  {
    img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
    name: 'East Garden',
    cap: '800+',
    use: 'Fashion Shows · Galas',
  },
  {
    img: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80',
    name: 'Inline Activations',
    cap: '120K+ daily',
    use: 'Pop-Ups · Brand Moments',
  },
];

export default function EventsSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);

  return (
    <section id="events" ref={ref} style={{
      minHeight: '100vh', position: 'relative',
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
      overflow: 'hidden',
    }}>
      {/* Parallax bg — visible at 25% */}
      <motion.div style={{ position: 'absolute', inset: 0, scale: imgScale, transformOrigin: 'center' }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1920&q=75)',
          backgroundSize: 'cover', backgroundPosition: 'center 40%',
          opacity: 0.18,
        }} />
      </motion.div>
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(7,6,4,0.97) 0%, rgba(7,6,4,0.88) 55%, rgba(7,6,4,0.7) 100%)' }} />

      <div style={{ position: 'relative', zIndex: 10, padding: '100px 6vw', maxWidth: 1440, margin: '0 auto', width: '100%' }}>
        <RevealBlock delay={0} y={12} blur={false} style={{ marginBottom: '0.75rem' }}>
          <div className="chapter-label">Chapter 05 — The Platform</div>
        </RevealBlock>

        {/* Header + stats */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '2rem', marginBottom: '3rem' }}>
          <div style={{
            fontFamily: 'Cormorant Garamond', fontWeight: 300,
            fontSize: 'clamp(2.8rem, 6vw, 5.5rem)', lineHeight: 0.9,
          }}>
            <ClipReveal delay={0.06}>
              <span style={{ color: 'var(--c-cream)' }}>The stage</span>
            </ClipReveal>
            <ClipReveal delay={0.2}>
              <span className="gold-text" style={{ fontStyle: 'italic' }}>is yours.</span>
            </ClipReveal>
          </div>

          {/* Stats row */}
          <RevealBlock delay={0.2} y={20}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, background: 'rgba(200,164,84,0.05)' }}>
              {EVENTS_STATS.map((s, i) => (
                <div key={s.label} style={{ background: 'rgba(7,6,4,0.75)', padding: '1.1rem 1.4rem', textAlign: 'center' }}>
                  <AnimatedStat value={s.value} suffix={s.suffix} label={s.label} size="sm" />
                </div>
              ))}
            </div>
          </RevealBlock>
        </div>

        {/* Venue image grid — 4 photos */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 3, marginBottom: '2rem' }}>
          {VENUE_VISUALS.map((v, i) => (
            <RevealBlock key={v.name} delay={0.1 + i * 0.1} y={32} blur={false}>
              <motion.div
                whileHover="hovered"
                style={{ position: 'relative', overflow: 'hidden', height: 'clamp(200px, 28vh, 340px)' }}
              >
                <motion.div
                  variants={{ hovered: { scale: 1.06 } }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: `url(${v.img})`,
                    backgroundSize: 'cover', backgroundPosition: 'center',
                  }}
                />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(7,6,4,0.92) 0%, rgba(7,6,4,0.1) 50%)',
                }} />
                {/* Capacity badge top-right */}
                <div style={{
                  position: 'absolute', top: 12, right: 12,
                  fontFamily: 'Outfit', fontSize: '0.66rem', fontWeight: 700,
                  color: 'var(--c-gold)', background: 'rgba(7,6,4,0.7)',
                  backdropFilter: 'blur(8px)',
                  padding: '4px 10px',
                  border: '1px solid rgba(200,164,84,0.2)',
                }}>{v.cap}</div>
                {/* Bottom text */}
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1rem' }}>
                  <div style={{ fontFamily: 'Outfit', fontSize: '0.58rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--c-cream)', marginBottom: 3 }}>
                    {v.name}
                  </div>
                  <div style={{ fontFamily: 'Outfit', fontSize: '0.5rem', color: 'rgba(200,164,84,0.5)', letterSpacing: '0.06em' }}>
                    {v.use}
                  </div>
                </div>
              </motion.div>
            </RevealBlock>
          ))}
        </div>

        <RevealBlock delay={0.4} y={16} blur={false}>
          <motion.button onClick={() => scrollToSection('contact')}
            whileHover={{ scale: 1.03, y: -2, background: '#C8A454', color: '#000000' }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.22 }}
            style={{
              background: 'transparent', border: '1px solid rgba(200,164,84,0.35)',
              color: '#C8A454', fontFamily: 'Outfit', fontSize: '0.66rem',
              fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase',
              padding: '13px 32px', cursor: 'none',
            }}>
            Book a Venue or Event
          </motion.button>
        </RevealBlock>
      </div>
    </section>
  );
}
