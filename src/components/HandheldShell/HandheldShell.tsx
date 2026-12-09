import type { ReactNode } from 'react'
import { useEffect, useState } from 'react'
import styles from './HandheldShell.module.css'

const BASE_WIDTH = 640
const BASE_HEIGHT = 960
const TARGET_RATIO = BASE_HEIGHT / BASE_WIDTH // 1.5

function useShellViewport() {
  const [w, setW] = useState(document.documentElement.clientWidth)
  const [h, setH] = useState(document.documentElement.clientHeight)

  let filling = 0
  let scale = h / BASE_HEIGHT
  const ratio = h / w

  if (ratio >= TARGET_RATIO) {
    scale = w / BASE_WIDTH
    filling = Math.floor((h - BASE_HEIGHT * scale) / scale)
  }

  useEffect(() => {
    const handleResize = () => {
      setW(document.documentElement.clientWidth)
      setH(document.documentElement.clientHeight)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return { scale, filling }
}

interface HandheldShellProps {
  children: ReactNode
}

export function HandheldShell({ children }: HandheldShellProps) {
  const { scale, filling } = useShellViewport()

  return (
    <div
      className={styles.shell}
      style={
        {
          '--scale': scale,
          '--filling': filling,
          '--rounded': filling > 0
            ? 'none'
            : '20px',
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  )
}
