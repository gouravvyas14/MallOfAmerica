import { useState } from 'react';
import { useScroll, useSpring, motion } from 'framer-motion';
import { NAV_SECTIONS } from '../data/mallData';
import { useActiveSection } from '../hooks/useActiveSection';
import useLenis from '../hooks/useLenis';
import DeckNav from '../components/layout/DeckNav';
import SectionDots from '../components/layout/SectionDots';
import CustomCursor from '../components/ui/CustomCursor';
import SplashScreen from '../components/ui/SplashScreen';
import HeroSection from '../components/sections/HeroSection';
import OverviewSection from '../components/sections/OverviewSection';
import RetailSection from '../components/sections/RetailSection';
import DiningSection from '../components/sections/DiningSection';
import EntertainmentSection from '../components/sections/EntertainmentSection';
import EventsSection from '../components/sections/EventsSection';
import LeasingSection from '../components/sections/LeasingSection';
import SponsorshipSection from '../components/sections/SponsorshipSection';
import ContactSection from '../components/sections/ContactSection';

const sectionIds = NAV_SECTIONS.map(s => s.id);

export default function Deck() {
  const [splashDone, setSplashDone] = useState(false);
  const activeSection = useActiveSection(sectionIds);
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, { stiffness: 60, damping: 24, restDelta: 0.001 });
  const sectionIndex = sectionIds.indexOf(activeSection);

  useLenis();

  return (
    <>
      <SplashScreen onComplete={() => setSplashDone(true)} />
      <CustomCursor />

      {/* Story progress bar — left edge */}
      <motion.div style={{
        position: 'fixed', left: 0, top: 0, bottom: 0, width: 2,
        background: 'linear-gradient(to bottom, var(--c-gold), rgba(200,164,84,0.2))',
        scaleY: progressScale, transformOrigin: 'top',
        zIndex: 60, opacity: 0.6,
      }} />

      {/* Chapter counter — bottom left */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: splashDone ? 1 : 0 }}
        transition={{ duration: 0.6 }}
        style={{
          position: 'fixed', left: 14, bottom: 32, zIndex: 60,
          fontFamily: 'Outfit', fontSize: '0.5rem', letterSpacing: '0.22em',
          color: 'rgba(200,164,84,0.45)',
          writingMode: 'vertical-rl', userSelect: 'none',
        }}
      >
        {String(sectionIndex + 1).padStart(2, '0')} / {String(sectionIds.length).padStart(2, '0')}
      </motion.div>

      <DeckNav activeSection={activeSection} />
      <SectionDots activeSection={activeSection} />

      <main>
        <HeroSection splashDone={splashDone} />
        <OverviewSection />
        <RetailSection />
        <DiningSection />
        <EntertainmentSection />
        <EventsSection />
        <LeasingSection />
        <SponsorshipSection />
        <ContactSection />
      </main>
    </>
  );
}
