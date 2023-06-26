import Image from "next/image";
import React from "react";
import Soon1 from "../../public/assets/images/featured1.png";
import Soon2 from "../../public/assets/images/featured2.png";
import Soon3 from "../../public/assets/images/featured3.png";
import Soon4 from "../../public/assets/images/featured4.png";

function ComingSoon() {
  return (
    <div>
      <div className="Recent w-[1440px] h-[552px] px-[149px] py-[60px] flex-col justify-start items-start gap-[60px] inline-flex">
        <div className="Title self-stretch justify-start items-center gap-6 inline-flex">
          <div className="ComingSoon grow shrink basis-0 text-slate-950 text-[32px] font-medium leading-10">
            Coming Soon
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
              <Image src={Soon1} alt="Card 1" />
              {/* <div className="Features px-2 py-1 bg-black bg-opacity-40 rounded justify-center items-center gap-2 inline-flex">
                <div className="TagHere text-white text-[12px] font-medium leading-none">
                  Tag Here
                </div>
              </div> */}
            </div>
            <div className="Details self-stretch h-12 flex-col justify-start items-start gap-1 flex">
              <div className="HoseNameWillAddHere self-stretch text-gray-800 text-[16px] font-medium leading-normal">
                Hose Name Will Add Here
              </div>
              <div className="EAveOakland self-stretch text-zinc-500 text-[14px] font-normal leading-tight">
                1245 E Ave Oakland
              </div>
            </div>
          </div>
          <div className="Card4 grow shrink basis-0 flex-col justify-start items-center gap-3 inline-flex">
            <div className="Image self-stretch h-[272px] flex-col justify-start items-start flex">
              <Image src={Soon2} alt="Card 1" />
              {/* <div className="Features px-2 py-1 bg-black bg-opacity-40 rounded justify-center items-center gap-2 inline-flex">
                <div className="TagHere text-white text-[12px] font-medium leading-none">
                  Tag Here
                </div>
              </div> */}
            </div>
            <div className="Details self-stretch h-12 flex-col justify-start items-start gap-1 flex">
              <div className="HoseNameWillAddHere self-stretch text-gray-800 text-[16px] font-medium leading-normal">
                Hose Name Will Add Here
              </div>
              <div className="EAveOakland self-stretch text-zinc-500 text-[14px] font-normal leading-tight">
                1245 E Ave Oakland
              </div>
            </div>
          </div>
          <div className="Card1 grow shrink basis-0 flex-col justify-start items-center gap-3 inline-flex">
            <div className="Image self-stretch h-[272px] flex-col justify-start items-start flex">
              <Image src={Soon3} alt="Card 1" />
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
            <div className="Details self-stretch h-12 flex-col justify-start items-start gap-1 flex">
              <div className="HoseNameWillAddHere self-stretch text-gray-800 text-[16px] font-medium leading-normal">
                Hose Name Will Add Here
              </div>
              <div className="EAveOakland self-stretch text-zinc-500 text-[14px] font-normal leading-tight">
                1245 E Ave Oakland
              </div>
            </div>
          </div>
          <div className="Card3 grow shrink basis-0 flex-col justify-start items-center gap-3 inline-flex">
            <div className="Image self-stretch h-[272px] flex-col justify-start items-start flex">
              <Image src={Soon4} alt="Card 1" />
              {/* <div className="Features px-2 py-1 bg-black bg-opacity-40 rounded justify-center items-center gap-2 inline-flex">
                <div className="TagHere text-white text-[12px] font-medium leading-none">
                  Tag Here
                </div>
              </div> */}
            </div>
            <div className="Details self-stretch h-12 flex-col justify-start items-start gap-1 flex">
              <div className="HoseNameWillAddHere self-stretch text-gray-800 text-[16px] font-medium leading-normal">
                Hose Name Will Add Here
              </div>
              <div className="EAveOakland self-stretch text-zinc-500 text-[14px] font-normal leading-tight">
                1245 E Ave Oakland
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

export default ComingSoon;
