import React, { useState, useEffect } from "react";
import Image from "next/image";
import TickCircle from "../../public/assets/icons/tick-circle.svg";

function AmenitiesComponent({ dataFromServer, isMobileView }) {
  const [numItemsToShow, setNumItemsToShow] = useState(3);

  const handleClick = () => {
    setNumItemsToShow(
      numItemsToShow === 3 || numItemsToShow > dataFromServer.amenities.length
        ? dataFromServer.amenities.length
        : 3
    );
  };

  useEffect(() => {
    if(isMobileView) {
      setNumItemsToShow(3);
    }
    else {
      setNumItemsToShow(dataFromServer?.amenities?.length || 0);
    }
  }, [dataFromServer, isMobileView]);

  return (
    <div className="self-stretch p-8 border-t border-gray-200 flex overflow-x-auto gap-4">
      <div className="flex-col justify-start items-start gap-4">
        <div className="text-gray-800 text-2xl font-medium leading-normal">
          Amenities
        </div>
        <br/>
        <div className="grid grid-cols-2 gap-4">
          {dataFromServer.amenities?.slice(0, numItemsToShow).map((item, idx) => (
            <div key={idx} className="flex justify-start items-center gap-4">
              <Image src={TickCircle} alt="Tick circle" />
              <div className="text-zinc-500 text-base font-normal leading-normal">
                {item}
              </div>
            </div>
          ))}
        </div>
        {isMobileView && (
          <button className="text-blue-500 mt-2" onClick={handleClick}>
            {numItemsToShow === 3 ? "See More" : "See Less"}
          </button>
        )}
      </div>
    </div>
  );
}

export default AmenitiesComponent;
