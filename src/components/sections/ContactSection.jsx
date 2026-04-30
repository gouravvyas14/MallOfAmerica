import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import ClipReveal from '../ui/ClipReveal';
import RevealBlock from '../ui/RevealBlock';

const INQUIRY_TYPES = [
  { label: 'Retail Leasing' },
  { label: 'Events & Venues' },
  { label: 'Sponsorship' },
];

const inputBase = {
  width: '100%',
  background: 'var(--c-card)',
  border: '1px solid rgba(200,164,84,0.1)',
  color: 'var(--c-cream)',
  fontFamily: 'Outfit', fontSize: '0.86rem', fontWeight: 300,
  padding: '13px 16px', outline: 'none',
  transition: 'border-color 0.25s ease',
};

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-8%' });
  const [selected, setSelected]  = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', company: '', email: '', message: '' });

  return (
    <section id="contact" ref={ref} style={{
      minHeight: '100vh', background: 'var(--c-void)',
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
      overflow: 'hidden', position: 'relative',
    }}>
      {/* Radial glow */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 40% at 50% 20%, rgba(200,164,84,0.05) 0%, transparent 65%)', pointerEvents: 'none' }} />

      {/* Gold dot grid */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(circle, rgba(200,164,84,0.12) 1px, transparent 1px)',
        backgroundSize: '30px 30px', opacity: 0.5,
      }} />

      <div style={{ position: 'relative', zIndex: 10, padding: '100px 6vw', maxWidth: 1440, margin: '0 auto', width: '100%' }}>
        <RevealBlock delay={0} y={12} blur={false} style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <div className="chapter-label">Chapter 08 — The Conversation Begins</div>
        </RevealBlock>

        {/* Cinematic header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <RevealBlock delay={0.05} y={12} blur={false} style={{ marginBottom: 14 }}>
            <div className="eyebrow">Begin the Conversation</div>
          </RevealBlock>

          <div style={{
            fontFamily: 'Cormorant Garamond', fontWeight: 300,
            fontSize: 'clamp(3.5rem, 9vw, 9rem)',
            lineHeight: 0.88, letterSpacing: '-0.025em',
            marginBottom: '1rem',
          }}>
            <ClipReveal delay={0.1}>
              <span style={{ color: 'var(--c-cream)' }}>Your space</span>
            </ClipReveal>
            <ClipReveal delay={0.28}>
              <span className="gold-text" style={{ fontStyle: 'italic' }}>awaits.</span>
            </ClipReveal>
          </div>

          <RevealBlock delay={0.38} y={16} style={{ maxWidth: 360, margin: '0 auto' }}>
            <p style={{ fontFamily: 'Outfit', fontSize: '0.84rem', color: 'var(--c-grey)', lineHeight: 1.75, fontWeight: 300 }}>
              Our team responds within 1 business day.
            </p>
          </RevealBlock>
        </div>

        <div className="two-col" style={{ alignItems: 'start', gap: '4rem' }}>
          {/* Left */}
          <RevealBlock delay={0.15} y={24}>
            <div className="eyebrow" style={{ marginBottom: '1.25rem' }}>What brings you here?</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2, marginBottom: '2.5rem' }}>
              {INQUIRY_TYPES.map(type => (
                <button key={type.label} onClick={() => setSelected(selected === type.label ? null : type.label)}
                  style={{
                    background: selected === type.label ? 'rgba(200,164,84,0.07)' : 'var(--c-surface)',
                    border: `1px solid ${selected === type.label ? 'rgba(200,164,84,0.28)' : 'rgba(200,164,84,0.07)'}`,
                    padding: '1.25rem 1.5rem',
                    display: 'flex', alignItems: 'center', gap: '1rem',
                    cursor: 'none', textAlign: 'left', transition: 'all 0.28s ease',
                  }}>
                  <div style={{
                    width: 7, height: 7, borderRadius: '50%',
                    background: selected === type.label ? 'var(--c-gold)' : 'var(--c-raised)',
                    border: `1px solid ${selected === type.label ? 'var(--c-gold)' : 'rgba(200,164,84,0.2)'}`,
                    flexShrink: 0, transition: 'all 0.28s ease',
                  }} />
                  <div style={{ fontFamily: 'Outfit', fontSize: '0.84rem', fontWeight: 500, color: selected === type.label ? 'var(--c-cream)' : 'var(--c-grey)' }}>
                    {type.label}
                  </div>
                </button>
              ))}
            </div>

            <div style={{ borderTop: '1px solid rgba(200,164,84,0.08)', paddingTop: '1.75rem' }}>
              <div className="eyebrow" style={{ marginBottom: '1rem' }}>Direct Contact</div>
              {[
                { label: 'Leasing Office',     value: 'leasing@mallofamerica.com' },
                { label: 'Events & Venues',    value: 'events@mallofamerica.com' },
                { label: 'Brand Partnerships', value: 'partners@mallofamerica.com' },
                { label: 'Main Office',        value: '+1 (952) 883-8800' },
              ].map(c => (
                <div key={c.label} style={{ marginBottom: '0.75rem' }}>
                  <div style={{ fontFamily: 'Outfit', fontSize: '0.55rem', color: 'rgba(200,164,84,0.4)', letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: 2 }}>{c.label}</div>
                  <div style={{ fontFamily: 'Outfit', fontSize: '0.82rem', color: 'var(--c-gold)', fontWeight: 400 }}>{c.value}</div>
                </div>
              ))}
            </div>
          </RevealBlock>

          {/* Right — form */}
          <RevealBlock delay={0.25} y={28}>
            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
                style={{ background: 'rgba(200,164,84,0.06)', border: '1px solid rgba(200,164,84,0.22)', padding: '4rem', textAlign: 'center' }}>
                <div style={{ width: 44, height: 44, border: '1px solid var(--c-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                  <span style={{ color: 'var(--c-gold)', fontSize: '1.2rem' }}>✓</span>
                </div>
                <h3 style={{ fontFamily: 'Outfit', fontWeight: 600, fontSize: '1.4rem', color: 'var(--c-cream)', marginBottom: '0.6rem' }}>We'll be in touch.</h3>
                <p style={{ fontFamily: 'Outfit', fontSize: '0.82rem', color: 'var(--c-grey)', lineHeight: 1.75, fontWeight: 300 }}>A team member responds within 1 business day.</p>
              </motion.div>
            ) : (
              <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }}
                style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
                  {[{ k: 'name', label: 'Full Name', ph: 'Jane Smith' }, { k: 'company', label: 'Company', ph: 'Acme Brands' }].map(({ k, label, ph }) => (
                    <div key={k}>
                      <label style={{ display: 'block', fontFamily: 'Outfit', fontSize: '0.56rem', color: 'rgba(200,164,84,0.5)', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 6 }}>{label}</label>
                      <input required value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })} placeholder={ph} style={inputBase}
                        onFocus={e => (e.target.style.borderColor = 'rgba(200,164,84,0.45)')}
                        onBlur={e  => (e.target.style.borderColor = 'rgba(200,164,84,0.1)')} />
                    </div>
                  ))}
                </div>
                <div>
                  <label style={{ display: 'block', fontFamily: 'Outfit', fontSize: '0.56rem', color: 'rgba(200,164,84,0.5)', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 6 }}>Business Email</label>
                  <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="jane@acme.com" style={inputBase}
                    onFocus={e => (e.target.style.borderColor = 'rgba(200,164,84,0.45)')}
                    onBlur={e  => (e.target.style.borderColor = 'rgba(200,164,84,0.1)')} />
                </div>
                <div>
                  <label style={{ display: 'block', fontFamily: 'Outfit', fontSize: '0.56rem', color: 'rgba(200,164,84,0.5)', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 6 }}>Tell Us More</label>
                  <textarea rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Your goals, timeline, or questions..." style={{ ...inputBase, resize: 'none' }}
                    onFocus={e => (e.target.style.borderColor = 'rgba(200,164,84,0.45)')}
                    onBlur={e  => (e.target.style.borderColor = 'rgba(200,164,84,0.1)')} />
                </div>
                <motion.button type="submit"
                  whileHover={{ scale: 1.01, y: -1, background: '#E8C86C' }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.22 }}
                  style={{ background: '#C8A454', color: '#000000', border: 'none', fontFamily: 'Outfit', fontSize: '0.66rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', padding: '15px 24px', cursor: 'none', marginTop: 4 }}>
                  Submit Inquiry
                </motion.button>
              </form>
            )}
            <p style={{ fontFamily: 'Outfit', fontSize: '0.65rem', color: 'rgba(200,164,84,0.3)', lineHeight: 1.65, marginTop: '1.25rem', fontWeight: 300 }}>
              All inquiries are treated with strict confidentiality. A dedicated team member responds within 24 hours.
            </p>
          </RevealBlock>
        </div>
      </div>

      {/* Footer */}
      <div style={{ position: 'relative', zIndex: 10, borderTop: '1px solid rgba(200,164,84,0.07)', padding: '1.25rem 6vw', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ fontFamily: 'Cormorant Garamond', fontWeight: 300, fontSize: '1rem', color: 'rgba(200,164,84,0.35)' }}>Mall of America · Bloomington, MN · Est. 1992</div>
        <div style={{ fontFamily: 'Outfit', fontSize: '0.58rem', color: 'rgba(200,164,84,0.25)', letterSpacing: '0.1em' }}>© 2025 Mall of America. All rights reserved.</div>
      </div>
    </section>
  );
}
