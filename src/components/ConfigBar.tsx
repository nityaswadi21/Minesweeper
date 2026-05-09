import { GridSize, AILevel } from '../types/game'

interface Props {
  gridSize: GridSize
  aiLevel: AILevel
  status: string
  onGridChange: (g: GridSize) => void
  onAIChange: (a: AILevel) => void
  onPause: () => void
  onNew: () => void
}

const selectStyle: React.CSSProperties = {
  fontFamily: 'Space Mono, monospace',
  fontSize: '0.75rem',
  color: 'var(--text)',
  background: 'var(--deep)',
  border: '1px solid var(--panel-border)',
  borderRadius: '6px',
  padding: '0.4rem 0.7rem',
  cursor: 'pointer',
  outline: 'none',
}

const btnBase: React.CSSProperties = {
  fontFamily: 'Orbitron, sans-serif',
  fontWeight: 600,
  fontSize: '0.7rem',
  letterSpacing: '0.1em',
  border: '1px solid var(--panel-border)',
  borderRadius: '6px',
  padding: '0.4rem 1rem',
  cursor: 'pointer',
  textTransform: 'uppercase' as const,
}

export function ConfigBar({ gridSize, aiLevel, status, onGridChange, onAIChange, onPause, onNew }: Props) {
  const isActive = status === 'playing' || status === 'paused'
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.75rem',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0.75rem 1rem',
        background: 'var(--panel)',
        border: '1px solid var(--panel-border)',
        borderRadius: '10px',
        marginBottom: '1rem',
      }}
    >
      <label style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.7rem', color: 'var(--muted)' }}>
        Grid
        <select
          value={gridSize}
          onChange={e => onGridChange(e.target.value as GridSize)}
          disabled={isActive}
          style={{ ...selectStyle, marginLeft: '0.5rem' }}
        >
          <option value="8x8">Easy 8×8 · 10 mines</option>
          <option value="10x10">Medium 10×10 · 18 mines</option>
          <option value="12x12">Hard 12×12 · 28 mines</option>
        </select>
      </label>

      <label style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.7rem', color: 'var(--muted)' }}>
        AI Level
        <select
          value={aiLevel}
          onChange={e => onAIChange(e.target.value as AILevel)}
          disabled={isActive}
          style={{ ...selectStyle, marginLeft: '0.5rem' }}
        >
          <option value="Rookie">Rookie</option>
          <option value="Detective">Detective</option>
          <option value="Oracle">Oracle</option>
        </select>
      </label>

      {isActive && (
        <button
          onClick={onPause}
          style={{
            ...btnBase,
            color: status === 'paused' ? 'var(--blue)' : 'var(--gold)',
            background: 'transparent',
          }}
        >
          {status === 'paused' ? '▶ Resume' : '⏸ Pause'}
        </button>
      )}

      <button
        onClick={onNew}
        style={{
          ...btnBase,
          color: 'var(--void)',
          background: 'var(--blue)',
          border: 'none',
        }}
      >
        ⚡ New Race
      </button>
    </div>
  )
}
