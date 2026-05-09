import { motion, AnimatePresence } from 'framer-motion'
import { FeedEvent } from '../types/game'

const kindColor: Record<FeedEvent['kind'], string> = {
  player: 'var(--blue)',
  ai: 'var(--red)',
  system: 'var(--muted)',
}

export function LiveFeed({ events, aiColor }: { events: FeedEvent[]; aiColor?: string }) {
  const resolvedKindColor = aiColor
    ? { ...kindColor, ai: aiColor }
    : kindColor
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1.5rem',
        padding: '0.5rem 1rem',
        background: 'var(--panel)',
        border: '1px solid var(--panel-border)',
        borderRadius: '8px',
        overflowX: 'auto',
        whiteSpace: 'nowrap',
        marginTop: '0.75rem',
        minHeight: '36px',
      }}
    >
      <span style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.55rem', letterSpacing: '0.2em', color: 'var(--muted)', flexShrink: 0 }}>
        LIVE FEED
      </span>
      <AnimatePresence initial={false}>
        {events.map(ev => (
          <motion.span
            key={ev.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: '0.7rem',
              color: resolvedKindColor[ev.kind],
              flexShrink: 0,
            }}
          >
            {ev.text}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  )
}
