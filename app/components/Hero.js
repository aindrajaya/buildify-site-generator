import Image from "next/image";
import React from "react";
import Image1 from "../../public/assets/images/image1.png";
function Hero() {
  return (
    <div>
      <div className="Header w-[1440px] h-[544px] px-8 pt-6 flex-col justify-start items-start gap-2.5 inline-flex">
        <div className="Header w-[1376px] h-[520px] relative">
          <Image src={Image1} alt="Image1" />
          <div className="Content h-[211px] left-[354px] top-[154px] absolute flex-col justify-start items-center gap-10 inline-flex">
            <div className="Title flex-col justify-start items-center gap-4 flex">
              <div className="BuildingNewHomeDreams text-center text-white text-[56px] font-medium leading-10">
                Building new home dreams
              </div>
              <div className="FindYourNewConstructionHome text-white text-[20px] font-medium leading-7">
                Find your new construction home
              </div>
            </div>
            <div className="Search w-[579px] h-[60px] pl-5 pr-2.5 py-5 bg-white rounded-lg justify-start items-center gap-3 inline-flex">
              <div className="SearchNormal w-5 h-5 relative">
                <div className="SearchNormal w-5 h-5 left-0 top-0 absolute"></div>
              </div>
              <div className="EnterCityLocationCondo grow shrink basis-0 text-zinc-500 text-[16px] font-normal leading-normal">
                Enter city, location, condo...
              </div>
              <div className="Button px-6 py-2 bg-blue-600 rounded-lg justify-start items-center gap-2 flex">
                <div className="Button text-white text-[16px] font-medium leading-normal">
                  Search
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
