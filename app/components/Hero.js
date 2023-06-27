import Image from "next/image";
import React from "react";
import Image1 from "../../public/assets/images/image1.png";
function Hero() {
  return (
    <div className="flex flex-col justify-start items-center w-full">
      <div className="w-full px-4 lg:px-8 pt-4 lg:pt-8 flex-col justify-start items-center gap-2.5">
        <div className="w-full relative">
          <Image src={Image1} className="w-full" alt="Image1" />
          <div className="w-full md:w-auto absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 flex-col justify-start items-center gap-10">
            <div className="flex-col justify-start items-center gap-4">
              <div className="text-center text-white text-4xl md:text-5xl font-medium leading-tight mb-4 lg:mb-12">
                Building new home dreams
              </div>
              <div className="text-white text-lg md:text-xl font-medium leading-tight text-center mb-2 lg:mb-4">
                Find your new construction home
              </div>
            </div>
            <div className="w-11/12 md:w-[579px] h-[60px] pl-4 md:pl-5 pr-2 py-4 md:py-5 bg-white rounded-lg flex justify-start items-center gap-3 mx-auto">
              <div className="w-4 h-4 relative">
                <div className="w-4 h-4 left-0 top-0 absolute" />
              </div>
              <div className="flex-grow shrink-0 text-zinc-500 text-sm md:text-base font-normal leading-normal text-center">
                Enter city, location, condo...
              </div>
              <div className="px-4 md:px-6 py-2 bg-blue-600 rounded-lg flex justify-start items-center gap-2">
                <div className="text-white text-sm md:text-base font-medium leading-normal text-center">
                  Search
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>


    // <div className="flex flex-col justify-start items-start w-full">
    //   <div className="w-full px-4 md:px-8 pt-6 flex-col justify-start items-start gap-2.5">
    //     <div className="w-full relative">
    //       <Image src={Image1} className="w-full" alt="Image1" />
    //       <div className="w-full md:w-[668px] absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 flex-col justify-start items-center gap-10">
    //         <div className="flex-col justify-start items-center gap-4 flex">
    //           <div className="text-center text-white text-[48px] font-medium leading-11">
    //             Building new home dreams
    //           </div>
    //           <div className="text-white text-[20px] font-medium leading-10">
    //             Find your new construction home
    //           </div>
    //         </div>
    //         <div className="w-[579px] h-[60px] pl-5 pr-2.5 py-5 bg-white rounded-lg justify-start items-center gap-3 inline-flex">
    //           <div className="w-5 h-5 relative">
    //             <div className="w-5 h-5 left-0 top-0 absolute"></div>
    //           </div>
    //           <div className="grow shrink basis-0 text-zinc-500 text-[16px] font-normal leading-normal">
    //             Enter city, location, condo...
    //           </div>
    //           <div className="px-6 py-2 bg-blue-600 rounded-lg justify-start items-center gap-2 flex">
    //             <div className="text-white text-[16px] font-medium leading-normal">
    //               Search
    //             </div>
    //           </div>
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </div>
    // <div className="w-full px-4 md:px-8 pt-6 flex-col justify-start items-start gap-2.5">
    //   <div className="w-full relative">
    //     <Image src={Image1} className="w-full" alt="Image1" />
    //     <div className="w-full md:w-[668px] absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 flex-col justify-start items-center gap-10">
    //       <div className="flex-col justify-start items-center gap-4">
    //         <div className="text-center text-white text-[32px] md:text-[56px] font-medium leading-10">Building new home dreams</div>
    //         <div className="text-white text-[14px] md:text-[20px] font-medium leading-7">Find your new construction home</div>
    //       </div>
    //       <div className="w-full md:w-[579px] h-[60px] pl-4 md:pl-5 pr-2 py-4 md:py-5 bg-white rounded-lg flex justify-start items-center gap-3">
    //         <div className="w-4 h-4 relative">
    //           <div className="w-4 h-4 left-0 top-0 absolute" />
    //         </div>
    //         <div className="flex-grow shrink-0 text-zinc-500 text-[12px] md:text-[16px] font-normal leading-normal">Enter city, location, condo...</div>
    //         <div className="px-4 md:px-6 py-2 bg-blue-600 rounded-lg flex justify-start items-center gap-2">
    //           <div className="text-white text-[12px] md:text-[16px] font-medium leading-normal">Search</div>
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </div>

  );
}

export default Hero;
