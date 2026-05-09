import { useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GridSize, AILevel, GRID_CONFIGS } from './types/game'
import { useGame } from './hooks/useGame'
import { useAI } from './hooks/useAI'
import { useTimer } from './hooks/useTimer'
import { StarField } from './components/StarField'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { ConfigBar } from './components/ConfigBar'
import { RaceStatus } from './components/RaceStatus'
import { Board } from './components/Board'
import { LiveFeed } from './components/LiveFeed'
import { ResultOverlay } from './components/ResultOverlay'
import { Leaderboard } from './components/Leaderboard'

export default function App({ onCopilot }: { onCopilot?: () => void }) {
  const gameRef = useRef<HTMLElement>(null)

  const [gridSize, setGridSize] = useState<GridSize>('10x10')
  const [aiLevel, setAILevel] = useState<AILevel>('Detective')
  const config = GRID_CONFIGS[gridSize]

  const { state, newRace, togglePause, playerReveal, playerFlag, aiReveal, aiFlag } = useGame(config, gridSize, aiLevel)
  const { ms, formatted, reset } = useTimer(state.status === 'playing')

  const [exploded, setExploded] = useState<{ r: number; c: number } | null>(null)

  const handleReveal = useCallback((r: number, c: number) => {
    const cell = state.playerBoard[r]?.[c]
    if (!cell) return
    if (state.minesPlaced && cell.mine) {
      setExploded({ r, c })
      setTimeout(() => setExploded(null), 600)
    }
    playerReveal(r, c, ms)
  }, [state.playerBoard, state.minesPlaced, playerReveal, ms])

  const aiHooks = {
    aiReveal: (r: number, c: number, text: string, _ms: number) => {
      // Detective & Oracle: check if it would be a mine, flag instead
      const sharedCell = state.playerBoard[r]?.[c]
      if (aiLevel !== 'Rookie' && state.minesPlaced && sharedCell?.mine) {
        aiFlag(r, c)
        return
      }
      aiReveal(r, c, text, ms)
    },
    aiFlag,
  }

  useAI(state, aiHooks, config.rows, config.cols, aiLevel, ms)

  function handleNew() {
    reset()
    setExploded(null)
    newRace()
  }

  function scrollToGame() {
    gameRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const finished = state.status === 'won' || state.status === 'lost'

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <StarField />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <Nav activePage="race" onCopilot={onCopilot} />

        <Hero onStart={() => { scrollToGame() }} onCopilot={onCopilot} />

        <motion.section
          ref={gameRef}
          id="game"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ padding: '2rem 1rem', maxWidth: '1100px', margin: '0 auto' }}
        >
          <ConfigBar
            gridSize={gridSize}
            aiLevel={aiLevel}
            status={state.status}
            onGridChange={g => { setGridSize(g) }}
            onAIChange={a => { setAILevel(a) }}
            onPause={togglePause}
            onNew={handleNew}
          />

          <RaceStatus
            pRevealed={state.pRevealed}
            aiRevealed={state.aiRevealed}
            totalSafe={state.totalSafe}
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
              <Board
                board={state.playerBoard}
                isPlayer
                label="YOUR BOARD"
                color="var(--blue)"
                explodedCell={exploded}
                onReveal={handleReveal}
                onFlag={playerFlag}
              />

              {/* VS Badge */}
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
                  border: '2px solid var(--panel-border)',
                  fontFamily: 'Orbitron, sans-serif',
                  fontWeight: 800,
                  fontSize: '0.75rem',
                  color: 'var(--muted)',
                  letterSpacing: '0.05em',
                  flexShrink: 0,
                }}
              >
                VS
              </div>

              <Board
                board={state.aiBoard}
                isPlayer={false}
                label="AI BOARD"
                color="var(--red)"
              />
            </div>

            {/* Result Overlay */}
            <AnimatePresence>
              {finished && (
                <ResultOverlay
                  result={state.status as 'won' | 'lost'}
                  formatted={formatted}
                  pRevealed={state.pRevealed}
                  totalSafe={state.totalSafe}
                  onNew={handleNew}
                />
              )}
            </AnimatePresence>
          </div>

          <LiveFeed events={state.feed} />
        </motion.section>

        <Leaderboard entries={state.leaderboard} />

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
          MINE RACE · ZERO-GRAVITY EDITION · {new Date().getFullYear()}
        </footer>
      </div>
    </div>
  )
}
