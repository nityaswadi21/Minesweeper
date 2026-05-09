interface NavProps {
  activePage?: 'race' | 'copilot'
  onCopilot?: () => void
  onBack?: () => void
}

const navLinkStyle: React.CSSProperties = {
  fontFamily: 'Space Mono, monospace',
  fontSize: '0.65rem',
  letterSpacing: '0.12em',
  background: 'transparent',
  border: '1px solid var(--panel-border)',
  borderRadius: '6px',
  padding: '4px 12px',
  cursor: 'pointer',
  textTransform: 'uppercase' as const,
  transition: 'border-color 0.15s, color 0.15s',
}

export function Nav({ activePage, onCopilot, onBack }: NavProps) {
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

      <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        {activePage === 'copilot' && onBack && (
          <button
            onClick={onBack}
            style={{ ...navLinkStyle, color: 'var(--muted)' }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.color = 'var(--text)'
              ;(e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.2)'
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.color = 'var(--muted)'
              ;(e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--panel-border)'
            }}
          >
            ← Race Mode
          </button>
        )}
        {activePage !== 'copilot' && onCopilot && (
          <button
            onClick={onCopilot}
            style={{ ...navLinkStyle, color: 'var(--gold)', borderColor: 'rgba(255,213,79,0.3)' }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,213,79,0.08)'
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.background = 'transparent'
            }}
          >
            🤝 Co-pilot
          </button>
        )}
      </div>
    </nav>
  )
}
