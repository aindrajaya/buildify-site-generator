import { useState, useEffect } from "react";
import Image from "next/image";

import Featured1 from "../public/assets/images/featured1.png";
import Featured2 from "../public/assets/images/featured2.png";
import Featured3 from "../public/assets/images/featured3.png";
import Featured4 from "../public/assets/images/featured4.png";
import Trending1 from "../public/assets/images/trending1.png";
import Trending2 from "../public/assets/images/trending2.png";
import Trending3 from "../public/assets/images/trending3.png";
import Soon1 from "../public/assets/images/featured1.png";
import Soon2 from "../public/assets/images/featured2.png";
import Soon3 from "../public/assets/images/featured3.png";
import Soon4 from "../public/assets/images/featured4.png";
import ArrowLeft from "../public/assets/images/arrow-left.png";
import ArrowRight from "../public/assets/images/arrow-right.png";
import Link from "next/link";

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

const cardDataComingSoon = [
  { id: 1, imageSrc: Soon1 },
  { id: 2, imageSrc: Soon2 },
  { id: 3, imageSrc: Soon3 },
  { id: 4, imageSrc: Soon4 },
  { id: 5, imageSrc: Soon1 },
  { id: 6, imageSrc: Soon2 },
  { id: 7, imageSrc: Soon3 },
  { id: 8, imageSrc: Soon4 },
  { id: 9, imageSrc: Soon1 },
  { id: 10, imageSrc: Soon2 },
  { id: 11, imageSrc: Soon3 },
  { id: 12, imageSrc: Soon4 },
];

const CardSlider = ({ handleItems, category }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  let slicedCardData = [];
  if (category === "trending") {
    slicedCardData = cardDataTrending.slice(
      activeIndex,
      activeIndex + (isMobile ? 1 : handleItems)
    );
  }
  if (category === "featured") {
    slicedCardData = cardDataFeatured.slice(
      activeIndex,
      activeIndex + (isMobile ? 1 : handleItems)
    );
  }
  if (category === "soon") {
    slicedCardData = cardDataComingSoon.slice(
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

  // const slicedCardData = cardData.slice(activeIndex, activeIndex + handleItems);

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
      {/* <di className=" grow shrink basis-0 flex-col justify-start items-center gap-3 inline-flex"> */}

      <div className="w-full flex justify-center">
        {slicedCardData.map((card) => (
          <div
            key={card.id}
            className="grow shrink basis-0 flex-col justify-start items-center gap-1 inline-flex"
          >
            {/* Need to change to dynamic data from API */}
            <Link href={`/pages/listings/${"QLX8B0"}`}>
              <div className="transform transition-transform duration-300 scale-90">
                <div className="w-full flex flex-col justify-center items-center gap-3">
                  <div className="self-stretch h-[100%] flex-col justify-start items-center flex">
                    <Image src={card.imageSrc} alt={`Card ${card.id}`} />
                  </div>
                  <div className="self-stretch h-[100%] flex-col justify-center items-center gap-1 flex">
                    <div className=" self-stretch text-gray-800 text-[16px] font-medium leading-normal text-start">
                      Hose Name Will Add Here
                    </div>
                    <div className=" self-stretch text-zinc-500 text-[14px] font-normal leading-tight text-start">
                      1245 E Ave Oakland
                    </div>
                    {category === "trending" && (
                      <div className=" self-stretch">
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
