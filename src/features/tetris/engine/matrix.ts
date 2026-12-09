import { BLANK_LINE } from './constants/board'

export function getBlankMatrix() {
  const matrix = []
  for (let i = 0; i < 20; i++) {
    matrix.push(Array.from(BLANK_LINE))
  }
  return matrix
}
