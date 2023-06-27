import Image from "next/image";
import React from "react";
import Arrow from "../../public/assets/images/arrow-down-blue.png";

function Locations() {
  return (
    <div className=" w-[100%] h-[100%] flex-col justify-center items-center flex">
      <div className=" w-[100%] h-[100%] px-[50px] py-[60px] bg-neutral-100 flex-col justify-start items-start gap-8 flex">
        <div className=" self-stretch text-gray-800 text-[28px] font-medium leading-9">
          Top New Home Locations in Canada
        </div>
        <div className=" self-stretch justify-start items-start gap-10 flex flex-col md:flex-row">
          <div className=" grow shrink basis-0 flex-col justify-start items-start gap-4 inline-flex">
            <div className=" w-[255.50px] h-7 pb-1 justify-center items-center inline-flex">
              <div className=" w-[255.50px] text-zinc-700 text-[16px] font-normal leading-normal">
                Saskatchewan (SK)
              </div>
            </div>
            <div className=" w-[255.50px] h-7 pb-1 justify-center items-center inline-flex">
              <div className=" w-[255.50px] text-zinc-700 text-[16px] font-normal leading-normal">
                Newfoundland{" "}
              </div>
            </div>
            <div className=" w-[255.50px] h-7 pb-1 justify-center items-center inline-flex">
              <div className=" w-[255.50px] text-zinc-700 text-[16px] font-normal leading-normal">
                Northwest Territories (NT)
              </div>
            </div>
          </div>
          <div className=" grow shrink basis-0 flex-col justify-start items-start gap-4 inline-flex">
            <div className=" w-[255.50px] h-7 pb-1 justify-center items-center inline-flex">
              <div className=" w-[255.50px] text-zinc-700 text-[16px] font-normal leading-normal">
                New Brunswick (NB)
              </div>
            </div>
            <div className=" w-[255.50px] h-7 pb-1 justify-center items-center inline-flex">
              <div className=" w-[255.50px] text-zinc-700 text-[16px] font-normal leading-normal">
                Yukon (YT)
              </div>
            </div>
            <div className=" w-[255.50px] h-7 pb-1 justify-center items-center inline-flex">
              <div className=" w-[255.50px] text-zinc-700 text-[16px] font-normal leading-normal">
                Manitoba (MB)
              </div>
            </div>
          </div>
          <div className=" grow shrink basis-0 flex-col justify-start items-start gap-4 inline-flex">
            <div className=" w-[255.50px] h-7 pb-1 justify-center items-center inline-flex">
              <div className=" w-[255.50px] text-zinc-700 text-[16px] font-normal leading-normal">
                British Columbia (BC)
              </div>
            </div>
            <div className=" w-[255.50px] h-7 pb-1 justify-center items-center inline-flex">
              <div className=" w-[255.50px] text-zinc-700 text-[16px] font-normal leading-normal">
                Quebec (QC)
              </div>
            </div>
            <div className=" w-[255.50px] h-7 pb-1 justify-center items-center inline-flex">
              <div className=" w-[255.50px] text-zinc-700 text-[16px] font-normal leading-normal">
                Ontario (ON)
              </div>
            </div>
          </div>
          <div className=" grow shrink basis-0 flex-col justify-start items-start gap-4 inline-flex">
            <div className=" w-[255.50px] h-7 pb-1 justify-center items-center inline-flex">
              <div className=" w-[255.50px] text-zinc-700 text-[16px] font-normal leading-normal">
                Prince Edward Island (PE)
              </div>
            </div>
            <div className=" w-[255.50px] h-7 pb-1 justify-center items-center inline-flex">
              <div className=" w-[255.50px] text-zinc-700 text-[16px] font-normal leading-normal">
                Nova Scotia (NS)
              </div>
            </div>
            <div className=" w-[255.50px] h-7 pb-1 justify-center items-center inline-flex">
              <div className=" w-[255.50px] text-zinc-700 text-[16px] font-normal leading-normal">
                Nunavut (NU)
              </div>
            </div>
          </div>
        </div>
        <div className=" rounded-lg justify-start items-center gap-2 inline-flex">
          <div className=" text-blue-600 text-[16px] font-medium leading-normal">
            See More
          </div>
          <div className=" w-6 h-6 relative">
            <Image
              className="w-6 h-6 left-0 top-0 absolute"
              src={Arrow}
              alt="Card 1"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Locations;
