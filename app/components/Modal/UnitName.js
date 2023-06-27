import React from 'react'

const UnitName = ({ isOpen, onClose }) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="bg-gray-900 bg-opacity-75 fixed inset-0 flex items-center justify-center z-50">
      <div className="w-[50vw] h-[35vh] justify-start items-center gap-8 inline-flex">
        <div className="fixed inset-0" onClick={onClose}></div>
        <div className="w-12 h-12 p-2 bg-black bg-opacity-40 rounded-lg justify-center items-center gap-2 flex">
            <div className="w-6 h-6 relative">
                <div className="w-6 h-6 left-0 top-0 absolute">
                </div>
            </div>
        </div>
        <div className="w-[950px] h-[700px] p-10 bg-white rounded-xl flex-col justify-start items-start gap-6 inline-flex">
            <div className="self-stretch pb-4 border border-gray-100 justify-start items-center gap-6 inline-flex">
                <div className="grow shrink basis-0 text-gray-800 text-[18px] font-medium leading-7">Unit Name</div>
                <div className="w-6 h-6 relative">
                    <div className="w-6 h-6 left-0 top-0 absolute">
                    </div>
                </div>
            </div>
            <div className="self-stretch grow shrink basis-0 flex-col justify-start items-start gap-6 flex">
                <div className="self-stretch grow shrink basis-0 justify-start items-start gap-4 inline-flex">
                    <div className="grow shrink basis-0 self-stretch bg-black bg-opacity-5 rounded-lg border border border border border-gray-100" />
                </div>
            </div>
        </div>
        <div className="w-12 h-12 p-2 bg-black bg-opacity-40 rounded-lg justify-center items-center gap-2 flex">
            <div className="w-6 h-6 relative">
                <div className="w-6 h-6 left-0 top-0 absolute">
                </div>
            </div>
        </div>
    </div>
    </div>
    
  )
}

export default UnitName