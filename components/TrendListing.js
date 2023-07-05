import React, { useEffect, useState } from "react";
import CardSlider from "./CardSlider";
import { useRouter } from "next/navigation";

function TrendListing() {
  const router = useRouter();
  const [featuredItems, setFeaturedItems] = useState();

  const viewAllClicked = () => {
    const url = `/pages/search-page?searchQuery=trending-listings`;
    const url2 = `/pages/search-page?`;
    router.push(url);
  };

  const getFeaturedData = async () => {
    try {
      const res = await fetch(`http://localhost:3000/api/listings/trending`);
      // const res = await fetch(
      //   `https://buildify-site-generator.vercel.app/api/listings/trending`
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

  return (
    <div className=" w-[100%] h-[100%] px-[25px] md:px-[50px] py-[60px] bg-neutral-100 flex-col justify-start items-center gap-[60px] inline-flex">
      <div className=" w-[1440px] max-2xl:w-[100%] h-[100%] py-[60px]  flex-col justify-start items-start gap-[60px] inline-flex">
        <div className=" self-stretch justify-start items-center gap-6 inline-flex">
          <div className=" grow shrink basis-0 text-slate-950 text-[32px] font-medium leading-0 md:leading-10">
            Trending Listing
          </div>
          <div className=" px-4 py-2 rounded-lg border border-zinc-200 justify-start items-center gap-2 flex">
            <button
              onClick={viewAllClicked}
              className=" text-gray-800 text-[14px] md:text-[16px] font-medium leading-normal"
            >
              View All
            </button>
          </div>
        </div>
        <CardSlider
          handleItems={3}
          category={"trending"}
          items={featuredItems}
        />
      </div>
    </div>
  );
}

export default TrendListing;
