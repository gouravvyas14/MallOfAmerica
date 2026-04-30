import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ENTERTAINMENT_ATTRACTIONS } from '../../data/mallData';
import ClipReveal from '../ui/ClipReveal';
import RevealBlock from '../ui/RevealBlock';

export default function EntertainmentSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-8%' });
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = (i) => { setDirection(i > active ? 1 : -1); setActive(i); };

  const variants = {
    enter: d => ({ opacity: 0, x: d > 0 ? 60 : -60, scale: 0.98, filter: 'blur(6px)' }),
    center: { opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' },
    exit:   d => ({ opacity: 0, x: d > 0 ? -60 : 60, scale: 0.98, filter: 'blur(6px)' }),
  };

  const attr = ENTERTAINMENT_ATTRACTIONS[active];

  return (
    <section id="entertainment" ref={ref} style={{
      minHeight: '100vh', background: 'var(--c-base)',
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
      padding: '100px 6vw', position: 'relative', overflow: 'hidden',
    }}>
      <div className="section-number" style={{ right: '-2vw', top: '8vh' }}>04</div>

      <RevealBlock delay={0} y={12} blur={false} style={{ marginBottom: '0.75rem' }}>
        <div className="chapter-label">Chapter 04 — Beyond Shopping</div>
      </RevealBlock>

      {/* ── Enhanced headline ── */}
      <div style={{ marginBottom: '2.75rem' }}>
        <RevealBlock delay={0.04} y={12} blur={false} style={{ marginBottom: 16 }}>
          <div className="eyebrow">Attractions & Entertainment</div>
        </RevealBlock>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem' }}>
          {/* Big heading — three lines with strong stagger */}
          <div style={{
            fontFamily: 'Cormorant Garamond', fontWeight: 300,
            fontSize: 'clamp(3rem, 6.5vw, 6.5rem)',
            lineHeight: 0.9, letterSpacing: '-0.025em',
          }}>
            <ClipReveal delay={0.06}>
              <span style={{ color: 'var(--c-cream)', display: 'block' }}>Wonder</span>
            </ClipReveal>
            <ClipReveal delay={0.2}>
              <span style={{ color: 'var(--c-cream)', display: 'block' }}>at every</span>
            </ClipReveal>
            <ClipReveal delay={0.34}>
              <span className="gold-text" style={{ fontStyle: 'italic', display: 'block' }}>turn.</span>
            </ClipReveal>
          </div>

          {/* Body copy — right-aligned */}
          <RevealBlock delay={0.28} y={20} style={{ maxWidth: 320 }}>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              style={{ height: 1, background: 'linear-gradient(to right, var(--c-gold), transparent)', marginBottom: '1rem', transformOrigin: 'left' }}
            />
            <p style={{ fontFamily: 'Outfit', fontSize: '0.84rem', color: 'var(--c-grey)', lineHeight: 1.82, fontWeight: 300 }}>
              Four world-class attractions that keep guests on-site for hours — and with them, their full attention and spend.
            </p>
          </RevealBlock>
        </div>
      </div>

      {/* ── Tab bar ── */}
      <RevealBlock delay={0.35} y={16} blur={false}>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 1, marginBottom: 1, background: 'rgba(200,164,84,0.05)',
        }}>
          {ENTERTAINMENT_ATTRACTIONS.map((a, i) => (
            <motion.button key={a.name} onClick={() => go(i)}
              whileHover={active !== i ? { color: '#F0EAE0', background: '#1A1812' } : {}}
              transition={{ duration: 0.2 }}
              style={{
                background: active === i ? attr.accent : 'var(--c-card)',
                border: 'none',
                color: active === i ? '#000000' : 'var(--c-grey)',
                fontFamily: 'Outfit', fontSize: '0.6rem', fontWeight: 700,
                letterSpacing: '0.14em', textTransform: 'uppercase',
                padding: '15px 10px', cursor: 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              }}
            >
              {active === i && (
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#000', flexShrink: 0, opacity: 0.5 }} />
              )}
              {a.name}
            </motion.button>
          ))}
        </div>
      </RevealBlock>

      {/* ── Content panel — fixed height so image = copy panel ── */}
      <RevealBlock delay={0.4} y={24}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div key={active} custom={direction}
            variants={variants} initial="enter" animate="center" exit="exit"
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 1,
              background: 'rgba(200,164,84,0.04)',
              height: 'clamp(340px, 46vh, 540px)',  /* fixed height = equal panels */
            }}
          >
            {/* Image — fills the fixed height exactly */}
            <div style={{ position: 'relative', overflow: 'hidden' }}>
              <motion.img
                key={attr.image}
                src={attr.image}
                alt={attr.name}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: 'absolute', inset: 0,
                  width: '100%', height: '100%',
                  objectFit: 'cover', display: 'block',
                }}
              />
              {/* Accent bar bottom */}
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 3, background: attr.accent, zIndex: 2 }} />
              {/* Gradient vignette */}
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(7,6,4,0.55) 0%, transparent 45%)', zIndex: 1 }} />
            </div>

            {/* Copy panel — same height, flex column fills space */}
            <div style={{
              background: 'var(--c-card)',
              borderTop: `2px solid ${attr.accent}`,
              padding: '2.5rem',
              display: 'flex', flexDirection: 'column',
              justifyContent: 'space-between',
              overflow: 'hidden',
            }}>
              <div>
                <div style={{
                  fontFamily: 'Outfit', fontSize: '0.58rem', fontWeight: 700,
                  letterSpacing: '0.2em', textTransform: 'uppercase',
                  color: attr.accent, marginBottom: '0.65rem',
                }}>
                  {attr.subtitle}
                </div>
                <h3 style={{
                  fontFamily: 'Cormorant Garamond', fontWeight: 400,
                  fontSize: 'clamp(1.6rem, 2.8vw, 2.4rem)',
                  color: 'var(--c-cream)', lineHeight: 1.1, marginBottom: '0.85rem',
                }}>
                  {attr.name}
                </h3>
                <p style={{ fontFamily: 'Outfit', fontSize: '0.82rem', color: 'var(--c-grey)', lineHeight: 1.82, fontWeight: 300 }}>
                  {attr.description}
                </p>
              </div>

              <div>
                {/* Stat badges */}
                <div style={{ display: 'flex', gap: 8, marginTop: '1.5rem', flexWrap: 'wrap' }}>
                  {attr.stats.map(s => (
                    <div key={s} style={{
                      fontFamily: 'Outfit', fontSize: '0.65rem', fontWeight: 600,
                      color: attr.accent,
                      background: `${attr.accent}12`,
                      border: `1px solid ${attr.accent}30`,
                      padding: '5px 14px',
                    }}>{s}</div>
                  ))}
                </div>

                {/* Pagination pills */}
                <div style={{ display: 'flex', gap: 6, marginTop: '1.25rem', alignItems: 'center' }}>
                  {ENTERTAINMENT_ATTRACTIONS.map((_, i) => (
                    <button key={i} onClick={() => go(i)}
                      style={{
                        width: i === active ? 28 : 7, height: 5,
                        background: i === active ? attr.accent : 'var(--c-muted)',
                        border: 'none', cursor: 'none', borderRadius: 99,
                        transition: 'all 0.32s ease',
                        flexShrink: 0,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </RevealBlock>
    </section>
  );
}
