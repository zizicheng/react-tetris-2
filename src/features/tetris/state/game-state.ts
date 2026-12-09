import { useState } from 'react'
import { getBlankMatrix } from '../engine/matrix'

export type Line = (0 | 1 | 2)[]
export type Board = Line[]
export interface GameState {
  matrix: Board
  status: 'paused' | 'idle'
}

export function useGameState(): GameState {
  const [status] = useState<'paused' | 'idle'>('idle')
  const [matrix] = useState<Board>(() => getBlankMatrix())
  return { matrix, status }
}
