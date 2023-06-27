import Image from "next/image";
import React from "react";
import Trending1 from "../../public/assets/images/trending1.png";
import Trending2 from "../../public/assets/images/trending2.png";
import Trending3 from "../../public/assets/images/trending3.png";

function TrendListing() {
  return (
    <div>
      <div className="Recent w-[1440px] h-[576px] px-[149px] py-[60px] bg-neutral-100 flex-col justify-start items-start gap-[60px] inline-flex">
        <div className="Title self-stretch justify-start items-center gap-6 inline-flex">
          <div className="TrendingListing grow shrink basis-0 text-slate-950 text-[32px] font-medium leading-10">
            Trending Listing
          </div>
          <div className="Button px-4 py-2 rounded-lg border border border border border-zinc-200 justify-start items-center gap-2 flex">
            <div className="Button text-gray-800 text-[16px] font-medium leading-normal">
              View All
            </div>
          </div>
        </div>
        <div className="PropertyList self-stretch justify-start items-start gap-6 inline-flex">
          <div className="Button w-10 h-10 p-2 bg-white rounded-lg shadow justify-center items-center gap-2 flex">
            <div className="ArrowLeft w-5 h-5 relative">
              <div className="ArrowLeft w-5 h-5 left-0 top-0 absolute"></div>
            </div>
          </div>
          <div className="Card2 grow shrink basis-0 flex-col justify-start items-center gap-3 inline-flex">
            <div className="Image self-stretch h-[272px] flex-col justify-start items-start flex">
              <Image src={Trending1} alt="Card 1" />
              {/* <div className="Features px-2 py-1 bg-black bg-opacity-40 rounded justify-center items-center gap-2 inline-flex">
                <div className="TagHere text-white text-[12px] font-medium leading-none">
                  Tag Here
                </div>
              </div> */}
            </div>
            <div className="Details self-stretch h-[72px] flex-col justify-start items-start gap-1 flex">
              <div className="HoseNameWillAddHere self-stretch text-gray-800 text-[16px] font-medium leading-normal">
                Hose Name Will Add Here
              </div>
              <div className="EAveOakland self-stretch text-zinc-500 text-[14px] font-normal leading-tight">
                1245 E Ave Oakland
              </div>
              <div className="StartFrom1500000 self-stretch">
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
          <div className="Card4 grow shrink basis-0 flex-col justify-start items-center gap-3 inline-flex">
            <div className="Image self-stretch h-[272px] flex-col justify-start items-start flex">
              <Image src={Trending2} alt="Card 1" />
              {/* <div className="Features px-2 py-1 bg-black bg-opacity-40 rounded justify-center items-center gap-2 inline-flex">
                <div className="TagHere text-white text-[12px] font-medium leading-none">
                  Tag Here
                </div>
              </div> */}
            </div>
            <div className="Details self-stretch h-[72px] flex-col justify-start items-start gap-1 flex">
              <div className="HoseNameWillAddHere self-stretch text-gray-800 text-[16px] font-medium leading-normal">
                Hose Name Will Add Here
              </div>
              <div className="EAveOakland self-stretch text-zinc-500 text-[14px] font-normal leading-tight">
                1245 E Ave Oakland
              </div>
              <div className="StartFrom1500000 self-stretch">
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
          <div className="Card3 grow shrink basis-0 flex-col justify-start items-center gap-3 inline-flex">
            <div className="Image self-stretch h-[272px] flex-col justify-start items-start flex">
              <Image src={Trending3} alt="Card 1" />
              {/* <div className="Features px-2 py-1 bg-black bg-opacity-40 rounded justify-center items-center gap-2 inline-flex">
                <div className="TagHere text-white text-[12px] font-medium leading-none">
                  Tag Here
                </div>
              </div> */}
            </div>
            <div className="Details self-stretch h-[72px] flex-col justify-start items-start gap-1 flex">
              <div className="HoseNameWillAddHere self-stretch text-gray-800 text-[16px] font-medium leading-normal">
                Hose Name Will Add Here
              </div>
              <div className="EAveOakland self-stretch text-zinc-500 text-[14px] font-normal leading-tight">
                1245 E Ave Oakland
              </div>
              <div className="StartFrom1500000 self-stretch">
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
          <div className="Button w-10 h-10 p-2 bg-white rounded-lg shadow justify-center items-center gap-2 flex">
            <div className="ArrowRight w-5 h-5 relative">
              <div className="ArrowRight w-5 h-5 left-0 top-0 absolute"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrendListing;
