import React, {useState, useEffect} from 'react'
import Image from 'next/image';
import PropTypes from "prop-types";

//Assets
import LocationCard from "../../public/assets/images/location.png";

// Info window Component
const InfoWindow = ({ place, mapDimensions }) => {
  // console.log(place, "place data for infoWindow")
  const [windowPosition, setWindowPosition] = useState({ top: 0, left: 0 });

  useEffect(() => {
    const handleWindowPosition = () => {
      const mapElement = document.getElementById("google-map");
      if (mapElement) {
        const {
          width: mapWidth,
          height: mapHeight,
          top: mapTop,
          left: mapLeft,
        } = mapElement.getBoundingClientRect();
        const { width: windowWidth, height: windowHeight } = mapDimensions;
        const markerElement = document.getElementById(place.id); // Replace with the actual ID or unique identifier for the marker
        const cursorX = window.event.clientX;
        const cursorY = window.event.clientY;

        if (markerElement) {
          const {
            width: markerWidth,
            height: markerHeight,
            top: markerTop,
            left: markerLeft,
          } = markerElement.getBoundingClientRect();

          // Calculate the position of the info window based on the marker position and map boundaries
          let top, left;

          if (cursorY + windowHeight > mapTop + mapHeight) {
            // Display above the marker or cursor
            top = cursorY - windowHeight;
          } else {
            // Display below the marker or cursor
            top = cursorY;
          }

          if (cursorX + windowWidth > mapLeft + mapWidth) {
            // Display to the left of the marker or cursor
            left = cursorX - windowWidth;
          } else {
            // Display to the right of the marker or cursor
            left = cursorX;
          }

          // Adjust the window position to fit within the map boundaries
          top = Math.max(
            mapTop,
            Math.min(top, mapTop + mapHeight - windowHeight)
          );
          left = Math.max(
            mapLeft,
            Math.min(left, mapLeft + mapWidth - windowWidth)
          );

          setWindowPosition({ top, left });
        }
      }
    };

    handleWindowPosition();
    window.addEventListener("resize", handleWindowPosition);

    return () => {
      window.removeEventListener("resize", handleWindowPosition);
    };
  }, [place, mapDimensions]);

  const infoWindowStyle = {
    position: "relative",
    top: windowPosition.top,
    left: windowPosition.left,
    backgroundColor: "white",
    fontSize: 14,
    zIndex: 9999,
    // maxWidth: mapDimensions.width - 20,
  };

  return (
    <div className={infoWindowStyle}>
      <div className=" w-[326px] h-[600px] flex-col justify-start items-start inline-flex absolute top-[-24rem] z-99">
        <div className=" self-stretch h-[244px] flex-col justify-center items-center flex">
          <div className=" self-stretch grow shrink basis-0 relative">
            <div className=" w-[326px] h-[244px] left-0 top-0 absolute bg-zinc-100 rounded-tl-xl rounded-tr-xl" />
            <Image
              className=" z-[99] w-[326px] h-[244px] absolute rounded-tl-xl rounded-tr-xl"
              src={place.coverPhoto?.url}
              // src={Featured1}
              alt="Property Image"
              width={200}
              height={200}
            />
          </div>
          <div className=" p-1.5 bg-white rounded-[200px] justify-start items-start gap-2.5 inline-flex">
            <div className=" w-4 h-4 relative">
              <div className=" w-4 h-4 left-0 top-0 absolute"></div>
            </div>
          </div>
          <div className=" px-2 py-1 bg-white rounded justify-center items-center gap-2 inline-flex">
            <div className=" w-2 h-2 bg-emerald-600 rounded-full" />
            <div className=" text-zinc-600 text-[12px] font-medium leading-none">
              {place.sellingStatus}
            </div>
          </div>
          <div className=" p-1 bg-white rounded-[200px] justify-start items-start inline-flex">
            <div className=" w-4 h-4 relative">
              <div className=" w-4 h-4 left-0 top-0 absolute"></div>
            </div>
          </div>
        </div>
        <div className="z-[99] self-stretch h-[136px] p-4 bg-white rounded-bl-xl rounded-br-xl flex-col justify-start items-start flex">
          <div className=" self-stretch h-[72px] flex-col justify-start items-start gap-1 flex">
            <div className=" self-stretch justify-start items-center gap-1 inline-flex">
              <div className=" grow shrink basis-0 text-gray-800 text-[16px] font-medium leading-normal">
                {place.sellingStatus === "Selling Now"
                  ? `${place.name} for Sale`
                  : place.name}
                {/* House name */}
              </div>
            </div>
            <div className=" self-stretch justify-start items-center gap-2 inline-flex">
              <div className=" w-3.5 h-3.5 relative">
                <div className=" w-3.5 h-3.5 left-0 top-0 absolute"></div>
                <Image
                  className=" w-3.5 h-3.5 left-0 top-0 absolute"
                  src={LocationCard}
                  alt="Location Icon"
                  width={50}
                  height={50}
                />
              </div>
              <div className=" grow shrink basis-0 text-zinc-500 text-[14px] font-normal leading-tight">
                {place.streetNumber} {place.streetName}
                {/* 1245 Ave Street */}
              </div>
            </div>
            <div className=" self-stretch justify-start items-center gap-2 inline-flex">
              <div className=" grow shrink basis-0 text-zinc-500 text-[14px] font-normal leading-tight">
                {place.name}
                {/* California */}
              </div>
            </div>
          </div>
          <div className=" self-stretch text-gray-800 text-[16px] font-medium leading-normal">
            From ${place.startPrice}
            {/* From $145.000.000 */}
          </div>
        </div>
      </div>
    </div>
  );
};

InfoWindow.propTypes = {
  place: PropTypes.shape({
    name: PropTypes.string,
    geographicAddress: PropTypes.string,
    startPrice: PropTypes.number,
  }).isRequired,
};

export default InfoWindow