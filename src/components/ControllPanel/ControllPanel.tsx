import { useGameState } from '../../features/tetris/state/game-state'
import Button from './Button'

export default function ControllPanel() {
  const gameState = useGameState()
  return (
    <div className="flex px-5 py-5 select-none">
      <div className="w-1/2">
        <div className="flex gap-4 justify-center">
          <Button

            color="green"
            size="small"
          >
            {gameState.status === 'paused'
              ? '继续(P)'
              : '暂停(P)'}
          </Button>
          <Button color="green" size="small">
            声音(S)
          </Button>
          <Button color="red" size="small">
            重置(R)
          </Button>
        </div>
        <div className="flex justify-center mt-10">
          <Button
            color="lightblue"
            size="large"
          >
            {gameState.status === 'idle'
              ? '开始(Space)'
              : '快速下落(Space)'}
          </Button>
        </div>
      </div>
      <div className="w-1/2 grid grid-row-3 grid-cols-3">
        <div className="col-start-2 select-none [touch-callout:none] tap-highlight-transparent">
          <Button>旋转</Button>
        </div>
        <div className="row-start-2 select-none [touch-callout:none] tap-highlight-transparent">
          <Button>左移</Button>
        </div>
        <div className="row-start-2 col-start-3 select-none [touch-callout:none] tap-highlight-transparent">
          <Button>右移</Button>
        </div>
        <div className="row-start-3 col-start-2 select-none [touch-callout:none] tap-highlight-transparent">
          <Button>下落</Button>
        </div>
      </div>
    </div>
  )
}
