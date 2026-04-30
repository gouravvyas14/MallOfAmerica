import { motion } from 'framer-motion';
import { NAV_SECTIONS } from '../../data/mallData';
import { scrollToSection } from '../../hooks/useActiveSection';

export default function SectionDots({ activeSection }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 2.6 }}
      style={{
        position: 'fixed', right: 20, top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 40, display: 'flex', flexDirection: 'column', gap: 10,
      }}
      className="hidden lg:flex"
    >
      {NAV_SECTIONS.map(section => {
        const isActive = activeSection === section.id;
        return (
          <button key={section.id} onClick={() => scrollToSection(section.id)}
            title={section.label}
            style={{ background: 'none', border: 'none', cursor: 'none', padding: 3, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <motion.div
              animate={{
                width: isActive ? 18 : 5,
                height: 5,
                background: isActive ? 'var(--c-gold)' : 'rgba(200,164,84,0.2)',
                borderRadius: 99,
              }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            />
          </button>
        );
      })}
    </motion.div>
  );
}
