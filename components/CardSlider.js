import { useState, useEffect } from "react";
import Image from "next/image";

import Featured1 from "../public/assets/images/featured1.png";
import Featured2 from "../public/assets/images/featured2.png";
import Featured3 from "../public/assets/images/featured3.png";
import Featured4 from "../public/assets/images/featured4.png";
import Trending1 from "../public/assets/images/trending1.png";
import Trending2 from "../public/assets/images/trending2.png";
import Trending3 from "../public/assets/images/trending3.png";
import ArrowLeft from "../public/assets/images/arrow-left.png";
import ArrowRight from "../public/assets/images/arrow-right.png";
import Dots from "../public/assets/icons/dots.png";
import Link from "next/link";
import Spinner from "./utils/Spinner";
import CardSkeletonSingle from "./utils/CardSkeletonSingle"

const cardDataFeatured = [
  { id: 1, imageSrc: Featured1 },
  { id: 2, imageSrc: Featured2 },
  { id: 3, imageSrc: Featured3 },
  { id: 4, imageSrc: Featured4 },
  { id: 5, imageSrc: Featured1 },
  { id: 6, imageSrc: Featured2 },
  { id: 7, imageSrc: Featured3 },
  { id: 8, imageSrc: Featured4 },
  { id: 9, imageSrc: Featured1 },
  { id: 10, imageSrc: Featured2 },
  { id: 11, imageSrc: Featured3 },
  { id: 12, imageSrc: Featured4 },
];

const cardDataTrending = [
  { id: 1, imageSrc: Trending1 },
  { id: 2, imageSrc: Trending2 },
  { id: 3, imageSrc: Trending3 },
  { id: 4, imageSrc: Trending3 },
  { id: 5, imageSrc: Trending2 },
  { id: 6, imageSrc: Trending2 },
  { id: 7, imageSrc: Trending3 },
  { id: 8, imageSrc: Trending2 },
  { id: 9, imageSrc: Trending2 },
  { id: 10, imageSrc: Trending1 },
  { id: 11, imageSrc: Trending3 },
  { id: 12, imageSrc: Trending1 },
];



