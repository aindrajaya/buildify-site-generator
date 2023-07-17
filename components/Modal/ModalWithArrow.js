import React, {useEffect, useRef} from 'react'
import Image from "next/image";

const ModalWithArrow = ({ isOpen, onClose, data }) => {
  const modalRef = useRef();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };

    if(isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div ref={modalRef} className="bg-gray-900 bg-opacity-30 fixed inset-0 flex items-center justify-center z-50">
      <div onClick={onClose} className="w-full md:w-1/2 h-1/2 md:h-3/4 justify-start items-center gap-2 md:gap-8 inline-flex">
        <div className="w-12 h-12 p-2 bg-black bg-opacity-40 rounded-lg justify-center items-center gap-2 flex">
            <div className="w-6 h-6 relative">
                <div className="w-6 h-6 left-0 top-0 absolute">
                </div>
            </div>
        </div>
        <div className="w-full h-full p-4 md:p-10 bg-white rounded-xl flex-col justify-start items-start gap-6 flex">
            <div className="self-stretch pb-4 border-b border-gray-100 justify-start items-center gap-6 flex w-full">
                <div className="text-gray-800 text-lg font-medium leading-7">Unit Name: {data.name}</div>
                <div className="w-6 h-6 relative">
                    <div className="w-6 h-6 left-0 top-0 absolute">
                    </div>
                </div>
            </div>
            <div className="self-stretch flex-col justify-start items-start gap-6 flex w-full h-full">
                <div className="self-stretch justify-start items-start gap-4 flex w-full h-full">
                    <div 
                      style={{ 
                        backgroundImage: `url(${data.image.url || 'https://via.placeholder.com/100x100'})`, 
                        backgroundSize: 'contain',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat' 
                      }}
                      className="grow shrink basis-0 self-stretch bg-black bg-opacity-5 rounded-lg border border-gray-100 w-full"
                    />
                    {/* <Image 
                      src={data.image.url || "https://via.placeholder.com/100x100"}
                      // width={100}
                      // height={100} 
                      alt="floorplans"
                      style={{ 
                        objectFit: "contain",
                        width: "100%",
                        height: "100%",
                        position: "absolute",
                      }}
                    /> */}
                    {/* </div> */}
                </div>
            </div>
        </div>
        <div className="w-12 h-12 p-2 bg-black bg-opacity-40 rounded-lg justify-center items-center gap-2 flex m-auto">
            <div className="w-6 h-6 relative">
                <div className="w-6 h-6 left-0 top-0 absolute">
                </div>
            </div>
        </div>
      </div>
    </div>
    
  )
}

export default ModalWithArrow