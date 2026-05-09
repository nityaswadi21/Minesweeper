import { motion } from 'framer-motion'
import { Board as BoardType } from '../types/game'
import { Cell } from './Cell'

interface Props {
  board: BoardType
  isPlayer: boolean
  label: string
  color: string
  accentRgb?: string  // overrides the blue/red border+shadow with a custom rgb triple
  explodedCell?: { r: number; c: number } | null
  onReveal?: (r: number, c: number) => void
  onFlag?: (r: number, c: number) => void
}

export function Board({ board, isPlayer, label, color, accentRgb, explodedCell, onReveal, onFlag }: Props) {
  const rows = board.length
  const cols = rows > 0 ? board[0].length : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.5rem',
      }}
    >
      <div
        style={{
          fontFamily: 'Orbitron, sans-serif',
          fontSize: '0.7rem',
          letterSpacing: '0.2em',
          color,
          textShadow: `0 0 12px ${color}`,
          marginBottom: '4px',
        }}
      >
        {label}
      </div>
      <div
        style={{
          background: 'var(--deep)',
          border: accentRgb
            ? `1px solid rgba(${accentRgb},0.2)`
            : `1px solid ${isPlayer ? 'rgba(79,195,247,0.2)' : 'rgba(255,107,107,0.2)'}`,
          borderRadius: '8px',
          padding: '8px',
          boxShadow: accentRgb
            ? `0 0 24px rgba(${accentRgb},0.08)`
            : isPlayer
            ? '0 0 24px rgba(79,195,247,0.08)'
            : '0 0 24px rgba(255,107,107,0.08)',
        }}
      >
        {Array.from({ length: rows }, (_, r) => (
          <div key={r} style={{ display: 'flex', gap: '2px', marginBottom: r < rows - 1 ? '2px' : 0 }}>
            {Array.from({ length: cols }, (_, c) => (
              <Cell
                key={c}
                cell={board[r][c]}
                isPlayer={isPlayer}
                exploded={explodedCell?.r === r && explodedCell?.c === c}
                onClick={() => onReveal?.(r, c)}
                onRightClick={e => { e.preventDefault(); onFlag?.(r, c) }}
              />
            ))}
          </div>
        ))}
      </div>
    </motion.div>
  )
}
