import { useState, useCallback, useRef } from 'react'
import { Board, Cell, FeedEvent, GameStatus, CopilotGridConfig, CopilotGridSize } from '../types/game'

function makeEmptyBoard(rows: number, cols: number): Board {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, (): Cell => ({
      revealed: false,
      flagged: false,
      mine: false,
      val: 0,
    }))
  )
}

function placeMines(board: Board, rows: number, cols: number, mines: number, safeR: number, safeC: number): Board {
  const next = board.map(row => row.map(c => ({ ...c })))
  const forbidden = new Set<string>()
  for (let dr = -1; dr <= 1; dr++)
    for (let dc = -1; dc <= 1; dc++) {
      const nr = safeR + dr, nc = safeC + dc
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols)
        forbidden.add(`${nr},${nc}`)
    }

  let placed = 0
  while (placed < mines) {
    const r = Math.floor(Math.random() * rows)
    const c = Math.floor(Math.random() * cols)
    if (!next[r][c].mine && !forbidden.has(`${r},${c}`)) {
      next[r][c].mine = true
      placed++
    }
  }

  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      if (next[r][c].mine) continue
      let count = 0
      for (let dr = -1; dr <= 1; dr++)
        for (let dc = -1; dc <= 1; dc++) {
          const nr = r + dr, nc = c + dc
          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && next[nr][nc].mine) count++
        }
      next[r][c].val = count
    }
  return next
}

function floodReveal(board: Board, rows: number, cols: number, r: number, c: number): Board {
  const next = board.map(row => row.map(cell => ({ ...cell })))
  const queue: [number, number][] = [[r, c]]
  while (queue.length) {
    const [cr, cc] = queue.shift()!
    if (cr < 0 || cr >= rows || cc < 0 || cc >= cols) continue
    const cell = next[cr][cc]
    if (cell.revealed || cell.flagged || cell.mine) continue
    cell.revealed = true
    if (cell.val === 0) {
      for (let dr = -1; dr <= 1; dr++)
        for (let dc = -1; dc <= 1; dc++)
          if (dr !== 0 || dc !== 0) queue.push([cr + dr, cc + dc])
    }
  }
  return next
}

function countRevealed(board: Board): number {
  return board.flat().filter(c => c.revealed && !c.mine).length
}

function countFlagged(board: Board): number {
  return board.flat().filter(c => c.flagged).length
}

let feedId = 0
function mkFeed(text: string, kind: FeedEvent['kind']): FeedEvent {
  return { id: feedId++, text, kind }
}

export interface CopilotState {
  board: Board
  status: GameStatus
  minesPlaced: boolean
  revealed: number
  flagged: number
  totalSafe: number
  totalMines: number
  feed: FeedEvent[]
}

