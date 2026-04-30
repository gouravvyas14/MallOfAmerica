import { motion } from 'framer-motion';

/**
 * Splits text into words; each word slides up from behind a clip mask.
 * inView: boolean — triggers when the parent's useInView fires
 * delay: stagger start offset in seconds
 */
export default function WordReveal({ text, inView, delay = 0, style = {}, wordGap = '0.28em' }) {
  const words = text.split(' ');

  return (
    <span style={{ display: 'block' }}>
      {words.map((word, i) => (
        <span
          key={i}
          className="word-mask"
          style={{ marginRight: wordGap }}
        >
          <motion.span
            style={{ display: 'inline-block', ...style }}
            initial={{ y: '105%', opacity: 0, rotateX: 18 }}
            animate={inView ? { y: 0, opacity: 1, rotateX: 0 } : {}}
            transition={{
              duration: 0.75,
              delay: delay + i * 0.07,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
