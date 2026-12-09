import type { Matrix } from '../../types'
import Cell from '../Cell'

interface BoardProps {
  matrix: Matrix
}

export default function Board({ matrix }: BoardProps) {
  return (
    <div
      className="border-2 border-solid border-black p-[3px_1px_1px_3px] w-max relative"
    >
      {matrix.map((row, rowIndex) => (
        // eslint-disable-next-line react/no-array-index-key
        <div key={`row-${rowIndex}`} className="overflow-hidden flex flex-nowrap">
          {row.map((cellValue, colIndex) => (
            // eslint-disable-next-line react/no-array-index-key
            <Cell key={`col-${colIndex}`} value={cellValue} />
          ))}
        </div>
      ))}
    </div>
  )
}
