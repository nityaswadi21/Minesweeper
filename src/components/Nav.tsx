export function Nav() {
  return (
    <nav
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        borderBottom: '1px solid var(--panel-border)',
        background: 'rgba(3,3,10,0.85)',
        backdropFilter: 'blur(12px)',
        padding: '0.75rem 2rem',
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
      }}
    >
      <span
        style={{
          fontFamily: 'Orbitron, sans-serif',
          fontWeight: 800,
          fontSize: '1.25rem',
          letterSpacing: '0.12em',
          color: 'var(--blue)',
          textShadow: '0 0 16px var(--blue)',
        }}
      >
        MINE RACE
      </span>
      <span
        style={{
          fontFamily: 'Space Mono, monospace',
          fontSize: '0.6rem',
          letterSpacing: '0.15em',
          color: 'var(--gold)',
          background: 'rgba(255,213,79,0.12)',
          border: '1px solid rgba(255,213,79,0.3)',
          borderRadius: '999px',
          padding: '2px 10px',
          textTransform: 'uppercase',
        }}
      >
        Zero-Gravity Edition
      </span>
    </nav>
  )
}
