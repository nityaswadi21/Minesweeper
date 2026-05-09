interface Props {
  pRevealed: number
  aiRevealed: number
  totalSafe: number
  formatted: string
}

function Bar({ pct, color, reverse }: { pct: number; color: string; reverse?: boolean }) {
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
          marginLeft: reverse ? 'auto' : undefined,
          boxShadow: `0 0 8px ${color}`,
          float: reverse ? 'right' : 'left',
        }}
      />
    </div>
  )
}

export function RaceStatus({ pRevealed, aiRevealed, totalSafe, formatted }: Props) {
  const pPct = totalSafe > 0 ? pRevealed / totalSafe : 0
  const aPct = totalSafe > 0 ? aiRevealed / totalSafe : 0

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
      {/* Player */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.65rem', letterSpacing: '0.15em', color: 'var(--blue)' }}>
            YOU
          </span>
          <span style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '1rem', color: 'var(--blue)', textShadow: '0 0 12px var(--blue)' }}>
            {pRevealed}
            <span style={{ fontSize: '0.6rem', color: 'var(--muted)', marginLeft: '2px' }}>/{totalSafe}</span>
          </span>
        </div>
        <Bar pct={pPct} color="var(--blue)" />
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

      {/* AI */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '1rem', color: 'var(--red)', textShadow: '0 0 12px var(--red)' }}>
            {aiRevealed}
            <span style={{ fontSize: '0.6rem', color: 'var(--muted)', marginLeft: '2px' }}>/{totalSafe}</span>
          </span>
          <span style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.65rem', letterSpacing: '0.15em', color: 'var(--red)' }}>
            AI
          </span>
        </div>
        <Bar pct={aPct} color="var(--red)" reverse />
      </div>
    </div>
  )
}
