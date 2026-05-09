import { motion } from 'framer-motion'

interface Props {
  result: 'won' | 'lost'
  formatted: string
  revealed: number
  totalSafe: number
  flagged: number
  totalMines: number
  onNew: () => void
}

export function CopilotResultOverlay({ result, formatted, revealed, totalSafe, flagged, totalMines, onNew }: Props) {
  const won = result === 'won'
  const color = won ? 'var(--gold)' : 'var(--red)'

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 20,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(3,3,10,0.88)',
        backdropFilter: 'blur(8px)',
        borderRadius: '12px',
        gap: '1rem',
      }}
    >
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.4 }}
        style={{
          fontFamily: 'Orbitron, sans-serif',
          fontWeight: 900,
          fontSize: 'clamp(1.6rem, 5vw, 3rem)',
          letterSpacing: '0.1em',
          color,
          textShadow: `0 0 60px ${color}`,
          textAlign: 'center',
        }}
      >
        {won ? 'MISSION COMPLETE' : 'MISSION FAILED'}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
        style={{
          fontFamily: 'Space Mono, monospace',
          fontSize: '0.8rem',
          color: 'var(--muted)',
          textAlign: 'center',
        }}
      >
        {won
          ? 'You and the AI cleared the field together.'
          : 'You hit a mine. The AI couldn\'t save you.'}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.3rem',
          fontFamily: 'Space Mono, monospace',
          fontSize: '0.8rem',
          color: 'var(--muted)',
        }}
      >
        <span>Time: <strong style={{ color: 'var(--text)' }}>{formatted}</strong></span>
        <span>Cells cleared: <strong style={{ color: 'var(--text)' }}>{revealed} / {totalSafe}</strong></span>
        <span>Mines flagged: <strong style={{ color: 'var(--text)' }}>{flagged} / {totalMines}</strong></span>
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        whileHover={{ scale: 1.05, boxShadow: `0 0 28px ${color}` }}
        whileTap={{ scale: 0.97 }}
        onClick={onNew}
        style={{
          fontFamily: 'Orbitron, sans-serif',
          fontWeight: 700,
          fontSize: '0.8rem',
          letterSpacing: '0.15em',
          color: 'var(--void)',
          background: color,
          border: 'none',
          borderRadius: '8px',
          padding: '0.75rem 2rem',
          cursor: 'pointer',
          textTransform: 'uppercase',
          marginTop: '0.5rem',
        }}
      >
        New Mission
      </motion.button>
    </motion.div>
  )
}
