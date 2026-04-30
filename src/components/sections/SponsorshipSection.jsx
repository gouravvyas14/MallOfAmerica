import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { AUDIENCE_DATA } from '../../data/mallData';
import { scrollToSection } from '../../hooks/useActiveSection';
import ClipReveal from '../ui/ClipReveal';
import RevealBlock from '../ui/RevealBlock';

const ORDERED_TIERS = [
  {
    label: 'Mid Tier',
    tier: 'Category Exclusive',
    tagline: 'Own Your Category',
    img: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80',
    stats: [{ v: '0', l: 'Competitor Presence' }, { v: '4', l: 'Flagship Events' }, { v: 'Season', l: 'Activation Space' }],
  },
  {
    label: 'Top Tier',
    tier: 'Presenting Partner',
    tagline: 'Own the Mall',
    img: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=800&q=80',
    stats: [{ v: '2M+', l: 'Email Subscribers' }, { v: '365', l: 'Days of Presence' }, { v: '100%', l: 'Category Exclusivity' }],
    featured: true,
  },
  {
    label: 'Entry Tier',
    tier: 'Activating Partner',
    tagline: 'Make a Moment',
    img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
    stats: [{ v: '10K+', l: 'Weekend Reach' }, { v: '1–3', l: 'Events' }, { v: 'Live', l: 'Social Amplification' }],
  },
];

