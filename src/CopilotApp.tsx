import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CopilotGridSize, CopilotSpeed, COPILOT_GRID_CONFIGS, COPILOT_SPEEDS } from './types/game'
import { useCopilot } from './hooks/useCopilot'
import { useCopilotAI } from './hooks/useCopilotAI'
import { useTimer } from './hooks/useTimer'
import { StarField } from './components/StarField'
import { Nav } from './components/Nav'
import { Board } from './components/Board'
import { CopilotStatus } from './components/CopilotStatus'
import { CopilotConfigBar } from './components/CopilotConfigBar'
import { CopilotResultOverlay } from './components/CopilotResultOverlay'
import { LiveFeed } from './components/LiveFeed'

interface Props {
  onBack: () => void
}

export function CopilotApp({ onBack }: Props) {
  const [gridSize, setGridSize] = useState<CopilotGridSize>('Easy')
  const [speed, setSpeed] = useState<CopilotSpeed>('Balanced')

  const config = COPILOT_GRID_CONFIGS[gridSize]
  const intervalMs = COPILOT_SPEEDS[speed]

  const { state, newGame, playerReveal, playerFlag, aiReveal, aiFlag, addFeed } = useCopilot(config, gridSize)
  const { formatted, reset } = useTimer(state.status === 'playing')

  const [exploded, setExploded] = useState<{ r: number; c: number } | null>(null)

  const handleReveal = useCallback((r: number, c: number) => {
    const cell = state.board[r]?.[c]
    if (!cell) return
    if (state.minesPlaced && cell.mine) {
      setExploded({ r, c })
      setTimeout(() => setExploded(null), 600)
    }
    playerReveal(r, c)
  }, [state.board, state.minesPlaced, playerReveal])

  const aiHooks = {
    aiReveal: (r: number, c: number, text: string) => aiReveal(r, c, text),
    aiFlag: (r: number, c: number) => aiFlag(r, c),
    addFeed,
  }

  useCopilotAI(state, aiHooks, config.rows, config.cols, intervalMs)

  function handleNew() {
    reset()
    setExploded(null)
    newGame()
  }

  const finished = state.status === 'won' || state.status === 'lost'

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <StarField />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <Nav activePage="copilot" onBack={onBack} />

        {/* Co-pilot header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            textAlign: 'center',
            padding: '2rem 1rem 0.5rem',
          }}
        >
          <div
            style={{
              fontFamily: 'Orbitron, sans-serif',
              fontWeight: 900,
              fontSize: 'clamp(1.4rem, 4vw, 2.5rem)',
              letterSpacing: '0.1em',
              color: 'var(--gold)',
              textShadow: '0 0 40px rgba(255,213,79,0.5)',
            }}
          >
            AI CO-PILOT
          </div>
          <div
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: '0.75rem',
              color: 'var(--muted)',
              letterSpacing: '0.2em',
              marginTop: '0.4rem',
            }}
          >
            You + AI vs a harder field. Survive together.
          </div>
        </motion.div>

        <motion.section
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{ padding: '1.5rem 1rem', maxWidth: '1200px', margin: '0 auto' }}
        >
          <CopilotConfigBar
            gridSize={gridSize}
            speed={speed}
            status={state.status}
            onGridChange={g => { setGridSize(g) }}
            onSpeedChange={s => { setSpeed(s) }}
            onNew={handleNew}
          />

          <CopilotStatus
            revealed={state.revealed}
            totalSafe={state.totalSafe}
            totalMines={state.totalMines}
            flagged={state.flagged}
            formatted={formatted}
          />

          {/* Boards + VS Badge */}
          <div style={{ position: 'relative' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1.5rem',
                justifyContent: 'center',
                alignItems: 'flex-start',
                padding: '1rem 0',
              }}
            >
              {/* Player board */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem' }}>
                <Board
                  board={state.board}
                  isPlayer
                  label="YOUR FIELD"
                  color="var(--blue)"
                  explodedCell={exploded}
                  onReveal={handleReveal}
                  onFlag={playerFlag}
                />
                <div
                  style={{
                    fontFamily: 'Space Mono, monospace',
                    fontSize: '0.6rem',
                    color: 'var(--muted)',
                    letterSpacing: '0.15em',
                  }}
                >
                  LEFT-CLICK reveal · RIGHT-CLICK flag
                </div>
              </div>

              {/* Co-pilot badge */}
              <div
                style={{
                  display: 'flex',
                  alignSelf: 'center',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '52px',
                  height: '52px',
                  borderRadius: '50%',
                  background: 'var(--deep)',
                  border: '2px solid rgba(255,213,79,0.3)',
                  fontFamily: 'Orbitron, sans-serif',
                  fontWeight: 800,
                  fontSize: '0.7rem',
                  color: 'var(--gold)',
                  letterSpacing: '0.05em',
                  flexShrink: 0,
                  textShadow: '0 0 12px var(--gold)',
                }}
              >
                🤝
              </div>

              {/* AI assist board — read-only mirror of the same board */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem' }}>
                <Board
                  board={state.board}
                  isPlayer={false}
                  label="AI ASSIST"
                  color="var(--gold)"
                  accentRgb="255,213,79"
                />
                <div
                  style={{
                    fontFamily: 'Space Mono, monospace',
                    fontSize: '0.6rem',
                    color: 'var(--muted)',
                    letterSpacing: '0.15em',
                  }}
                >
                  AI flags mines · AI reveals safe cells
                </div>
              </div>
            </div>

            {/* Result Overlay */}
            <AnimatePresence>
              {finished && (
                <CopilotResultOverlay
                  result={state.status as 'won' | 'lost'}
                  formatted={formatted}
                  revealed={state.revealed}
                  totalSafe={state.totalSafe}
                  flagged={state.flagged}
                  totalMines={state.totalMines}
                  onNew={handleNew}
                />
              )}
            </AnimatePresence>
          </div>

          <LiveFeed events={state.feed} aiColor="var(--gold)" />
        </motion.section>

        <footer
          style={{
            textAlign: 'center',
            padding: '2.5rem',
            fontFamily: 'Space Mono, monospace',
            fontSize: '0.65rem',
            color: 'var(--muted)',
            letterSpacing: '0.15em',
            borderTop: '1px solid var(--panel-border)',
            marginTop: '2rem',
          }}
        >
          MINE RACE · CO-PILOT MODE · {new Date().getFullYear()}
        </footer>
      </div>
    </div>
  )
}
