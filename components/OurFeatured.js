import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import CardSlider from "./CardSlider";
import Spinner from "./utils/Spinner";
// import CardSkeletonCard from "./utils/CardSkeletonCard"

function OurFeatured() {
  const router = useRouter();
  const [featuredItems, setFeaturedItems] = useState();

  const viewAllClicked = () => {
    const url = `/pages/search-page?searchQuery=featured-listings`;
    const url2 = `/pages/search-page?`;
    router.push(url);
  };

  const getFeaturedData = async () => {
    try {
      const res = await fetch(`http://localhost:3000/api/listings/featured`);
      // const res = await fetch(
      //   `https://buildify-site-generator.vercel.app/api/listings/featured`
      // );
      const data = await res.json();
      setFeaturedItems(data);
    } catch (error) {
      console.log(error, "error to fetch in feature slide listing");
    }
  };

  useEffect(() => {
    getFeaturedData();
  }, []);

  console.log(featuredItems, "data get for slider");

  // if (featuredItems === undefined) {
  //   <div className="flex justify-center items-center">
  //       <CardSkeletonCard />
  //       <CardSkeletonCard />
  //       <CardSkeletonCard />
  //     </div>
  // }

  return (
    <div className=" w-[100%] h-[100%] px-[25px] md:px-[50px] py-[60px] bg-white flex-col justify-start items-center gap-[60px] flex">
      <div className=" w-[1440px] max-2xl:w-[100%] h-[100%] py-[60px]  flex-col justify-start items-start gap-[60px] inline-flex">
        <div className=" self-stretch justify-start items-center gap-6 inline-flex">
          <div className=" grow shrink basis-0 text-slate-950 text-[32px] font-medium leading-0 md:leading-10">
            Our Featured Properties
          </div>
          <div className="px-4  py-2 rounded-lg border border border border border-zinc-200 justify-start items-center gap-2 flex">
            <button
              onClick={viewAllClicked}
              className=" text-gray-800 text-[14px] md:text-[16px] font-medium leading-normal"
            >
              View All
            </button>
          </div>
        </div>
        {/* <div className=" self-stretch gap-6 flex flex-col lg:flex-row  items-start md:items-center"> */}
        <CardSlider
          handleItems={4}
          category={"featured"}
          items={featuredItems}
        />
      </div>
    </div>
  );
}

export default OurFeatured;