const CardSlider = ({ handleItems, category, items }) => {
  // const [showData, setShowData] = useState()
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [showFeaturedData, setShowFeaturedData] = useState();
  const [showTrendingData, setShowTrendingData] = useState();

  

  let resData;
  
  if(items) resData = items.map((plan, index) => {
    return {
        objectID: `FP${index + 1}`, // Generate a unique objectID (replace with your actual logic)
        coverPhoto: {
            url: {
                src: plan.coverPhoto?.url,
                height: 272, // Replace with actual image height if available
                width: 268, // Replace with actual image width if available
                blurDataURL: plan.coverPhoto?.url, // You might need to generate a blurDataURL
                blurWidth: 8,
                blurHeight: 8
            }
        },
        name: plan.name,
        geographicAddress: plan.streetNumber+", "+plan.streetName+", "+plan.state // Replace with actual address if available
    };
});; 
  // const resData = showData.results;
  console.log(resData, "data akhir from slider -------");

  console.log(showFeaturedData, "data show featured ")

  

  useEffect(() => {
    if (category === "trending" && resData) setShowTrendingData(resData);
    if (category === "featured" && resData) setShowFeaturedData(resData);
  }, [category, items, resData]);

  let slicedCardData = [];
  if (category === "trending" && showTrendingData) {
    resData = showTrendingData;
    // slicedCardData = resData.slice(0,3)
    slicedCardData = resData.slice(
      activeIndex,
      activeIndex + (isMobile ? 1 : handleItems)
    );
  }
  if (category === "featured" && showFeaturedData) {
    resData = showFeaturedData;
    // slicedCardData = resData.slice(0,3)
    slicedCardData = resData.slice(
      activeIndex,
      activeIndex + (isMobile ? 1 : handleItems)
    );
  }
  if (category === "soon" && items) {
    slicedCardData = items.slice(
      activeIndex,
      activeIndex + (isMobile ? 1 : handleItems)
    );
  }

  const handlePrev = () => {
    if (category === "trending")
      setActiveIndex((prevIndex) =>
        prevIndex === 0 ? cardDataTrending.length - 1 : prevIndex - 1
      );
    if (category === "featured")
      setActiveIndex((prevIndex) =>
        prevIndex === 0 ? cardDataFeatured.length - 1 : prevIndex - 1
      );
    if (category === "soon")
      setActiveIndex((prevIndex) =>
        prevIndex === 0 ? cardDataComingSoon.length - 1 : prevIndex - 1
      );
    // setActiveIndex((prevIndex) => (prevIndex === 0 ? cardData.length - 1 : prevIndex - 1));
  };

  const handleNext = () => {
    if (category === "trending")
      setActiveIndex((prevIndex) =>
        prevIndex === cardDataTrending.length - 1 ? 0 : prevIndex + 1
      );
    if (category === "featured")
      setActiveIndex((prevIndex) =>
        prevIndex === cardDataFeatured.length - 1 ? 0 : prevIndex + 1
      );
    if (category === "soon")
      setActiveIndex((prevIndex) =>
        prevIndex === cardDataComingSoon.length - 1 ? 0 : prevIndex + 1
      );
    // setActiveIndex((prevIndex) => (prevIndex === cardData.length - 1 ? 0 : prevIndex + 1));
  };


  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  console.log(slicedCardData, "Data card")

  return (
    <div className=" self-stretch gap-6 flex flex-row items-center">
      <button
        onClick={handlePrev}
        className="w-10 h-10 p-2 bg-white rounded-lg shadow justify-center items-center gap-2 flex"
      >
        <div className="w-5 h-5 relative">
          <Image src={ArrowLeft} alt="Previous" />
        </div>
      </button>
        <div className="w-full flex justify-center">
          {slicedCardData.map((card, idx) => (
            <div
              key={idx}
              className="grow shrink basis-0 flex-col justify-start items-center gap-1 inline-flex"
            >
              {/* Need to change to dynamic data from API */}
              <Link href={`/pages/listings/${card.objectID}`}>
                <div className="transform transition-transform duration-300 scale-90">
                  <div className="w-full flex flex-col justify-center items-center gap-3">
                    <div className="Features mt-4 ml-4 px-3 py-2 bg-white rounded justify-center items-center gap-2 inline-flex absolute top-0 left-0">
                      <Image className="w-[10px]" src={Dots} alt="dots"/>
                      <div className="Featured text-gray-400 text-xs font-medium leading-none">
                        {card?.sellingStatus}
                      </div>
                    </div>
                    <div className="w-auto h-56 overflow-hidden rounded-2xl">
                      {!card?.coverPhoto?.url ? (
                        <Spinner />
                      ) : (
                        <Image
                          src={card?.coverPhoto?.url}
                          alt="Map"
                          layout="contain"
                          width={500}
                          height={700}
                          className="rounded-2xl"
                        />
                      )}
                    </div>
                    <div className="self-stretch h-[100%] flex-col justify-center items-start gap-1">
                      {!resData && !items ? (
                        <>
                          <CardSkeletonSingle />
                          <CardSkeletonSingle />
                        </>
                      ) : (
                        <>
                          <div className="text-gray-800 text-[16px] font-medium leading-normal text-start">
                            {card.name}
                          </div>
                          <div className="text-zinc-500 text-[14px] font-normal leading-tight text-start">
                            {card.geographicAddress}
                          </div>
                        </>
                      )}
                      {category === "trending" && (
                        <div className="self-stretch">
                          <span className="text-zinc-500 text-[14px] font-normal leading-tight">
                            Start From:
                          </span>
                          <span className="text-gray-800 text-[14px] font-normal leading-tight">
                            {" "}
                          </span>
                          <span className="text-gray-800 text-[14px] font-medium leading-tight">
                            ${card.startPrice}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

              </Link>
            </div>
          ))}
        </div>
      
      <button
        onClick={handleNext}
        className="w-10 h-10 p-2 bg-white rounded-lg shadow justify-center items-center gap-2 flex"
      >
        <div className="w-5 h-5 relative">
          <Image src={ArrowRight} alt="Next" />
        </div>
      </button>
    </div>
  );
};

export default CardSlider;