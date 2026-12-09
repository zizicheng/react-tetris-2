export default function Button({
  size = 'medium',
  color = 'lightblue',
  children,
  ...rest
}: {
  size?: 'small' | 'medium' | 'large'
  color?: 'lightblue' | 'green' | 'red'
  children: React.ReactNode
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  let sizeFactor = 1
  if (size === 'small')
    sizeFactor = 0.5
  if (size === 'large')
    sizeFactor = 1.6
  const colorClass
    = color === 'red'
      ? 'bg-red-600'
      : color === 'green'
        ? 'bg-green-600'
        : 'bg-blue-600'

  return (
    <button
      style={{
        width: `${100 * sizeFactor}px`,
        height: `${100 * sizeFactor}px`,
        boxShadow: `inset 0 ${-5 * sizeFactor}px ${
          10 * sizeFactor
        }px rgba(0, 0, 0, 0.8), inset 0 ${5 * sizeFactor}px ${
          10 * sizeFactor
        }px rgba(255, 255, 255, 0.7)`,
      }}
      className={`
    relative flex flex-col items-center justify-center
    rounded-full border-[0.5px] border-b-black ${colorClass}
    active:shadow-[inset_0_4px_0_rgba(0,0,0,0.35),0_2px_0_rgba(0,0,0,0.3)]
    active:translate-y-[4px]
    transition-all duration-150 ease-in-out
    select-none
    [touch-callout:none] tap-highlight-transparent
  `}
      {...rest}
    >
      {/* Decorative highlight — pointer events disabled for bubbling */}
      <div
        className="
      absolute inset-0 rounded-full
      bg-gradient-to-b from-white/40 via-transparent to-black/20
      pointer-events-none
    "
      />

      {/* Inner face content (empty for pure button surface) */}
      <div className="relative z-10 flex items-center justify-center h-full w-full text-lg font-semibold pointer-events-none">
        {/* leave empty for button face */}
      </div>

      {/* Label below button (children text) */}
      <span className="absolute top-full left-1/2 -translate-x-1/2 mt-2 text-sm font-medium whitespace-nowrap select-none">
        {children}
      </span>
    </button>
  )
}
