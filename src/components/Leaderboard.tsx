import { motion, AnimatePresence } from 'framer-motion'
import { LeaderboardEntry } from '../types/game'

function fmtTime(ms: number) {
  const s = Math.floor(ms / 1000)
  const m = Math.floor(s / 60)
  return `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
}

export function Leaderboard({ entries }: { entries: LeaderboardEntry[] }) {
  if (!entries.length) return null

  return (
    <section style={{ position: 'relative', zIndex: 1, padding: '2rem', maxWidth: '860px', margin: '0 auto' }}>
      <h2
        style={{
          fontFamily: 'Orbitron, sans-serif',
          fontWeight: 700,
          fontSize: '0.85rem',
          letterSpacing: '0.25em',
          color: 'var(--muted)',
          marginBottom: '1rem',
          textTransform: 'uppercase',
        }}
      >
        Session Leaderboard
      </h2>

      <div
        style={{
          background: 'var(--panel)',
          border: '1px solid var(--panel-border)',
          borderRadius: '10px',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '48px 70px 1fr 1fr 90px 70px',
            padding: '0.5rem 1rem',
            borderBottom: '1px solid var(--panel-border)',
          }}
        >
          {['#', 'Result', 'Grid', 'AI Level', 'Time', 'Cleared'].map(h => (
            <span
              key={h}
              style={{
                fontFamily: 'Space Mono, monospace',
                fontSize: '0.6rem',
                letterSpacing: '0.15em',
                color: 'var(--muted)',
                textTransform: 'uppercase',
              }}
            >
              {h}
            </span>
          ))}
        </div>

        <AnimatePresence initial={false}>
          {entries.map((e, i) => (
            <motion.div
              key={`${e.result}-${e.timeMs}-${i}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
              style={{
                display: 'grid',
                gridTemplateColumns: '48px 70px 1fr 1fr 90px 70px',
                padding: '0.55rem 1rem',
                borderBottom: i < entries.length - 1 ? '1px solid var(--panel-border)' : 'none',
                background: i === 0 ? 'rgba(255,213,79,0.04)' : 'transparent',
              }}
            >
              <span
                style={{
                  fontFamily: 'Space Mono, monospace',
                  fontSize: '0.75rem',
                  color: i === 0 ? 'var(--gold)' : 'var(--muted)',
                  fontWeight: 700,
                }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span
                style={{
                  fontFamily: 'Orbitron, sans-serif',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  color: e.result === 'WIN' ? 'var(--blue)' : 'var(--red)',
                  letterSpacing: '0.1em',
                }}
              >
                {e.result}
              </span>
              <span style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.72rem', color: 'var(--text)' }}>
                {e.grid}
              </span>
              <span style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.72rem', color: 'var(--text)' }}>
                {e.aiLevel}
              </span>
              <span style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.72rem', color: 'var(--text)' }}>
                {fmtTime(e.timeMs)}
              </span>
              <span style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.72rem', color: 'var(--text)' }}>
                {e.cleared}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  )
}
