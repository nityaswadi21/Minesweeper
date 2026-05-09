import { useState, useCallback, useRef } from 'react'
import { Board, Cell, FeedEvent, GameStatus, GridConfig, LeaderboardEntry, GridSize, AILevel } from '../types/game'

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

let feedId = 0
function mkFeed(text: string, kind: FeedEvent['kind']): FeedEvent {
  return { id: feedId++, text, kind }
}

export interface GameState {
  playerBoard: Board
  aiBoard: Board
  status: GameStatus
  minesPlaced: boolean
  pRevealed: number
  aiRevealed: number
  totalSafe: number
  feed: FeedEvent[]
  leaderboard: LeaderboardEntry[]
}

export function useGame(config: GridConfig, gridSize: GridSize, aiLevel: AILevel) {
  const { rows, cols, mines } = config
  const totalSafe = rows * cols - mines

  const [state, setState] = useState<GameState>({
    playerBoard: makeEmptyBoard(rows, cols),
    aiBoard: makeEmptyBoard(rows, cols),
    status: 'idle',
    minesPlaced: false,
    pRevealed: 0,
    aiRevealed: 0,
    totalSafe,
    feed: [mkFeed('— Race awaits. Click New Race to begin!', 'system')],
    leaderboard: [],
  })

  const boardRef = useRef<Board>(makeEmptyBoard(rows, cols))

  const addFeed = useCallback((text: string, kind: FeedEvent['kind']) => {
    setState(s => ({
      ...s,
      feed: [...s.feed.slice(-5), mkFeed(text, kind)],
    }))
  }, [])

  const newRace = useCallback(() => {
    const empty = makeEmptyBoard(rows, cols)
    boardRef.current = empty
    setState({
      playerBoard: empty,
      aiBoard: makeEmptyBoard(rows, cols),
      status: 'playing',
      minesPlaced: false,
      pRevealed: 0,
      aiRevealed: 0,
      totalSafe,
      feed: [mkFeed('— Race is live!', 'system')],
      leaderboard: state.leaderboard,
    })
  }, [rows, cols, mines, totalSafe, state.leaderboard])

  const togglePause = useCallback(() => {
    setState(s => {
      if (s.status === 'playing') return { ...s, status: 'paused' }
      if (s.status === 'paused') return { ...s, status: 'playing' }
      return s
    })
  }, [])

  const playerReveal = useCallback((r: number, c: number, elapsedMs: number) => {
    setState(s => {
      if (s.status !== 'playing') return s
      let board = s.playerBoard
      const cell = board[r][c]
      if (cell.revealed || cell.flagged) return s

      if (!s.minesPlaced) {
        board = placeMines(board, rows, cols, mines, r, c)
        boardRef.current = board
      }

      const target = board[r][c]
      if (target.mine) {
        const next = board.map(row => row.map(cl => ({ ...cl })))
        next[r][c] = { ...next[r][c], revealed: true }
        const entry: LeaderboardEntry = {
          rank: s.leaderboard.length + 1,
          result: 'LOSS',
          grid: gridSize,
          aiLevel,
          timeMs: elapsedMs,
          cleared: s.pRevealed,
        }
        return {
          ...s,
          playerBoard: next,
          minesPlaced: true,
          status: 'lost',
          feed: [...s.feed.slice(-5), mkFeed('YOU hit a mine! GAME OVER', 'player')],
          leaderboard: [entry, ...s.leaderboard].slice(0, 10),
        }
      }

      const revealed = floodReveal(board, rows, cols, r, c)
      const pRevealed = countRevealed(revealed)
      const newFeed = [...s.feed.slice(-5), mkFeed(`YOU +${pRevealed - s.pRevealed} cells cleared`, 'player')]

      if (pRevealed >= totalSafe) {
        const entry: LeaderboardEntry = {
          rank: s.leaderboard.length + 1,
          result: 'WIN',
          grid: gridSize,
          aiLevel,
          timeMs: elapsedMs,
          cleared: pRevealed,
        }
        return {
          ...s,
          playerBoard: revealed,
          minesPlaced: true,
          pRevealed,
          status: 'won',
          feed: [...newFeed.slice(-5), mkFeed('YOU cleared the board! VICTORY!', 'system')],
          leaderboard: [entry, ...s.leaderboard].slice(0, 10),
        }
      }

      return { ...s, playerBoard: revealed, minesPlaced: true, pRevealed, feed: newFeed }
    })
  }, [rows, cols, mines, totalSafe, gridSize, aiLevel])

  const playerFlag = useCallback((r: number, c: number) => {
    setState(s => {
      if (s.status !== 'playing') return s
      const board = s.playerBoard
      const cell = board[r][c]
      if (cell.revealed) return s
      const next = board.map(row => row.map(cl => ({ ...cl })))
      next[r][c] = { ...next[r][c], flagged: !cell.flagged }
      return { ...s, playerBoard: next }
    })
  }, [])

  // AI reveal — called from useAI
  const aiReveal = useCallback((r: number, c: number, eventText: string, elapsedMs: number) => {
    setState(s => {
      if (s.status !== 'playing') return s
      // AI shares the same mine layout as player (boardRef)
      let board = s.aiBoard
      const sharedBoard = s.minesPlaced ? boardRef.current : null

      // If mines not placed yet, AI can't reveal meaningfully — skip
      if (!sharedBoard) return s

      const cell = board[r][c]
      if (cell.revealed || cell.flagged) return s

      // Copy mine/val info from shared board into AI board cell
      const syncedBoard: Board = board.map((row, ri) =>
        row.map((cl, ci) => {
          if (!cl.revealed) {
            return {
              ...cl,
              mine: sharedBoard[ri][ci].mine,
              val: sharedBoard[ri][ci].val,
            }
          }
          return cl
        })
      )

      const target = syncedBoard[r][c]

      if (target.mine) {
        // Rookie hits mine → player wins
        const entry: LeaderboardEntry = {
          rank: s.leaderboard.length + 1,
          result: 'WIN',
          grid: gridSize,
          aiLevel,
          timeMs: elapsedMs,
          cleared: s.pRevealed,
        }
        return {
          ...s,
          aiBoard: syncedBoard,
          status: 'won',
          feed: [...s.feed.slice(-5), mkFeed('AI hit a mine! YOU WIN!', 'system')],
          leaderboard: [entry, ...s.leaderboard].slice(0, 10),
        }
      }

      const revealed = floodReveal(syncedBoard, rows, cols, r, c)
      const aiRevealed = countRevealed(revealed)
      const newFeed = [...s.feed.slice(-5), mkFeed(eventText, 'ai')]

      if (aiRevealed >= totalSafe) {
        const entry: LeaderboardEntry = {
          rank: s.leaderboard.length + 1,
          result: 'LOSS',
          grid: gridSize,
          aiLevel,
          timeMs: elapsedMs,
          cleared: s.pRevealed,
        }
        return {
          ...s,
          aiBoard: revealed,
          aiRevealed,
          status: 'lost',
          feed: [...newFeed.slice(-5), mkFeed('AI cleared the board. DEFEATED.', 'system')],
          leaderboard: [entry, ...s.leaderboard].slice(0, 10),
        }
      }

      return { ...s, aiBoard: revealed, aiRevealed, feed: newFeed }
    })
  }, [rows, cols, totalSafe, gridSize, aiLevel])

  const aiFlag = useCallback((r: number, c: number) => {
    setState(s => {
      const board = s.aiBoard
      if (board[r][c].revealed || board[r][c].flagged) return s
      const next = board.map(row => row.map(cl => ({ ...cl })))
      next[r][c] = { ...next[r][c], flagged: true }
      return {
        ...s,
        aiBoard: next,
        feed: [...s.feed.slice(-5), mkFeed('AI Deduced mine location', 'ai')],
      }
    })
  }, [])

  return { state, boardRef, newRace, togglePause, playerReveal, playerFlag, aiReveal, aiFlag, addFeed }
}
