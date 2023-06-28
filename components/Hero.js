import Image from "next/image";
import React from "react";
import Image1 from "../public/assets/images/image1.png";
import SearchForm from "../components/SearchForm";
function Hero() {
  return (
    <div className="w-[100%] h-[100%] px-0 md:px-[50px] pt-0 md:pt-6 flex-col justify-center items-center gap-2.5 inline-flex">
      <div className="w-[100%] h-[100%] relative flex justify-center items-center">
        <Image src={Image1} alt="Image1" className="h-[250px] md:h-[100%]" />
        <div className="absolute flex-col justify-start items-center gap-2 md:gap-10 flex">
          <div className="flex-col justify-start items-center gap-0 md:gap-4 flex">
            <div className="text-center text-white text-[25px] md:text-[56px] font-medium leading-10">
              Building new home dreams
            </div>
            <div className="text-white text-10px md:text-[20px] font-medium leading-7">
              Find your new construction home
            </div>
          </div>
          <SearchForm />
        </div>
      </div>
    </div>
  );
}

export default Hero;
