import { CopilotGridSize, CopilotSpeed, COPILOT_GRID_CONFIGS, COPILOT_SPEEDS } from '../types/game'

interface Props {
  gridSize: CopilotGridSize
  speed: CopilotSpeed
  status: string
  onGridChange: (g: CopilotGridSize) => void
  onSpeedChange: (s: CopilotSpeed) => void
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

export function CopilotConfigBar({ gridSize, speed, status, onGridChange, onSpeedChange, onNew }: Props) {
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
        border: '1px solid rgba(255,213,79,0.12)',
        borderRadius: '10px',
        marginBottom: '1rem',
      }}
    >
      <label style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.7rem', color: 'var(--muted)' }}>
        Grid
        <select
          value={gridSize}
          onChange={e => onGridChange(e.target.value as CopilotGridSize)}
          disabled={isActive}
          style={{ ...selectStyle, marginLeft: '0.5rem' }}
        >
          {(Object.keys(COPILOT_GRID_CONFIGS) as CopilotGridSize[]).map(key => (
            <option key={key} value={key}>{COPILOT_GRID_CONFIGS[key].label}</option>
          ))}
        </select>
      </label>

      <label style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.7rem', color: 'var(--muted)' }}>
        AI Speed
        <select
          value={speed}
          onChange={e => onSpeedChange(e.target.value as CopilotSpeed)}
          disabled={isActive}
          style={{ ...selectStyle, marginLeft: '0.5rem' }}
        >
          {(Object.keys(COPILOT_SPEEDS) as CopilotSpeed[]).map(key => (
            <option key={key} value={key}>{key} ({COPILOT_SPEEDS[key]}ms)</option>
          ))}
        </select>
      </label>

      <button
        onClick={onNew}
        style={{
          ...btnBase,
          color: 'var(--void)',
          background: 'var(--gold)',
          border: 'none',
        }}
      >
        ⚡ New Mission
      </button>
    </div>
  )
}
