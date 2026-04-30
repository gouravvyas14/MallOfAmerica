import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { RETAIL_STATS } from '../../data/mallData';
import AnimatedStat from '../ui/AnimatedStat';
import ClipReveal from '../ui/ClipReveal';
import RevealBlock from '../ui/RevealBlock';
import Marquee from '../ui/Marquee';

const BRANDS = [
  "Nordstrom", "Bloomingdale's", "Tiffany & Co", "Apple", "Lululemon", "Coach",
  "Kate Spade", "Tesla Showroom", "H&M", "Zara", "Nike", "Michael Kors",
  "Lego", "American Girl", "Microsoft", "Uniqlo", "Banana Republic",
  "Anthropologie", "Free People", "J.Crew", "Pottery Barn", "Build-A-Bear",
];

/* Image cards replace text cards */
const TIER_IMAGES = [
  {
    img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=800&q=80',
    tier: 'Luxury & Flagship',
    sub: 'Nordstrom · Bloomingdale\'s · Tiffany',
  },
  {
    img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
    tier: 'Premium Lifestyle',
    sub: 'Apple · Lululemon · Tesla · Nike',
  },
  {
    img: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80',
    tier: 'Pop-Up & Concept',
    sub: 'Limited drops · DTC · Exclusives',
  },
];

export default function RetailSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-8%' });

  return (
    <section id="retail" ref={ref} style={{
      minHeight: '100vh', background: 'var(--c-surface)',
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
      padding: '100px 0', position: 'relative', overflow: 'hidden',
    }}>
      <div className="section-number" style={{ right: '-2vw', bottom: '5vh' }}>02</div>

      <div style={{ padding: '0 6vw', maxWidth: 1440, margin: '0 auto', width: '100%' }}>
        <RevealBlock delay={0} y={12} blur={false} style={{ marginBottom: '0.75rem' }}>
          <div className="chapter-label">Chapter 02 — The Ecosystem</div>
        </RevealBlock>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '2rem' }}>
          <div style={{
            fontFamily: 'Cormorant Garamond', fontWeight: 300,
            fontSize: 'clamp(2.8rem, 6vw, 5.5rem)', lineHeight: 0.9,
          }}>
            <ClipReveal delay={0.06}>
              <span style={{ color: 'var(--c-cream)' }}>520+ brands.</span>
            </ClipReveal>
            <ClipReveal delay={0.2}>
              <span className="gold-text" style={{ fontStyle: 'italic' }}>One address.</span>
            </ClipReveal>
          </div>

          {/* Stat row — compact */}
          <RevealBlock delay={0.2} y={16}>
            <div style={{ display: 'flex', gap: '2.5rem' }}>
              {RETAIL_STATS.slice(0, 3).map((s, i) => (
                <div key={s.label} style={{ textAlign: 'center' }}>
                  <AnimatedStat value={s.value} suffix={s.suffix} label={s.label} size="md" />
                </div>
              ))}
            </div>
          </RevealBlock>
        </div>

        {/* Image grid — replaces text cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 3, marginBottom: '3px' }}>
          {TIER_IMAGES.map((t, i) => (
            <RevealBlock key={t.tier} delay={0.1 + i * 0.12} y={36} blur={false}>
              <motion.div
                whileHover="hovered"
                style={{ position: 'relative', overflow: 'hidden', height: 'clamp(300px, 38vh, 460px)' }}
              >
                <motion.div
                  variants={{ hovered: { scale: 1.06 } }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: `url(${t.img})`,
                    backgroundSize: 'cover', backgroundPosition: 'center',
                  }}
                />
                {/* Dark gradient */}
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(7,6,4,0.92) 0%, rgba(7,6,4,0.1) 50%)',
                }} />
                {/* Gold top border on hover */}
                <motion.div
                  variants={{ hovered: { scaleX: 1 } }}
                  initial={{ scaleX: 0 }}
                  transition={{ duration: 0.4 }}
                  style={{
                    position: 'absolute', top: 0, left: 0, right: 0, height: 2,
                    background: 'var(--c-gold)', transformOrigin: 'left',
                  }}
                />
                {/* Text overlay */}
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.5rem' }}>
                  <div style={{ fontFamily: 'Outfit', fontSize: '0.52rem', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--c-gold)', marginBottom: 6 }}>
                    {t.tier}
                  </div>
                  <div style={{ fontFamily: 'Outfit', fontSize: '0.72rem', color: 'rgba(200,164,84,0.55)', fontWeight: 400 }}>
                    {t.sub}
                  </div>
                </div>
              </motion.div>
            </RevealBlock>
          ))}
        </div>
      </div>

      {/* Marquees */}
      <RevealBlock delay={0.35} y={16} blur={false}>
        <Marquee speed={42} style={{ borderTop: '1px solid rgba(200,164,84,0.08)', borderBottom: '1px solid rgba(200,164,84,0.08)', marginTop: 3 }}>
          {BRANDS.map(b => (
            <span key={b} style={{
              fontFamily: 'Outfit', fontWeight: 600, fontSize: '0.68rem',
              letterSpacing: '0.2em', textTransform: 'uppercase',
              color: 'rgba(200,164,84,0.4)', padding: '14px 30px',
              whiteSpace: 'nowrap', borderRight: '1px solid rgba(200,164,84,0.07)',
            }}>{b}</span>
          ))}
        </Marquee>
        <Marquee speed={28} reverse>
          {BRANDS.slice().reverse().map(b => (
            <span key={b} style={{
              fontFamily: 'Outfit', fontWeight: 300, fontSize: '0.62rem',
              letterSpacing: '0.16em', textTransform: 'uppercase',
              color: 'rgba(200,164,84,0.18)', padding: '11px 26px',
              whiteSpace: 'nowrap', borderRight: '1px solid rgba(200,164,84,0.05)',
            }}>{b}</span>
          ))}
        </Marquee>
      </RevealBlock>
    </section>
  );
}
