import Image from "next/image";
import React from "react";
import Image1 from "../../public/assets/images/image1.png";
function Hero() {
  return (
    <div className="w-[100%] h-[100%] px-0 md:px-[50px] pt-0 md:pt-6 flex-col justify-center items-center gap-2.5 inline-flex">
      <div className="w-[100%] h-[100%] relative flex justify-center items-center">
        <Image src={Image1} alt="Image1" />
        <div className="absolute flex-col justify-start items-center gap-2 md:gap-10 flex">
          <div className="flex-col justify-start items-center gap-0 md:gap-4 flex">
            <div className="text-center text-white text-[25px] md:text-[56px] font-medium leading-10">
              Building new home dreams
            </div>
            <div className="text-white text-10px md:text-[20px] font-medium leading-7">
              Find your new construction home
            </div>
          </div>
          <div className="w-[270px] md:w-[579px] h-[60px] pl-5 pr-2.5 py-5 bg-white rounded-lg justify-start items-center gap-3 inline-flex">
            <div className="w-1 md:w-5 h-5 relative">
              <div className="w-1 md:w-5 h-5 left-0 top-0 absolute"></div>
            </div>
            <div className="grow shrink basis-0 text-zinc-500 text-[10px] md:text-[16px] font-normal leading-normal">
              Enter city, location, condo...
            </div>
            <div className="px-6 py-2 bg-blue-600 rounded-lg justify-start items-center gap-2 flex">
              <div className="text-white text-[16px] font-medium leading-normal">
                Search
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
