import { motion } from 'framer-motion';

/**
 * Character-by-character animated reveal.
 * Each char slides up from behind a clip container with a stagger.
 * inView: boolean — pass true to trigger, false to stay hidden
 */
export default function SplitText({ text, delay = 0, inView = true, className = '', charStyle = {} }) {
  return (
    <span className={className} style={{ display: 'inline' }}>
      {text.split('').map((char, i) => (
        <span
          key={i}
          style={{ display: 'inline-block', overflow: 'hidden', lineHeight: '1.05', verticalAlign: 'top' }}
        >
          <motion.span
            style={{ display: 'inline-block', ...charStyle }}
            initial={{ y: '110%', opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{
              duration: 0.55,
              delay: delay + i * 0.032,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {char === ' ' ? ' ' : char}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
