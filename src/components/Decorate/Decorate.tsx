import GameElementsDecorate from './GameElementsDecorate'

export default function Decorate() {
  return (
    <div>
      <div className="absolute h-[10px] w-full top-0 left-0 overflow-hidden">
        <div className="*:block *:h-[10px] *:overflow-hidden *:bg-black *:mr-[10px] *:float-left">
          <span className="w-[40px]"></span>
          <span className="w-[10px]"></span>
          <span className="w-[10px]"></span>
          <span className="w-[10px]"></span>
          <span className="w-[10px]"></span>
        </div>
        <div className="*:block *:w-[10px] *:h-[10px] *:overflow-hidden *:bg-black *:ml-[10px] *:float-right">
          <span className="!w-[40px]"></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
      <h1 className="absolute w-full text-center -top-5 left-0 m-0 p-0 text-[30px]">
        俄罗斯方块
      </h1>
      <GameElementsDecorate left={true} />
      <GameElementsDecorate />
    </div>
  )
}
