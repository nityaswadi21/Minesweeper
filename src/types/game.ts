export type GridSize = '8x8' | '10x10' | '12x12'
export type AILevel = 'Rookie' | 'Detective' | 'Oracle'
export type GameStatus = 'idle' | 'playing' | 'paused' | 'won' | 'lost'

export type CopilotGridSize = 'Easy' | 'Medium' | 'Hard'
export type CopilotSpeed = 'Cautious' | 'Balanced' | 'Aggressive'

export interface CopilotGridConfig {
  rows: number
  cols: number
  mines: number
  label: string
}

export const COPILOT_GRID_CONFIGS: Record<CopilotGridSize, CopilotGridConfig> = {
  Easy:   { rows: 10, cols: 10, mines: 20, label: 'Easy 10×10 · 20 mines' },
  Medium: { rows: 12, cols: 12, mines: 30, label: 'Medium 12×12 · 30 mines' },
  Hard:   { rows: 16, cols: 16, mines: 50, label: 'Hard 16×16 · 50 mines' },
}

export const COPILOT_SPEEDS: Record<CopilotSpeed, number> = {
  Cautious:   1200,
  Balanced:   750,
  Aggressive: 400,
}

export interface GridConfig {
  rows: number
  cols: number
  mines: number
}

export const GRID_CONFIGS: Record<GridSize, GridConfig> = {
  '8x8':   { rows: 8,  cols: 8,  mines: 10 },
  '10x10': { rows: 10, cols: 10, mines: 18 },
  '12x12': { rows: 12, cols: 12, mines: 28 },
}

export const AI_INTERVALS: Record<AILevel, number> = {
  Rookie:    1500,
  Detective: 900,
  Oracle:    550,
}

export interface Cell {
  revealed: boolean
  flagged: boolean
  mine: boolean
  val: number   // 0-8 = neighbor mine count; used when not a mine
}

export type Board = Cell[][]

export interface FeedEvent {
  id: number
  text: string
  kind: 'player' | 'ai' | 'system'
}

export interface LeaderboardEntry {
  rank: number
  result: 'WIN' | 'LOSS'
  grid: GridSize
  aiLevel: AILevel
  timeMs: number
  cleared: number
}
