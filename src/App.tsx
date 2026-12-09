import Board from './components/Board'
import ControlPanel from './components/ControllPanel'
import Decorate from './components/Decorate'
import { HandheldShell } from './components/HandheldShell/HandheldShell'
import { getBlankMatrix } from './features/tetris/engine/matrix'

function App() {
  const liveMatrix = getBlankMatrix()

  return (
    <HandheldShell>
      <div
        className="w-5/7 p-[45px_0_35px_0] border-black border-solid border-[0_10px_10px] relative mx-auto"
      >
        <Decorate />
        <div className="w-7/8  border-solid border-5 border-blue-500 mx-auto relative">
          <div className="w-full mx-auto bg-[#9ead86] p-2 border-2 border-solid border-black flex">
            <Board matrix={liveMatrix} />
          </div>
        </div>
      </div>
      <div className="mt-8">
        <ControlPanel />
      </div>
    </HandheldShell>
  )
}

export default App
