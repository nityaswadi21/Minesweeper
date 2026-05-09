import { useEffect, useRef } from 'react'
import { Board, FeedEvent } from '../types/game'
import { CopilotState } from './useCopilot'

function getNeighbors(rows: number, cols: number, r: number, c: number) {
  const neighbors: { r: number; c: number }[] = []
  for (let dr = -1; dr <= 1; dr++)
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue
      const nr = r + dr, nc = c + dc
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) neighbors.push({ r: nr, c: nc })
    }
  return neighbors
}

function constraintSolve(
  board: Board, rows: number, cols: number
): { safe: { r: number; c: number }[]; mines: { r: number; c: number }[] } {
  const safe: { r: number; c: number }[] = []
  const mines: { r: number; c: number }[] = []

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cell = board[r][c]
      if (!cell.revealed || cell.val === 0) continue
      const neighbors = getNeighbors(rows, cols, r, c)
      const hidden = neighbors.filter(n => !board[n.r][n.c].revealed && !board[n.r][n.c].flagged)
      const flagged = neighbors.filter(n => board[n.r][n.c].flagged)

      const remaining = cell.val - flagged.length
      if (remaining === 0 && hidden.length > 0) {
        safe.push(...hidden)
      } else if (remaining === hidden.length && hidden.length > 0) {
        mines.push(...hidden)
      }
    }
  }
  return { safe, mines }
}

interface CopilotAIHooks {
  aiReveal: (r: number, c: number, text: string) => void
  aiFlag: (r: number, c: number) => void
  addFeed: (text: string, kind: FeedEvent['kind']) => void
}

export function useCopilotAI(
  state: CopilotState,
  hooks: CopilotAIHooks,
  rows: number,
  cols: number,
  intervalMs: number,
) {
  const hooksRef = useRef(hooks)
  hooksRef.current = hooks

  const boardRef = useRef(state.board)
  boardRef.current = state.board

  const warnedRef = useRef(false)

  useEffect(() => {
    if (state.status !== 'playing' || !state.minesPlaced) return
    warnedRef.current = false

    const id = setInterval(() => {
      const board = boardRef.current
      const { safe, mines } = constraintSolve(board, rows, cols)

      // Flag deduced mines first
      for (const m of mines) {
        if (!board[m.r][m.c].flagged && !board[m.r][m.c].revealed) {
          hooksRef.current.aiFlag(m.r, m.c)
          warnedRef.current = false
          return
        }
      }

      // Reveal deduced safe cells
      for (const s of safe) {
        if (!board[s.r][s.c].revealed && !board[s.r][s.c].flagged) {
          hooksRef.current.aiReveal(s.r, s.c, 'AI revealed a safe cell')
          warnedRef.current = false
          return
        }
      }

      // No certain moves — warn once per stretch of inactivity
      if (!warnedRef.current) {
        hooksRef.current.addFeed('Warning: AI has no safe moves — your turn to decide', 'system')
        warnedRef.current = true
      }
    }, intervalMs)

    return () => clearInterval(id)
  }, [state.status, state.minesPlaced, rows, cols, intervalMs])
}
