import clsx from 'clsx'
import React from 'react'

const Cell = React.memo(({ value }: { value: 0 | 1 | 2 | 3 }) => {
  return (
    <div
      className={clsx(
        'block w-[18px] h-[18px] p-[2px] border-2 border-[#879372] m-0 mr-[2px] mb-[2px] float-left relative after:content-[\'\'] after:block after:w-[10px] after:h-[10px] after:overflow-hidden',
        {
          'bg-light-gray after:bg-[#879372]': value === 0, // 空
          'after:bg-[#000] border-black ': value === 1, // 已落地方块
          // "bg-green-500": value === 3, // 预留：当前方块也可单独颜色
          'animate-blink bg-amber-400': value === 2, // ✅ 被消除行 -> 黄色闪烁
          'border-transparent': value === 3, // 预留：当前方块也可单独颜色
        },
      )}
    >
    </div>
  )
})
export default Cell
