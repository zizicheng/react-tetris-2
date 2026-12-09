import Cell from '../Cell'

export default function GameElementsDecorate({
  left = false,
}: {
  left?: boolean
}) {
  return (
    <div
      className={`absolute ${
        left ? '-left-[70px] -scale-x-100' : '-right-[70px]'
      } top-[20px] w-[44px]`}
    >
      {/* s element */}
      <Cell value={1} />
      <div className="clear-both"></div>
      <Cell value={1} />
      <Cell value={1} />
      <div className="clear-both"></div>
      <Cell value={3} />
      <Cell value={1} />
      <div className="p-2 clear-both"></div>
      {/* T element */}
      <Cell value={3} />
      <Cell value={1} />
      <div className="clear-both"></div>
      <Cell value={1} />
      <Cell value={1} />
      <div className="clear-both"></div>
      <Cell value={3} />
      <Cell value={1} />
      <div className="p-2 clear-both"></div>
      {/* O element */}
      <Cell value={1} />
      <Cell value={1} />
      <Cell value={1} />
      <Cell value={1} />
      <div className="p-2 clear-both"></div>

      {/* to right T element */}

      <Cell value={1} />
      <Cell value={3} />
      <div className="clear-both"></div>
      <Cell value={1} />
      <Cell value={1} />
      <div className="clear-both"></div>
      <Cell value={1} />
      <Cell value={3} />
      <div className="p-2 clear-both"></div>

      {/* L element */}
      <Cell value={1} />
      <Cell value={1} />
      <div className="clear-both"></div>
      <Cell value={1} />
      <div className="clear-both"></div>
      <Cell value={1} />
      <div className="p-2 clear-both"></div>
      {/* l element */}
      <Cell value={3} />
      <Cell value={1} />
      <div className="clear-both"></div>
      <Cell value={3} />
      <Cell value={1} />
      <div className="clear-both"></div>
      <Cell value={3} />
      <Cell value={1} />
      <div className="clear-both"></div>
      <Cell value={3} />
      <Cell value={1} />
      <div className="clear-both"></div>
    </div>
  )
}