export default function SponsorshipSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-8%' });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <section id="sponsorship" ref={ref} style={{
      minHeight: '100vh', background: 'var(--c-base)',
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
      padding: '100px 6vw', position: 'relative', overflow: 'hidden',
    }}>
      {/* Subtle background */}
      <motion.div style={{ position: 'absolute', inset: 0, y: bgY, pointerEvents: 'none' }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=1920&q=60)',
          backgroundSize: 'cover', backgroundPosition: 'center',
          opacity: 0.05,
        }} />
      </motion.div>

      <div className="section-number" style={{ right: '-2vw', bottom: '8vh' }}>07</div>

      <RevealBlock delay={0} y={12} blur={false} style={{ marginBottom: '0.75rem' }}>
        <div className="chapter-label">Chapter 07 — Own the Moment</div>
      </RevealBlock>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '2rem', marginBottom: '3rem' }}>
        <div style={{
          fontFamily: 'Cormorant Garamond', fontWeight: 300,
          fontSize: 'clamp(2.8rem, 6vw, 5.5rem)', lineHeight: 0.9,
        }}>
          <ClipReveal delay={0.06}>
            <span style={{ color: 'var(--c-cream)' }}>Align your brand</span>
          </ClipReveal>
          <ClipReveal delay={0.2}>
            <span className="gold-text" style={{ fontStyle: 'italic' }}>with 40M stories.</span>
          </ClipReveal>
        </div>

        {/* Audience grid */}
        <RevealBlock delay={0.2} y={20}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, background: 'rgba(200,164,84,0.06)' }}>
            {AUDIENCE_DATA.slice(0, 3).map(d => (
              <div key={d.label} style={{ background: 'var(--c-card)', padding: '1rem 1.25rem', textAlign: 'center' }}>
                <div style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: '1.05rem', color: 'var(--c-gold)', lineHeight: 1, marginBottom: 4 }}>{d.metric}</div>
                <div style={{ fontFamily: 'Outfit', fontSize: '0.52rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--c-grey)' }}>{d.label}</div>
              </div>
            ))}
          </div>
        </RevealBlock>
      </div>

      {/* Image-led tier cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 3, alignItems: 'stretch', marginBottom: '2.5rem' }}>
        {ORDERED_TIERS.map((tier, i) => (
          <RevealBlock
            key={tier.tier}
            delay={0.1 + i * 0.12}
            y={tier.featured ? 50 : 36}
            scale={tier.featured ? 0.94 : 0.96}
            style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
          >
            <motion.div
              whileHover="hovered"
              style={{
                position: 'relative', overflow: 'hidden',
                flex: 1, display: 'flex', flexDirection: 'column',
                border: `1px solid ${tier.featured ? 'rgba(200,164,84,0.28)' : 'rgba(200,164,84,0.07)'}`,
                boxShadow: tier.featured ? '0 0 40px rgba(200,164,84,0.08)' : 'none',
              }}
            >
              {/* Background image top half */}
              <div style={{ position: 'relative', height: 180, overflow: 'hidden', flexShrink: 0 }}>
                <motion.div
                  variants={{ hovered: { scale: 1.06 } }}
                  transition={{ duration: 0.65 }}
                  style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: `url(${tier.img})`,
                    backgroundSize: 'cover', backgroundPosition: 'center',
                  }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 0%, rgba(7,6,4,0.9) 100%)' }} />
                {/* Top border for featured */}
                {tier.featured && <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'var(--c-gold)' }} />}
                {/* Label badge */}
                <div style={{ position: 'absolute', top: 14, left: 14 }}>
                  <span style={{
                    fontFamily: 'Outfit', fontSize: '0.5rem', fontWeight: 700,
                    letterSpacing: '0.16em', textTransform: 'uppercase',
                    color: tier.featured ? '#000' : 'var(--c-grey)',
                    background: tier.featured ? 'var(--c-gold)' : 'var(--c-raised)',
                    padding: '3px 10px',
                  }}>{tier.label}</span>
                </div>
              </div>

              {/* Content */}
              <div style={{
                background: tier.featured ? 'var(--c-card)' : 'var(--c-surface)',
                padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column',
              }}>
                <h3 style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: tier.featured ? '1.1rem' : '0.95rem', color: 'var(--c-cream)', lineHeight: 1.2, marginBottom: '0.2rem' }}>
                  {tier.tier}
                </h3>
                <div style={{ fontFamily: 'Cormorant Garamond', fontSize: '0.9rem', fontStyle: 'italic', color: 'var(--c-gold)', marginBottom: '1.25rem' }}>
                  {tier.tagline}
                </div>

                {/* Visual stats — 3 numbers, no bullet list */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, background: 'rgba(200,164,84,0.05)', marginBottom: '1.25rem' }}>
                  {tier.stats.map(s => (
                    <div key={s.l} style={{ padding: '0.75rem 0.5rem', textAlign: 'center', background: 'rgba(0,0,0,0.2)' }}>
                      <div style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: '0.88rem', color: 'var(--c-gold)', lineHeight: 1 }}>{s.v}</div>
                      <div style={{ fontFamily: 'Outfit', fontSize: '0.48rem', color: 'var(--c-grey)', letterSpacing: '0.1em', marginTop: 4, textTransform: 'uppercase' }}>{s.l}</div>
                    </div>
                  ))}
                </div>

                <motion.button
                  onClick={() => scrollToSection('contact')}
                  whileHover={tier.featured
                    ? { scale: 1.02, background: '#E8C86C' }
                    : { scale: 1.02, background: '#C8A454', color: '#000000' }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.22 }}
                  style={{
                    background: tier.featured ? '#C8A454' : 'transparent',
                    color: tier.featured ? '#000' : '#C8A454',
                    border: `1px solid ${tier.featured ? '#C8A454' : 'rgba(200,164,84,0.25)'}`,
                    fontFamily: 'Outfit', fontSize: '0.6rem', fontWeight: 700,
                    letterSpacing: '0.14em', textTransform: 'uppercase',
                    padding: '10px', cursor: 'none', width: '100%', marginTop: 'auto',
                  }}
                >Inquire Now</motion.button>
              </div>
            </motion.div>
          </RevealBlock>
        ))}
      </div>

      <RevealBlock delay={0.48} y={16} blur={false} style={{ textAlign: 'center' }}>
        <motion.button onClick={() => scrollToSection('contact')}
          whileHover={{ scale: 1.03, y: -2, background: '#E8C86C' }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.22 }}
          style={{
            background: '#C8A454', color: '#000000', border: 'none',
            fontFamily: 'Outfit', fontSize: '0.66rem', fontWeight: 700,
            letterSpacing: '0.16em', textTransform: 'uppercase',
            padding: '13px 48px', cursor: 'none',
          }}>
          Explore Partnership Opportunities
        </motion.button>
      </RevealBlock>
    </section>
  );
}
