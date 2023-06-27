import Image from "next/image";
import React from "react";
import Featured1 from "../../public/assets/images/featured1.png";
import Featured2 from "../../public/assets/images/featured2.png";
import Featured3 from "../../public/assets/images/featured3.png";
import Featured4 from "../../public/assets/images/featured4.png";

function OurFeatured() {
  return (
    <div className=" w-[100%] h-[100%] px-[50px] py-[120px]  flex-col justify-start items-start gap-[60px] inline-flex">
      <div className=" self-stretch justify-start items-center gap-6 inline-flex">
        <div className=" grow shrink basis-0 text-slate-950 text-[32px] font-medium leading-10">
          Our Featured Properties
        </div>
        <div className=" px-4 py-2 rounded-lg border border border border border-zinc-200 justify-start items-center gap-2 flex">
          <div className=" text-gray-800 text-[16px] font-medium leading-normal">
            View All
          </div>
        </div>
      </div>
      <div className=" self-stretch gap-6 flex flex-col md:flex-row">
        <div className=" w-10 h-10 p-2 bg-white rounded-lg shadow justify-center items-center gap-2 flex">
          <div className=" w-5 h-5 relative">
            <div className=" w-5 h-5 left-0 top-0 absolute"></div>
          </div>
        </div>
        <div className=" grow shrink basis-0 flex-col justify-start items-center gap-3 inline-flex">
          <div className=" self-stretch h-[272px] flex-col justify-start items-start flex">
            <Image src={Featured1} alt="Card 1" />
            {/* <div className="Features px-2 py-1 bg-black bg-opacity-40 rounded justify-center items-center gap-2 inline-flex">
            <div className="TagHere text-white text-[12px] font-medium leading-none">
              Tag Here
            </div>
          </div> */}
          </div>
          <div className=" self-stretch h-[72px] flex-col justify-start items-start gap-1 flex">
            <div className=" self-stretch text-gray-800 text-[16px] font-medium leading-normal">
              Hose Name Will Add Here
            </div>
            <div className=" self-stretch text-zinc-500 text-[14px] font-normal leading-tight">
              1245 E Ave Oakland
            </div>
            <div className=" self-stretch">
              <div className=" w-[267.50px]">
                <span className="text-zinc-500 text-[14px] font-normal leading-tight">
                  Start From:
                </span>
                <span className="text-gray-800 text-[14px] font-normal leading-tight">
                  {" "}
                </span>
                <span className="text-gray-800 text-[14px] font-medium leading-tight">
                  $1,500,000
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className=" grow shrink basis-0 flex-col justify-start items-center gap-3 inline-flex">
          <div className=" self-stretch h-[272px] flex-col justify-start items-start flex">
            <Image src={Featured2} alt="Card 1" />
            {/* <div className="Features px-2 py-1 bg-black bg-opacity-40 rounded justify-center items-center gap-2 inline-flex">
            <div className="TagHere text-white text-[12px] font-medium leading-none">
              Tag Here
            </div>
          </div> */}
          </div>
          <div className=" self-stretch h-[72px] flex-col justify-start items-start gap-1 flex">
            <div className=" self-stretch text-gray-800 text-[16px] font-medium leading-normal">
              Hose Name Will Add Here
            </div>
            <div className=" self-stretch text-zinc-500 text-[14px] font-normal leading-tight">
              1245 E Ave Oakland
            </div>
            <div className=" self-stretch">
              <div className=" self-stretch">
                <div className=" w-[267.50px]">
                  <span className="text-zinc-500 text-[14px] font-normal leading-tight">
                    Start From:
                  </span>
                  <span className="text-gray-800 text-[14px] font-normal leading-tight">
                    {" "}
                  </span>
                  <span className="text-gray-800 text-[14px] font-medium leading-tight">
                    $1,500,000
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className=" grow shrink basis-0 flex-col justify-start items-center gap-3 inline-flex">
          <div className=" self-stretch h-[272px] flex-col justify-start items-start flex">
            <Image src={Featured3} alt="Card 1" />
            {/* <div className="Features px-2 py-1 bg-black bg-opacity-40 rounded justify-center items-center gap-2 inline-flex">
            <div className="TagHere text-white text-[12px] font-medium leading-none">
              Tag Here
            </div>
          </div> */}
            {/* <div className="Arrow p-1 bg-black bg-opacity-30 rounded-[200px] justify-center items-center inline-flex">
            <div className="ArrowRight w-3 h-3 relative">
              <div className="ArrowRight w-3 h-3 left-0 top-0 absolute"></div>
            </div>
          </div>
          <div className="Arrow p-1 bg-black bg-opacity-30 rounded-[200px] justify-center items-center inline-flex">
            <div className="ArrowLeft w-3 h-3 relative">
              <div className="ArrowLeft w-3 h-3 left-0 top-0 absolute"></div>
            </div>
          </div> */}
          </div>
          <div className=" self-stretch h-[72px] flex-col justify-start items-start gap-1 flex">
            <div className=" self-stretch text-gray-800 text-[16px] font-medium leading-normal">
              Hose Name Will Add Here
            </div>
            <div className=" self-stretch text-zinc-500 text-[14px] font-normal leading-tight">
              1245 E Ave Oakland
            </div>
            <div className=" self-stretch">
              <div className=" self-stretch">
                <div className=" w-[267.50px]">
                  <span className="text-zinc-500 text-[14px] font-normal leading-tight">
                    Start From:
                  </span>
                  <span className="text-gray-800 text-[14px] font-normal leading-tight">
                    {" "}
                  </span>
                  <span className="text-gray-800 text-[14px] font-medium leading-tight">
                    $1,500,000
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className=" grow shrink basis-0 flex-col justify-start items-center gap-3 inline-flex">
          <div className=" self-stretch h-[272px] flex-col justify-start items-start flex">
            <Image src={Featured4} alt="Card 1" />
            {/* <div className="Features px-2 py-1 bg-black bg-opacity-40 rounded justify-center items-center gap-2 inline-flex">
            <div className="TagHere text-white text-[12px] font-medium leading-none">
              Tag Here
            </div>
          </div> */}
          </div>
          <div className=" self-stretch h-[72px] flex-col justify-start items-start gap-1 flex">
            <div className=" self-stretch text-gray-800 text-[16px] font-medium leading-normal">
              Hose Name Will Add Here
            </div>
            <div className=" self-stretch text-zinc-500 text-[14px] font-normal leading-tight">
              1245 E Ave Oakland
            </div>
            <div className=" self-stretch">
              <div className=" self-stretch">
                <div className=" w-[267.50px]">
                  <span className="text-zinc-500 text-[14px] font-normal leading-tight">
                    Start From:
                  </span>
                  <span className="text-gray-800 text-[14px] font-normal leading-tight">
                    {" "}
                  </span>
                  <span className="text-gray-800 text-[14px] font-medium leading-tight">
                    $1,500,000
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className=" w-10 h-10 p-2 bg-white rounded-lg shadow justify-center items-center gap-2 flex">
          <div className=" w-5 h-5 relative">
            <div className=" w-5 h-5 left-0 top-0 absolute"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OurFeatured;
