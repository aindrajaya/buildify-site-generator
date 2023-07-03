import Image from "next/image";
import React from "react";
import Builder1 from "../public/assets/images/builder1.png";
import Builder2 from "../public/assets/images/builder2.png";
import Builder3 from "../public/assets/images/builder3.png";
import Builder4 from "../public/assets/images/builder4.png";
import Builder5 from "../public/assets/images/builder5.png";

function Builder() {
  return (
    <div className=" w-[100%] h-[100%] px-[25px] md:px-[50px] py-[60px] bg-white justify-center items-center gap-[60px] flex flex-col">
      <div className=" w-[1440px] max-2xl:w-[100%] h-[100%] py-[60px]  flex-col justify-center items-center gap-[60px] inline-flex">
        <div className=" h-[87px] flex-col justify-start items-center gap-4 flex">
          <div className=" self-stretch text-center text-gray-800 text-[36px] font-medium leading-10">
            Top Construction Builders
          </div>
          <div className=" self-stretch text-center text-zinc-600 text-[16px] font-normal leading-normal">
            Take a deep dive and browse homes for sale, original neighborhood
          </div>
        </div>
        <div className=" self-stretch h-[100%] pt-28 md:pt-0 justify-center items-center gap-6 flex flex-col md:flex-row">
          <div className=" grow shrink basis-0 self-stretch flex-col justify-start items-center gap-2 inline-flex">
            <Image
              className="w-[140px] h-[110px] bg-black bg-opacity-5 rounded-lg"
              src={Builder1}
              alt="Card 1"
            />
            <div className=" self-stretch h-[46px] flex-col justify-start items-center gap-0.5 flex">
              <div className=" text-center text-gray-800 text-[16px] font-medium leading-normal">
                Developer
              </div>
              <div className=" self-stretch text-center text-zinc-500 text-[14px] font-normal leading-tight">
                Valero Energy
              </div>
            </div>
          </div>
          <div className=" grow shrink basis-0 self-stretch flex-col justify-start items-center gap-2 inline-flex">
            <Image
              className="w-[140px] h-[110px] bg-black bg-opacity-5 rounded-lg"
              src={Builder2}
              alt="Card 1"
            />
            <div className=" self-stretch h-[46px] flex-col justify-start items-center gap-0.5 flex">
              <div className=" text-center text-gray-800 text-[16px] font-medium leading-normal">
                Developer
              </div>
              <div className=" self-stretch text-center text-zinc-500 text-[14px] font-normal leading-tight">
                ConocoPhillips
              </div>
            </div>
          </div>
          <div className=" grow shrink basis-0 self-stretch flex-col justify-start items-center gap-2 inline-flex">
            <Image
              className="w-[140px] h-[110px] bg-black bg-opacity-5 rounded-lg"
              src={Builder3}
              alt="Card 1"
            />
            <div className=" self-stretch h-[46px] flex-col justify-start items-center gap-0.5 flex">
              <div className=" text-center text-gray-800 text-[16px] font-medium leading-normal">
                Developer
              </div>
              <div className=" self-stretch text-center text-zinc-500 text-[14px] font-normal leading-tight">
                General Motors
              </div>
            </div>
          </div>
          <div className=" grow shrink basis-0 self-stretch flex-col justify-start items-center gap-2 inline-flex">
            <Image
              className="w-[140px] h-[110px] bg-black bg-opacity-5 rounded-lg"
              src={Builder4}
              alt="Card 1"
            />
            <div className=" self-stretch h-[46px] flex-col justify-start items-center gap-0.5 flex">
              <div className=" text-center text-gray-800 text-[16px] font-medium leading-normal">
                Developer
              </div>
              <div className=" self-stretch text-center text-zinc-500 text-[14px] font-normal leading-tight">
                IBM
              </div>
            </div>
          </div>
          <div className=" grow shrink basis-0 self-stretch flex-col justify-start items-center gap-2 inline-flex">
            <Image
              className="w-[140px] h-[110px] bg-black bg-opacity-5 rounded-lg"
              src={Builder5}
              alt="Card 1"
            />
            <div className=" self-stretch h-[46px] flex-col justify-start items-center gap-0.5 flex">
              <div className=" text-center text-gray-800 text-[16px] font-medium leading-normal">
                Developer
              </div>
              <div className=" self-stretch text-center text-zinc-500 text-[14px] font-normal leading-tight">
                Bank of America
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Builder;
