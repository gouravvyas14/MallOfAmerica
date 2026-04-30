import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { DINING_STATS } from '../../data/mallData';
import AnimatedStat from '../ui/AnimatedStat';
import ClipReveal from '../ui/ClipReveal';
import RevealBlock from '../ui/RevealBlock';

const FOOD_IMAGES = [
  { img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80', label: 'Food Hall' },
  { img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80', label: 'Fine Dining' },
  { img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80', label: 'Local Favorites' },
];

export default function DiningSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-8%' });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);

  return (
    <section id="dining" ref={ref} style={{
      minHeight: '100vh', position: 'relative',
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
      overflow: 'hidden',
    }}>
      {/* Parallax background — more visible now */}
      <motion.div style={{ position: 'absolute', inset: 0, scale: imgScale, transformOrigin: 'center' }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1920&q=80)',
          backgroundSize: 'cover', backgroundPosition: 'center',
        }} />
      </motion.div>
      {/* Heavier left overlay, lighter right — reveals photo on right */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(100deg, rgba(7,6,4,0.97) 0%, rgba(7,6,4,0.88) 45%, rgba(7,6,4,0.45) 100%)',
      }} />

      <div style={{ position: 'relative', zIndex: 10, padding: '100px 6vw', maxWidth: 1440, margin: '0 auto', width: '100%' }}>
        <RevealBlock delay={0} y={12} blur={false} style={{ marginBottom: '0.75rem' }}>
          <div className="chapter-label">Chapter 03 — The Table</div>
        </RevealBlock>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5vw', alignItems: 'center' }}>
          {/* Left: headline + stats */}
          <div>
            <RevealBlock delay={0.05} y={12} blur={false} style={{ marginBottom: 12 }}>
              <div className="eyebrow">Dining & Lifestyle</div>
            </RevealBlock>

            <div style={{
              fontFamily: 'Cormorant Garamond', fontWeight: 300,
              fontSize: 'clamp(2.8rem, 5.5vw, 5.5rem)',
              lineHeight: 0.9, marginBottom: '2rem',
            }}>
              <ClipReveal delay={0.08}>
                <span style={{ color: 'var(--c-cream)' }}>Food as a</span>
              </ClipReveal>
              <ClipReveal delay={0.22}>
                <span style={{ color: 'var(--c-cream)' }}>destination.</span>
              </ClipReveal>
              <ClipReveal delay={0.36}>
                <span className="gold-text" style={{ fontStyle: 'italic' }}>Not an afterthought.</span>
              </ClipReveal>
            </div>

            {/* Stats — large and visual */}
            <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap' }}>
              {DINING_STATS.map((s, i) => (
                <RevealBlock key={s.label} delay={0.3 + i * 0.1} y={16}>
                  <AnimatedStat value={s.value} suffix={s.suffix} label={s.label} size="lg" />
                </RevealBlock>
              ))}
            </div>
          </div>

          {/* Right: 3-image grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: 'auto auto', gap: 3 }}>
            {/* Large top image */}
            <RevealBlock delay={0.12} y={24} blur={false} style={{ gridColumn: '1 / -1' }}>
              <motion.div
                whileHover="hovered"
                style={{ position: 'relative', overflow: 'hidden', height: 220 }}
              >
                <motion.div
                  variants={{ hovered: { scale: 1.05 } }}
                  transition={{ duration: 0.6 }}
                  style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: `url(${FOOD_IMAGES[0].img})`,
                    backgroundSize: 'cover', backgroundPosition: 'center',
                  }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(7,6,4,0.7) 0%, transparent 50%)' }} />
                <div style={{ position: 'absolute', bottom: 12, left: 14, fontFamily: 'Outfit', fontSize: '0.54rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--c-gold)' }}>
                  {FOOD_IMAGES[0].label}
                </div>
              </motion.div>
            </RevealBlock>

            {/* Two smaller images below */}
            {FOOD_IMAGES.slice(1).map((f, i) => (
              <RevealBlock key={f.label} delay={0.22 + i * 0.1} y={20} blur={false}>
                <motion.div
                  whileHover="hovered"
                  style={{ position: 'relative', overflow: 'hidden', height: 140 }}
                >
                  <motion.div
                    variants={{ hovered: { scale: 1.06 } }}
                    transition={{ duration: 0.6 }}
                    style={{
                      position: 'absolute', inset: 0,
                      backgroundImage: `url(${f.img})`,
                      backgroundSize: 'cover', backgroundPosition: 'center',
                    }}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(7,6,4,0.72) 0%, transparent 55%)' }} />
                  <div style={{ position: 'absolute', bottom: 10, left: 12, fontFamily: 'Outfit', fontSize: '0.5rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--c-gold)' }}>
                    {f.label}
                  </div>
                </motion.div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
