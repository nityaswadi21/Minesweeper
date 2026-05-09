import { motion } from 'framer-motion'
import { Cell as CellType } from '../types/game'

const numColors: Record<number, string> = {
  1: '#4fc3f7',
  2: '#66bb6a',
  3: '#ef5350',
  4: '#ab47bc',
  5: '#ffd54f',
  6: '#26c6da',
  7: '#ff7043',
  8: '#bdbdbd',
}

interface Props {
  cell: CellType
  isPlayer: boolean
  exploded?: boolean
  onClick?: () => void
  onRightClick?: (e: React.MouseEvent) => void
}

export function Cell({ cell, isPlayer, exploded, onClick, onRightClick }: Props) {
  const size = 28

  let bg = 'var(--deep)'
  let content: React.ReactNode = null
  let border = '1px solid rgba(255,255,255,0.06)'
  let shadow = ''

  if (cell.revealed) {
    bg = 'rgba(255,255,255,0.04)'
    border = '1px solid rgba(255,255,255,0.04)'
    if (cell.mine) {
      bg = 'rgba(255,60,60,0.25)'
      content = <span style={{ fontSize: '14px' }}>💣</span>
      shadow = exploded ? '0 0 18px rgba(255,107,107,0.9)' : ''
    } else if (cell.val > 0) {
      content = (
        <span style={{ color: numColors[cell.val] ?? '#fff', fontWeight: 700, fontSize: '12px', fontFamily: 'Orbitron, sans-serif' }}>
          {cell.val}
        </span>
      )
    }
  } else if (cell.flagged) {
    content = <span style={{ color: 'var(--red)', fontSize: '12px' }}>⚑</span>
  }

  return (
    <motion.div
      initial={cell.revealed ? { scale: 0.7, opacity: 0 } : false}
      animate={
        exploded
          ? { x: [0, -6, 6, -4, 4, 0], scale: [1, 1.1, 0.95, 1] }
          : cell.revealed
          ? { scale: 1, opacity: 1 }
          : {}
      }
      transition={exploded ? { duration: 0.4 } : { duration: 0.12 }}
      onClick={isPlayer && !cell.revealed && !cell.flagged ? onClick : undefined}
      onContextMenu={isPlayer ? onRightClick : undefined}
      style={{
        width: size,
        height: size,
        background: bg,
        border,
        borderRadius: '3px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: isPlayer && !cell.revealed ? 'pointer' : 'default',
        boxShadow: shadow,
        userSelect: 'none',
        transition: 'background 0.15s, box-shadow 0.15s',
        position: 'relative',
      }}
      whileHover={isPlayer && !cell.revealed && !cell.flagged ? {
        background: 'rgba(79,195,247,0.12)',
        boxShadow: '0 0 8px rgba(79,195,247,0.3)',
      } : undefined}
    >
      {content}
    </motion.div>
  )
}
