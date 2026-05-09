interface Props {
  revealed: number
  totalSafe: number
  totalMines: number
  flagged: number
  formatted: string
}

function Bar({ pct, color }: { pct: number; color: string }) {
  return (
    <div
      style={{
        height: '6px',
        borderRadius: '3px',
        background: 'rgba(255,255,255,0.07)',
        overflow: 'hidden',
        width: '100%',
      }}
    >
      <div
        style={{
          height: '100%',
          width: `${pct * 100}%`,
          background: color,
          borderRadius: '3px',
          transition: 'width 0.3s ease',
          boxShadow: `0 0 8px ${color}`,
        }}
      />
    </div>
  )
}

export function CopilotStatus({ revealed, totalSafe, totalMines, flagged, formatted }: Props) {
  const pct = totalSafe > 0 ? revealed / totalSafe : 0
  const minesLeft = Math.max(0, totalMines - flagged)

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr auto 1fr',
        alignItems: 'center',
        gap: '1rem',
        padding: '0.75rem 1.25rem',
        background: 'var(--panel)',
        border: '1px solid var(--panel-border)',
        borderRadius: '10px',
        marginBottom: '1rem',
      }}
    >
      {/* Progress */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span
            style={{
              fontFamily: 'Orbitron, sans-serif',
              fontSize: '0.55rem',
              letterSpacing: '0.15em',
              color: 'var(--muted)',
            }}
          >
            MISSION STATUS
          </span>
          <span
            style={{
              fontFamily: 'Orbitron, sans-serif',
              fontSize: '1rem',
              color: 'var(--gold)',
              textShadow: '0 0 12px var(--gold)',
            }}
          >
            {revealed}
            <span style={{ fontSize: '0.6rem', color: 'var(--muted)', marginLeft: '2px' }}>/{totalSafe}</span>
          </span>
        </div>
        <Bar pct={pct} color="var(--gold)" />
      </div>

      {/* Timer */}
      <div
        style={{
          fontFamily: 'Orbitron, sans-serif',
          fontWeight: 700,
          fontSize: '1.6rem',
          color: 'var(--text)',
          letterSpacing: '0.08em',
          textAlign: 'center',
          minWidth: '96px',
          textShadow: '0 0 20px rgba(232,232,240,0.3)',
        }}
      >
        {formatted}
      </div>

      {/* Mines remaining */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'flex-end' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.4rem' }}>
          <span
            style={{
              fontFamily: 'Orbitron, sans-serif',
              fontSize: '0.55rem',
              letterSpacing: '0.15em',
              color: 'var(--muted)',
            }}
          >
            MINES LEFT
          </span>
          <span
            style={{
              fontFamily: 'Orbitron, sans-serif',
              fontSize: '1rem',
              color: minesLeft === 0 ? 'var(--gold)' : 'var(--red)',
              textShadow: `0 0 12px ${minesLeft === 0 ? 'var(--gold)' : 'var(--red)'}`,
            }}
          >
            {minesLeft}
          </span>
        </div>
        <div
          style={{
            height: '6px',
            borderRadius: '3px',
            background: 'rgba(255,255,255,0.07)',
            overflow: 'hidden',
            width: '100%',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${totalMines > 0 ? (flagged / totalMines) * 100 : 0}%`,
              background: 'var(--red)',
              borderRadius: '3px',
              transition: 'width 0.3s ease',
              float: 'right',
              boxShadow: '0 0 8px var(--red)',
            }}
          />
        </div>
      </div>
    </div>
  )
}
