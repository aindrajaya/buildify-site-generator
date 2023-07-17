import Image from "next/image";
import React, { useState, useEffect } from "react";
import Arrow from "../public/assets/images/arrow-down-blue.png";

const locations = [
  "Saskatchewan (SK)",
  "Newfoundland",
  "Northwest Territories (NT)",
  "New Brunswick (NB)",
  "Yukon (YT)",
  "Manitoba (MB)",
  "British Columbia (BC)",
  "Quebec (QC)",
  "Ontario (ON)",
  "Prince Edward Island (PE)",
  "Nova Scotia (NS)",
  "Nunavut (NU)"
];

function Locations() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setIsMobile(true);
      } else {
        setIsMobile(false);
      }
    };
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="w-full max-w-screen-4xl px-4 sm:px-8 md:px-16 py-6 bg-neutral-100 flex flex-col items-start gap-8">
      <div className="text-gray-800 text-lg sm:text-2xl font-medium leading-9">Top New Home Locations in Canada</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 3xl:grid-cols-7 gap-10">
        {(isMobile ? locations.slice(0, 3) : locations).map((location, index) => (
          <div className="flex flex-col justify-start items-start gap-4 mb-4" key={index}>
            <div className="h-7 pb-1 justify-center items-center flex">
              <div className="text-zinc-700 text-lg font-normal leading-normal">{location}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-lg justify-start items-center gap-2 flex mt-4 hidden sm:flex">
        <div className="text-blue-600 text-lg font-medium leading-normal">See More</div>
        <div className="w-6 h-6 relative">
          <Image
            className="w-6 h-6 left-0 top-0 absolute"
            src={Arrow}
            alt="Card 1"
          />
        </div>
      </div>
    </div>
  );
}

export default Locations;
