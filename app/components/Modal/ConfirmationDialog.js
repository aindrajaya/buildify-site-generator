import React from 'react'

const ConfirmationDialog = ({ isOpen, onClose }) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="bg-gray-900 bg-opacity-75 fixed inset-0 flex items-center justify-center z-50">
      <div className="w-[490px] h-[336px] px-20 py-[60px] bg-white rounded-xl flex-col justify-start items-center gap-8 inline-flex">
        <div className="fixed inset-0" onClick={onClose}></div>
        <div className="w-[72px] h-[72px] relative">
            <div className="w-[72px] h-[72px] left-0 top-0 absolute bg-blue-600 rounded-full" />
            <div className="w-[35.08px] h-[35.08px] left-[18.46px] top-[18.46px] absolute" />
        </div>
        <div className="self-stretch h-28 flex-col justify-start items-center gap-5 flex">
            <div className="self-stretch h-28 flex-col justify-start items-center gap-2 flex">
                <div className="self-stretch text-center text-gray-800 text-[20px] font-medium leading-7">Your massage has been successfully sent.</div>
                <div className="self-stretch text-center text-zinc-500 text-[16px] font-normal leading-normal">EWe will review your request. For more query please let us know at support@name.com</div>
            </div>
        </div>
    </div>
  </div> 
  )
}

export default ConfirmationDialog