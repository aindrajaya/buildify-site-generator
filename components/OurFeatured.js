import React from "react";
import CardSlider from "./CardSlider"
import { useRouter } from "next/navigation";

function OurFeatured() {
  const router = useRouter()

  const viewAllClicked = () => {
    const url = `/pages/search-page?searchQuery=featured-listings`;
    const url2 = `/pages/search-page?`;
    router.push(url);
  }

  return (
    <div className=" w-[100%] h-[100%] px-[50px] py-[60px] bg-neutral-100 flex-col justify-start items-start gap-[60px] inline-flex">
    {/* <div className=" w-[100%] h-[100%] px-[50px] py-[120px]  flex-col justify-start items-start gap-[60px] inline-flex"> */}
      <div className=" self-stretch justify-start items-center gap-6 inline-flex">
        <div className=" grow shrink basis-0 text-slate-950 text-[32px] font-medium leading-0 md:leading-10">
          Our Featured Properties
        </div>
        <div className="px-4  py-2 rounded-lg border border border border border-zinc-200 justify-start items-center gap-2 flex">
          <button onClick={viewAllClicked} className=" text-gray-800 text-[14px] md:text-[16px] font-medium leading-normal">
            View All
          </button>
        </div>
      </div>
      {/* <div className=" self-stretch gap-6 flex flex-col lg:flex-row  items-start md:items-center"> */}
      <CardSlider handleItems={4} category={"featured"}/>
      {/* </div> */}
    </div>
  );
}

export default OurFeatured;
