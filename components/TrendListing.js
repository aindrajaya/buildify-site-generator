import React from "react";
import CardSlider from "./CardSlider";
import { useRouter } from "next/navigation";

function TrendListing() {
  const router = useRouter()

  const viewAllClicked = () => {
    const url = `/pages/search-page?searchQuery=trending-listings`;
    const url2 = `/pages/search-page?`;
    router.push(url);
  }

  return (
    <div className=" w-[100%] h-[100%] px-[50px] py-[60px] bg-neutral-100 flex-col justify-start items-start gap-[60px] inline-flex">
      <div className=" self-stretch justify-start items-center gap-6 inline-flex">
        <div className=" grow shrink basis-0 text-slate-950 text-[32px] font-medium leading-0 md:leading-10">
          Trending Listing
        </div>
        <div className=" px-4 py-2 rounded-lg border border-zinc-200 justify-start items-center gap-2 flex">
          <button onClick={viewAllClicked} className=" text-gray-800 text-[14px] md:text-[16px] font-medium leading-normal">
            View All
          </button>
        </div>
      </div>
      <CardSlider handleItems={3} category={"trending"}/>
    </div>
  );
}

export default TrendListing;


      // <div className=" self-stretch gap-6 flex flex-col md:flex-row items-start md:items-center">
      //   <div className=" w-10 h-10 p-2 bg-white rounded-lg shadow justify-center items-center gap-2 flex">
      //     <div className=" w-5 h-5 relative">
      //       <Image
      //         src={ArrowLeft}
      //         alt="Card 1"
      //         className="w-5 h-5 left-0 top-0 absolute"
      //       />
      //     </div>
      //   </div>
      //   <div className=" grow shrink basis-0 flex-col justify-start items-center gap-3 inline-flex">
      //     <div className=" self-stretch h-[100%] flex-col justify-start items-start flex">
      //       <Image src={Trending1} alt="Card 1" />
      //       {/* <div className="Features px-2 py-1 bg-black bg-opacity-40 rounded justify-center items-center gap-2 inline-flex">
      //           <div className="TagHere text-white text-[12px] font-medium leading-none">
      //             Tag Here
      //           </div>
      //         </div> */}
      //     </div>
      //     <div className=" self-stretch h-[72px] flex-col justify-start items-start gap-1 flex">
      //       <div className=" self-stretch text-gray-800 text-[16px] font-medium leading-normal">
      //         Hose Name Will Add Here
      //       </div>
      //       <div className=" self-stretch text-zinc-500 text-[14px] font-normal leading-tight">
      //         1245 E Ave Oakland
      //       </div>
      //       <div className=" self-stretch">
      //         <span className="text-zinc-500 text-[14px] font-normal leading-tight">
      //           Start From:
      //         </span>
      //         <span className="text-gray-800 text-[14px] font-normal leading-tight">
      //           {" "}
      //         </span>
      //         <span className="text-gray-800 text-[14px] font-medium leading-tight">
      //           $1,500,000
      //         </span>
      //       </div>
      //     </div>
      //   </div>
      //   <div className=" grow shrink basis-0 flex-col justify-start items-center gap-3 inline-flex">
      //     <div className=" self-stretch h-[100%] flex-col justify-start items-start flex">
      //       <Image src={Trending2} alt="Card 1" />
      //       {/* <div className="Features px-2 py-1 bg-black bg-opacity-40 rounded justify-center items-center gap-2 inline-flex">
      //           <div className="TagHere text-white text-[12px] font-medium leading-none">
      //             Tag Here
      //           </div>
      //         </div> */}
      //     </div>
      //     <div className=" self-stretch h-[72px] flex-col justify-start items-start gap-1 flex">
      //       <div className=" self-stretch text-gray-800 text-[16px] font-medium leading-normal">
      //         Hose Name Will Add Here
      //       </div>
      //       <div className=" self-stretch text-zinc-500 text-[14px] font-normal leading-tight">
      //         1245 E Ave Oakland
      //       </div>
      //       <div className=" self-stretch">
      //         <span className="text-zinc-500 text-[14px] font-normal leading-tight">
      //           Start From:
      //         </span>
      //         <span className="text-gray-800 text-[14px] font-normal leading-tight">
      //           {" "}
      //         </span>
      //         <span className="text-gray-800 text-[14px] font-medium leading-tight">
      //           $1,500,000
      //         </span>
      //       </div>
      //     </div>
      //   </div>
      //   <div className=" grow shrink basis-0 flex-col justify-start items-center gap-3 inline-flex">
      //     <div className=" self-stretch h-[100%] flex-col justify-start items-start flex">
      //       <Image src={Trending3} alt="Card 1" />
      //       {/* <div className="Features px-2 py-1 bg-black bg-opacity-40 rounded justify-center items-center gap-2 inline-flex">
      //           <div className="TagHere text-white text-[12px] font-medium leading-none">
      //             Tag Here
      //           </div>
      //         </div> */}
      //     </div>
      //     <div className=" self-stretch h-[72px] flex-col justify-start items-start gap-1 flex">
      //       <div className=" self-stretch text-gray-800 text-[16px] font-medium leading-normal">
      //         Hose Name Will Add Here
      //       </div>
      //       <div className=" self-stretch text-zinc-500 text-[14px] font-normal leading-tight">
      //         1245 E Ave Oakland
      //       </div>
      //       <div className=" self-stretch">
      //         <span className="text-zinc-500 text-[14px] font-normal leading-tight">
      //           Start From:
      //         </span>
      //         <span className="text-gray-800 text-[14px] font-normal leading-tight">
      //           {" "}
      //         </span>
      //         <span className="text-gray-800 text-[14px] font-medium leading-tight">
      //           $1,500,000
      //         </span>
      //       </div>
      //     </div>
      //   </div>
      //   <div className=" w-10 h-10 p-2 bg-white rounded-lg shadow justify-center items-center gap-2 flex">
      //     <div className=" w-5 h-5 relative">
      //       <Image
      //         src={ArrowRight}
      //         alt="Card 1"
      //         className="w-5 h-5 left-0 top-0 absolute"
      //       />
      //     </div>
      //   </div>
      // </div>