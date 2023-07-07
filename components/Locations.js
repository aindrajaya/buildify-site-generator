import Image from "next/image";
import React from "react";
import Arrow from "../public/assets/images/arrow-down-blue.png";

function Locations() {
  return (
    <div className=" w-[100%] h-[100%]">
      <div className="w-[100%] px-[25px] md:px-[50px] sm:px-8 py-6 sm:py-8 bg-neutral-100 flex-col lg:flex-col-2 justify-start items-center gap-8 flex">
        <div className=" w-[1440px] max-2xl:w-[100%] h-[100%] py-[60px] md:py-[120px]  flex-col justify-start items-start gap-[60px] inline-flex">
          <div className="self-stretch text-gray-800 text-lg sm:text-2xl font-medium leading-9">
            Top New Home Locations in Canada
          </div>
          <div className="flex flex-col md:flex-row justify-start items-start gap-10">
            <div className="flex flex-col justify-start items-start gap-4">
              <div className="w-full md:w-[255.50px] h-7 pb-1 justify-center items-center">
                <div className="w-full text-zinc-700 text-[16px] font-normal leading-normal md:text-left">
                  Saskatchewan (SK)
                </div>
              </div>
              <div className="w-full md:w-[255.50px] h-7 pb-1 justify-center items-center">
                <div className="w-full text-zinc-700 text-[16px] font-normal leading-normal md:text-left">
                  Newfoundland
                </div>
              </div>
              <div className="w-full md:w-[255.50px] h-7 pb-1 justify-center items-center">
                <div className="w-full text-zinc-700 text-[16px] font-normal leading-normal md:text-left">
                  Northwest Territories (NT)
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-start items-start gap-4">
              <div className="w-full md:w-[255.50px] h-7 pb-1 justify-center items-center">
                <div className="w-full text-zinc-700 text-[16px] font-normal leading-normal md:text-left">
                  New Brunswick (NB)
                </div>
              </div>
              <div className="w-full md:w-[255.50px] h-7 pb-1 justify-center items-center">
                <div className="w-full text-zinc-700 text-[16px] font-normal leading-normal md:text-left">
                  Yukon (YT)
                </div>
              </div>
              <div className="w-full md:w-[255.50px] h-7 pb-1 justify-center items-center">
                <div className="w-full text-zinc-700 text-[16px] font-normal leading-normal md:text-left">
                  Manitoba (MB)
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-start items-start gap-4">
              <div className="w-full md:w-[255.50px] h-7 pb-1 justify-center items-center">
                <div className="w-full text-zinc-700 text-[16px] font-normal leading-normal md:text-left">
                  British Columbia (BC)
                </div>
              </div>
              <div className="w-full md:w-[255.50px] h-7 pb-1 justify-center items-center">
                <div className="w-full text-zinc-700 text-[16px] font-normal leading-normal md:text-left">
                  Quebec (QC)
                </div>
              </div>
              <div className="w-full md:w-[255.50px] h-7 pb-1 justify-center items-center">
                <div className="w-full text-zinc-700 text-[16px] font-normal leading-normal md:text-left">
                  Ontario (ON)
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-start items-start gap-4">
              <div className="w-full md:w-[255.50px] h-7 pb-1 justify-center items-center">
                <div className="w-full text-zinc-700 text-[16px] font-normal leading-normal md:text-left">
                  Prince Edward Island (PE)
                </div>
              </div>
              <div className="w-full md:w-[255.50px] h-7 pb-1 justify-center items-center">
                <div className="w-full text-zinc-700 text-[16px] font-normal leading-normal md:text-left">
                  Nova Scotia (NS)
                </div>
              </div>
              <div className="w-full md:w-[255.50px] h-7 pb-1 justify-center items-center">
                <div className="w-full text-zinc-700 text-[16px] font-normal leading-normal md:text-left">
                  Nunavut (NU)
                </div>
              </div>
            </div>
          </div>

          {/* <div className=" self-stretch justify-start items-start gap-10 flex flex-col md:flex-row">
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
        </div> */}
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
    </div>
  );
}

export default Locations;
