import React from 'react'

const InfoWindowTail = () => {
  return (
    <div className="z-[999] w-80 h-[300px] p-3 bg-white rounded-xl shadow flex-col justify-start items-start gap-4 inline-flex">
      <div className="h-[284px] flex-col justify-start items-center gap-3 flex">
        <div className="self-stretch h-[200px] rounded-xl flex-col justify-start items-start flex">
          <img className="self-stretch grow shrink basis-0 rounded-xl" src="https://via.placeholder.com/296x200" />
          <div className="px-2 py-1 bg-black bg-opacity-40 rounded justify-center items-center gap-2 inline-flex">
              <div className="text-white text-[12px] font-light leading-none">Tag Here</div>
          </div>
        </div>
        <div className="self-stretch h-[72px] flex-col justify-start items-start gap-1 flex">
          <div className="self-stretch text-gray-800 text-[16px] font-light leading-normal">Hose Name Will Add Here</div>
          <div className="self-stretch text-zinc-500 text-[14px] font-normal leading-tight">1245 E Ave Oakland</div>
          <div className="self-stretch">
            <span className="text-zinc-500 text-sm font-normal leading-tight">Start From:</span>
            <span className="text-gray-800 text-sm font-light leading-tight">$1,500,000</span>
          </div>
        </div>
      </div>
    </div>    
  )
}

export default InfoWindowTail