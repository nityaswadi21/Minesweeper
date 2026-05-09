import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const words = ['RACE', 'THE', 'MACHINE']

interface PopoverOption {
  icon: string
  title: string
  description: string
  onClick: () => void
}

function ModePopover({ options, onClose }: { options: PopoverOption[]; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.18 }}
      style={{
        position: 'absolute',
        top: 'calc(100% + 8px)',
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'var(--deep)',
        border: '1px solid var(--panel-border)',
        borderRadius: '4px',
        minWidth: '290px',
        zIndex: 100,
        overflow: 'hidden',
        boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
      }}
    >
      {options.map((opt, i) => (
        <div key={i}>
          {i > 0 && (
            <div style={{ height: '1px', background: 'var(--panel-border)' }} />
          )}
          <button
            onClick={() => { onClose(); opt.onClick() }}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.75rem',
              width: '100%',
              padding: '0.85rem 1rem',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'background 0.12s',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.background = 'rgba(79,195,247,0.08)'
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.background = 'transparent'
            }}
          >
            <span style={{ fontSize: '1.1rem', flexShrink: 0, marginTop: '1px' }}>{opt.icon}</span>
            <div>
              <div
                style={{
                  fontFamily: 'Orbitron, sans-serif',
                  fontWeight: 700,
                  fontSize: '0.7rem',
                  letterSpacing: '0.12em',
                  color: 'var(--text)',
                  marginBottom: '3px',
                }}
              >
                {opt.title}
              </div>
              <div
                style={{
                  fontFamily: 'Space Mono, monospace',
                  fontSize: '0.65rem',
                  color: 'var(--muted)',
                  lineHeight: 1.5,
                }}
              >
                {opt.description}
              </div>
            </div>
          </button>
        </div>
      ))}
    </motion.div>
  )
}

export function Hero({ onStart, onCopilot }: { onStart: () => void; onCopilot?: () => void }) {
  const [popoverOpen, setPopoverOpen] = useState(false)
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!popoverOpen) return
    function handleMouseDown(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setPopoverOpen(false)
      }
    }
    document.addEventListener('mousedown', handleMouseDown)
    return () => document.removeEventListener('mousedown', handleMouseDown)
  }, [popoverOpen])

  const popoverOptions: PopoverOption[] = [
    {
      icon: '⚔',
      title: 'Enter the Race',
      description: 'You vs AI. First to clear wins.',
      onClick: onStart,
    },
    {
      icon: '🤝',
      title: 'AI Co-pilot',
      description: 'You + AI vs a harder board. Survive longer.',
      onClick: () => onCopilot?.(),
    },
  ]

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

      {/* START PLAYING button + popover */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.4 }}
        ref={wrapperRef}
        style={{ position: 'relative', marginTop: '0.75rem' }}
      >
        <button
          onClick={() => setPopoverOpen(p => !p)}
          style={{
            fontFamily: 'Orbitron, sans-serif',
            fontWeight: 700,
            fontSize: '0.72rem',
            letterSpacing: '0.15em',
            color: 'var(--blue)',
            background: 'transparent',
            border: '1px solid rgba(79,195,247,0.4)',
            borderRadius: '8px',
            padding: '0.6rem 1.8rem',
            cursor: 'pointer',
            textTransform: 'uppercase',
          }}
        >
          Start Playing {popoverOpen ? '▴' : '▾'}
        </button>

        <AnimatePresence>
          {popoverOpen && (
            <ModePopover
              options={popoverOptions}
              onClose={() => setPopoverOpen(false)}
            />
          )}
        </AnimatePresence>
      </motion.div>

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
