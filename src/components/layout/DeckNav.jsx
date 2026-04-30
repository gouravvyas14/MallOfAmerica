import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { NAV_SECTIONS } from '../../data/mallData';
import { scrollToSection } from '../../hooks/useActiveSection';

export default function DeckNav({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_SECTIONS.map(s => s.id);
    const onKey = (e) => {
      const cur = ids.indexOf(activeSection);
      if (e.key === 'ArrowDown' && cur < ids.length - 1) scrollToSection(ids[cur + 1]);
      else if (e.key === 'ArrowUp' && cur > 0) scrollToSection(ids[cur - 1]);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeSection]);

  const handleNav = (id) => { scrollToSection(id); setMenuOpen(false); };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 2.2, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12"
        style={{
          height: '64px',
          background: scrolled ? 'rgba(7,6,4,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(200,164,84,0.08)' : 'none',
          transition: 'background 0.4s ease, border-color 0.4s ease',
        }}
      >
        {/* Gold progress bar */}
        <motion.div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          height: 1, background: 'var(--c-gold)',
          transformOrigin: '0%', scaleX,
        }} />

        {/* Logo */}
        <button onClick={() => handleNav('hero')}
          style={{ background: 'none', border: 'none', cursor: 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 30, height: 30, border: '1px solid var(--c-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: 'Cormorant Garamond', color: 'var(--c-gold)', fontSize: 14, fontWeight: 500, lineHeight: 1 }}>M</span>
          </div>
          <span style={{ fontFamily: 'Outfit', fontSize: '0.63rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--c-grey)', fontWeight: 500 }}>
            Mall of America
          </span>
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_SECTIONS.filter(s => s.id !== 'hero').map(section => (
            <motion.button key={section.id} onClick={() => handleNav(section.id)}
              whileHover={{ color: '#E8C86C' }}
              transition={{ duration: 0.2 }}
              style={{
                background: 'none', border: 'none', cursor: 'none',
                fontFamily: 'Outfit', fontSize: '0.62rem', letterSpacing: '0.12em',
                textTransform: 'uppercase', fontWeight: 500,
                color: activeSection === section.id ? 'var(--c-gold)' : 'var(--c-grey)',
                padding: '6px 10px', position: 'relative',
              }}
            >
              {section.label}
              {activeSection === section.id && (
                <motion.div layoutId="nav-line"
                  style={{ position: 'absolute', bottom: 0, left: 10, right: 10, height: 1, background: 'var(--c-gold)' }}
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* CTA + hamburger */}
        <div className="flex items-center gap-4">
          <motion.button onClick={() => handleNav('contact')}
            className="hidden md:block"
            whileHover={{ background: '#E8C86C', scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.22 }}
            style={{
              fontFamily: 'Outfit', fontSize: '0.63rem', letterSpacing: '0.15em',
              textTransform: 'uppercase', fontWeight: 600,
              color: '#000000', background: 'var(--c-gold)',
              border: 'none', padding: '8px 18px', cursor: 'none',
            }}
          >
            Inquire Now
          </motion.button>

          <button className="md:hidden flex flex-col gap-1.5 p-1"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: 'none', border: 'none', cursor: 'none' }}>
            {[0, 1, 2].map(i => (
              <motion.div key={i}
                animate={menuOpen
                  ? { rotate: i === 0 ? 45 : i === 2 ? -45 : 0, y: i === 0 ? 8 : i === 2 ? -8 : 0, opacity: i === 1 ? 0 : 1 }
                  : { rotate: 0, y: 0, opacity: 1 }}
                style={{ width: 22, height: 1, background: 'var(--c-gold)' }}
              />
            ))}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'fixed', top: 64, left: 0, right: 0, zIndex: 49,
              background: 'rgba(7,6,4,0.98)', backdropFilter: 'blur(20px)',
              padding: '16px 24px 24px',
              borderBottom: '1px solid rgba(200,164,84,0.1)',
            }}
          >
            {NAV_SECTIONS.map((section, i) => (
              <motion.button key={section.id}
                initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                whileHover={{ color: '#E8C86C', x: 4 }}
                onClick={() => handleNav(section.id)}
                style={{
                  display: 'block', width: '100%', textAlign: 'left',
                  background: 'none', border: 'none', cursor: 'none',
                  fontFamily: 'Outfit', fontSize: '0.82rem', letterSpacing: '0.1em',
                  textTransform: 'uppercase', fontWeight: 500,
                  color: activeSection === section.id ? 'var(--c-gold)' : 'var(--c-grey)',
                  padding: '13px 0',
                  borderBottom: '1px solid rgba(200,164,84,0.07)',
                }}
              >
                {section.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
