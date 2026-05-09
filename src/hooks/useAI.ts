import { useEffect, useRef } from 'react'
import { Board, AILevel, AI_INTERVALS } from '../types/game'
import { GameState } from './useGame'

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

function pickRandom(board: Board, rows: number, cols: number): { r: number; c: number } | null {
  const candidates: { r: number; c: number }[] = []
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      if (!board[r][c].revealed && !board[r][c].flagged) candidates.push({ r, c })
  if (!candidates.length) return null
  return candidates[Math.floor(Math.random() * candidates.length)]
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

function probabilityPick(board: Board, rows: number, cols: number): { r: number; c: number } | null {
  const prob = new Map<string, number>()
  const count = new Map<string, number>()

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cell = board[r][c]
      if (!cell.revealed || cell.val === 0) continue
      const neighbors = getNeighbors(rows, cols, r, c)
      const hidden = neighbors.filter(n => !board[n.r][n.c].revealed && !board[n.r][n.c].flagged)
      const flagged = neighbors.filter(n => board[n.r][n.c].flagged).length
      const remaining = cell.val - flagged
      if (hidden.length === 0) continue
      const p = remaining / hidden.length
      for (const n of hidden) {
        const key = `${n.r},${n.c}`
        prob.set(key, (prob.get(key) ?? 0) + p)
        count.set(key, (count.get(key) ?? 0) + 1)
      }
    }
  }

  let bestKey: string | null = null
  let bestProb = Infinity
  for (const [key, total] of prob.entries()) {
    const avg = total / (count.get(key) ?? 1)
    if (avg < bestProb) { bestProb = avg; bestKey = key }
  }
  if (!bestKey) return null
  const [br, bc] = bestKey.split(',').map(Number)
  return { r: br, c: bc }
}

interface AIHooks {
  aiReveal: (r: number, c: number, text: string, ms: number) => void
  aiFlag: (r: number, c: number) => void
}

export function useAI(
  state: GameState,
  hooks: AIHooks,
  rows: number,
  cols: number,
  aiLevel: AILevel,
  elapsedMs: number,
) {
  const elapsedRef = useRef(elapsedMs)
  elapsedRef.current = elapsedMs

  const hooksRef = useRef(hooks)
  hooksRef.current = hooks

  useEffect(() => {
    if (state.status !== 'playing' || !state.minesPlaced) return

    const interval = AI_INTERVALS[aiLevel]
    const id = setInterval(() => {
      const board = state.aiBoard

      if (aiLevel === 'Rookie') {
        const pick = pickRandom(board, rows, cols)
        if (pick) hooksRef.current.aiReveal(pick.r, pick.c, 'AI scanning randomly...', elapsedRef.current)
        return
      }

      // Detective & Oracle: constraint solving
      const { safe, mines } = constraintSolve(board, rows, cols)

      // Flag deduced mines first
      for (const m of mines) {
        if (!board[m.r][m.c].flagged && !board[m.r][m.c].revealed) {
          hooksRef.current.aiFlag(m.r, m.c)
          return
        }
      }

      // Reveal safe cells
      for (const s of safe) {
        if (!board[s.r][s.c].revealed && !board[s.r][s.c].flagged) {
          hooksRef.current.aiReveal(s.r, s.c, 'AI Deduced safe cell', elapsedRef.current)
          return
        }
      }

      // Fallback
      if (aiLevel === 'Oracle') {
        const pick = probabilityPick(board, rows, cols) ?? pickRandom(board, rows, cols)
        if (pick) hooksRef.current.aiReveal(pick.r, pick.c, 'AI Probability analysis...', elapsedRef.current)
      } else {
        const pick = pickRandom(board, rows, cols)
        if (pick) hooksRef.current.aiReveal(pick.r, pick.c, 'AI scanning randomly...', elapsedRef.current)
      }
    }, interval)

    return () => clearInterval(id)
  }, [state.status, state.minesPlaced, state.aiBoard, aiLevel, rows, cols])
}
