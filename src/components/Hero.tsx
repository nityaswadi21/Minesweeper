import { motion } from 'framer-motion'

const words = ['RACE', 'THE', 'MACHINE']

export function Hero({ onStart }: { onStart: () => void }) {
  return (
    <section
      style={{
        minHeight: '88vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '4rem 2rem',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          fontFamily: 'Space Mono, monospace',
          fontSize: '0.75rem',
          letterSpacing: '0.3em',
          color: 'var(--muted)',
          textTransform: 'uppercase',
          marginBottom: '1.5rem',
        }}
      >
        Zero-Gravity Edition · Two Player Race
      </motion.div>

      <div
        style={{
          fontFamily: 'Orbitron, sans-serif',
          fontWeight: 900,
          fontSize: 'clamp(2.5rem, 8vw, 6rem)',
          lineHeight: 1.05,
          letterSpacing: '0.06em',
          display: 'flex',
          gap: '0.4em',
          flexWrap: 'wrap',
          justifyContent: 'center',
          marginBottom: '1.5rem',
        }}
      >
        {words.map((word, i) => (
          <motion.span
            key={word}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.12, duration: 0.5, ease: 'easeOut' }}
            style={{
              color: i === 2 ? 'var(--red)' : 'var(--text)',
              textShadow: i === 2
                ? '0 0 40px rgba(255,107,107,0.6)'
                : '0 0 40px rgba(79,195,247,0.15)',
            }}
          >
            {word}
          </motion.span>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        style={{
          fontFamily: 'Space Mono, monospace',
          fontSize: '0.95rem',
          color: 'var(--muted)',
          maxWidth: '480px',
          lineHeight: 1.7,
          marginBottom: '2.5rem',
        }}
      >
        You and an AI opponent get the same minefield. First to clear every safe cell wins.
        No second chances. No mercy.
      </motion.p>

      <motion.button
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: 0.4 }}
        whileHover={{ scale: 1.05, boxShadow: '0 0 32px rgba(79,195,247,0.5)' }}
        whileTap={{ scale: 0.97 }}
        onClick={onStart}
        style={{
          fontFamily: 'Orbitron, sans-serif',
          fontWeight: 700,
          fontSize: '0.9rem',
          letterSpacing: '0.15em',
          color: 'var(--void)',
          background: 'var(--blue)',
          border: 'none',
          borderRadius: '8px',
          padding: '0.9rem 2.4rem',
          cursor: 'pointer',
          textTransform: 'uppercase',
        }}
      >
        Enter the Race
      </motion.button>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.4, 0] }}
        transition={{ delay: 1.2, duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          bottom: '2rem',
          fontFamily: 'Space Mono, monospace',
          fontSize: '0.7rem',
          color: 'var(--muted)',
          letterSpacing: '0.2em',
        }}
      >
        ↓ SCROLL TO RACE ↓
      </motion.div>
    </section>
  )
}