export function useCopilot(config: CopilotGridConfig, _gridSize: CopilotGridSize) {
  const { rows, cols, mines } = config
  const totalSafe = rows * cols - mines

  const [state, setState] = useState<CopilotState>({
    board: makeEmptyBoard(rows, cols),
    status: 'idle',
    minesPlaced: false,
    revealed: 0,
    flagged: 0,
    totalSafe,
    totalMines: mines,
    feed: [mkFeed('— Mission awaits. Click New Mission to begin!', 'system')],
  })

  // Ref stores the board with full mine data, kept in sync after mine placement
  const boardRef = useRef<Board>(makeEmptyBoard(rows, cols))

  const newGame = useCallback(() => {
    const empty = makeEmptyBoard(rows, cols)
    boardRef.current = empty
    setState({
      board: empty,
      status: 'playing',
      minesPlaced: false,
      revealed: 0,
      flagged: 0,
      totalSafe,
      totalMines: mines,
      feed: [mkFeed('— Mission is live!', 'system')],
    })
  }, [rows, cols, mines, totalSafe])

  const playerReveal = useCallback((r: number, c: number) => {
    setState(s => {
      if (s.status !== 'playing') return s
      const cell = s.board[r]?.[c]
      if (!cell || cell.revealed || cell.flagged) return s

      let board = s.board

      if (!s.minesPlaced) {
        board = placeMines(board, rows, cols, mines, r, c)
        boardRef.current = board
      }

      const target = board[r][c]

      if (target.mine) {
        const next = board.map(row => row.map(cl => ({ ...cl })))
        next[r][c] = { ...next[r][c], revealed: true }
        return {
          ...s,
          board: next,
          minesPlaced: true,
          status: 'lost',
          feed: [...s.feed.slice(-5), mkFeed('YOU hit a mine! Mission failed.', 'player')],
        }
      }

      const revealed = floodReveal(board, rows, cols, r, c)
      const revealedCount = countRevealed(revealed)
      const newFeed = [...s.feed.slice(-5), mkFeed(`YOU revealed ${revealedCount - s.revealed} cells`, 'player')]

      if (revealedCount >= totalSafe) {
        return {
          ...s,
          board: revealed,
          minesPlaced: true,
          revealed: revealedCount,
          flagged: countFlagged(revealed),
          status: 'won',
          feed: [...newFeed.slice(-5), mkFeed('Mission complete! Field cleared!', 'system')],
        }
      }

      return {
        ...s,
        board: revealed,
        minesPlaced: true,
        revealed: revealedCount,
        flagged: countFlagged(revealed),
        feed: newFeed,
      }
    })
  }, [rows, cols, mines, totalSafe])

  const playerFlag = useCallback((r: number, c: number) => {
    setState(s => {
      if (s.status !== 'playing') return s
      const cell = s.board[r]?.[c]
      if (!cell || cell.revealed) return s
      const next = s.board.map(row => row.map(cl => ({ ...cl })))
      next[r][c] = { ...next[r][c], flagged: !cell.flagged }
      return { ...s, board: next, flagged: countFlagged(next) }
    })
  }, [])

  // AI reveal — acts on the shared board
  const aiReveal = useCallback((r: number, c: number, text: string) => {
    setState(s => {
      if (s.status !== 'playing' || !s.minesPlaced) return s
      const cell = s.board[r]?.[c]
      if (!cell || cell.revealed || cell.flagged) return s

      // Sync mine data from boardRef into the board for this cell
      const syncedBoard: Board = s.board.map((row, ri) =>
        row.map((cl, ci) => {
          if (!cl.revealed) {
            return {
              ...cl,
              mine: boardRef.current[ri][ci].mine,
              val: boardRef.current[ri][ci].val,
            }
          }
          return cl
        })
      )

      const target = syncedBoard[r][c]
      // AI only reveals logically certain cells — mine hit should never occur
      if (target.mine) return s

      const revealed = floodReveal(syncedBoard, rows, cols, r, c)
      const revealedCount = countRevealed(revealed)
      const newFeed = [...s.feed.slice(-5), mkFeed(text, 'ai')]

      if (revealedCount >= totalSafe) {
        return {
          ...s,
          board: revealed,
          revealed: revealedCount,
          flagged: countFlagged(revealed),
          status: 'won',
          feed: [...newFeed.slice(-5), mkFeed('Mission complete! Field cleared!', 'system')],
        }
      }

      return { ...s, board: revealed, revealed: revealedCount, flagged: countFlagged(revealed), feed: newFeed }
    })
  }, [rows, cols, totalSafe])

  const aiFlag = useCallback((r: number, c: number) => {
    setState(s => {
      if (s.status !== 'playing') return s
      const cell = s.board[r]?.[c]
      if (!cell || cell.revealed || cell.flagged) return s
      const next = s.board.map(row => row.map(cl => ({ ...cl })))
      next[r][c] = { ...next[r][c], flagged: true }
      return {
        ...s,
        board: next,
        flagged: countFlagged(next),
        feed: [...s.feed.slice(-5), mkFeed('AI flagged a mine', 'ai')],
      }
    })
  }, [])

  const addFeed = useCallback((text: string, kind: FeedEvent['kind']) => {
    setState(s => ({
      ...s,
      feed: [...s.feed.slice(-5), mkFeed(text, kind)],
    }))
  }, [])

  return { state, boardRef, newGame, playerReveal, playerFlag, aiReveal, aiFlag, addFeed }
}
