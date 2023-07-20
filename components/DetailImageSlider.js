import { useState } from 'react';
import ArrowRightWhite from "../public/assets/icons/arrow-right-white.svg";
import ArrowLeftWhite from "../public/assets/icons/arrow-left-white.svg";
import Image from 'next/image'

const DetailImageSlider = ({ dataImage, isMobile }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const allPhoto = dataImage.photos ? [...(dataImage.photos), dataImage?.coverPhoto] : [];

  const nextImage = () => {
    setCurrentImageIndex((currentImageIndex + 1) % allPhoto.length);
  };

  const prevImage = () => {
    setCurrentImageIndex(
      (currentImageIndex - 1 + allPhoto.length) % allPhoto.length
    );
  };

  return (
    <div className="relative self-stretch px-0 md:px-4 lg:px-8 bg-white rounded-lg flex items-center justify-center">
      <Image
        className="w-full h-[360px] object-cover rounded-lg"
        src={dataImage.photos ? allPhoto[currentImageIndex]?.url : "https://via.placeholder.com/668x360"}
        alt="Placeholder"
        width={668}
        height={360}
      />
      <div className="absolute top-[45%] left-[3%] lg:left-[8%] cursor-pointer" onClick={prevImage}>
        <div className="w-10 h-10 p-2 bg-black bg-opacity-40 rounded-lg justify-center items-center gap-2 flex">
          <div className="w-6 h-6 relative">
            <div className="w-6 h-6 left-0 top-0 absolute">
              <Image width={20} height={20} src={ArrowLeftWhite} alt="arrow left"/>
            </div>  
          </div>
        </div>
      </div>
      <div className="absolute top-[45%] right-[3%] lg:right-[8%] cursor-pointer" onClick={nextImage}>
        <div className="w-10 h-10 p-2 bg-black bg-opacity-40 rounded-lg justify-center items-center gap-2 flex">
          <div className="w-6 h-6 relative">
            <div className="w-6 h-6 left-0 top-0 absolute">
              <Image width={20} height={20} src={ArrowRightWhite} alt="arrow right"/>
            </div> 
          </div>
        </div>
      </div>
      <div className="absolute top-[85%] right-[8%]">
        <div className="p-2 bg-black bg-opacity-40 rounded-lg justify-center items-center gap-2 flex">
          <div className="text-white text-sm font-medium leading-tight">{currentImageIndex + 1}/{dataImage.photos ? allPhoto.length : "0"}</div>
        </div>
      </div>
    </div>
  );
};

export default DetailImageSlider;
