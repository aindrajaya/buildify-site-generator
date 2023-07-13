import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import isEmpty from "lodash.isempty";

//Component and Const
import GoogleMap from "./GoogleMap";
import InfoWindowTail from "./InfoWindowTail";
import la_center from "./la_center";

// import Location from "../../public/assets/icons/location.png";
import Location from "../../public/assets/icons/Location.svg";
import Image from "next/image";
import Featured1 from "../../public/assets/images/featured1.png";
import LocationCard from "../../public/assets/images/location.png";

import { useRouter } from "next/navigation";
import Spinner from "../utils/Spinner";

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
    maxWidth: mapDimensions.width - 20,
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

// Marker Component
const Marker = ({ place, mapDimensions }) => {
  const [isHovered, setIsHovered] = useState(false);

  const markerStyle = {
    width: "200px",
    height: "200px",
    transition: "0.3s ease-in-out",
    zIndex: 1,
    display: "flex",
    flexDirection: "column-reverse",
  };

  const router = useRouter();

  const handleClick = () => {
    // Navigate to the Listing page with the corresponding ID
    {
      // results.map((result) => (
        <div key={place.objectID}>
          {place.objectID !== undefined ? (
            router.push(`/pages/listings/${place.objectID}`)
          ) : (
            <Spinner />
          )}
        </div>
      // ));
    }
  };

  return (
    <>
      <div
        className={markerStyle}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={handleClick}
      >
        <Image src={Location} alt="Location Icon" width={50} />
        {isHovered && (
          <InfoWindow
            place={place}
            mapDimensions={mapDimensions}
            isHovered={isHovered}
          />
        )}{" "}
      </div>
    </>
  );
};

Marker.propTypes = {
  show: PropTypes.bool,
  place: PropTypes.shape({
    name: PropTypes.string,
    geographicAddress: PropTypes.string,
    startPrice: PropTypes.number,
  }),
};

export default function MarkerInfoWindow({
  showToMap,
  singleData,
  setInsideBoundingBox,
  centerLatLngMap,
  setMapApiLoaded
}) {
  // console.log(showToMap, "data dari search result di market info window");
  const [places, setPlaces] = React.useState([]);
  // console.log(places, "update data");
  const [mapDimensions, setMapDimensions] = useState({ width: 0, height: 0 });

  const handleMapResize = () => {
    const mapElement = document.getElementById("google-map"); // Replace "google-map" with the actual ID of the map element
    if (mapElement) {
      const { width, height } = mapElement.getBoundingClientRect();
      setMapDimensions({ width, height });
    }
  };

  const [isLoading, setIsLoading] = useState(true);

  React.useEffect(() => {
    const timeout = setTimeout(() => {
      setIsLoading(false);
    }, 7000);

    return () => clearTimeout(timeout);
  }, []);

  React.useEffect(() => {
    handleMapResize();
    window.addEventListener("resize", handleMapResize);
    return () => {
      window.removeEventListener("resize", handleMapResize);
    };
  }, []);

  React.useEffect(() => {
    if (!singleData) {
      const updateData =
        showToMap && showToMap.map((get) => ({ ...get, show: false }));
      setPlaces(updateData);
    } else {
      const updateData = singleData ? { ...singleData, show: false } : null;
      setPlaces(updateData);
    }

    // fetch('/api/trial')
    //   .then((res) => res.json())
    //   .then((data) => {
    //     const updatedPlaces = data.results.map((result) => ({ ...result, show: false }));
    //     console.log(data.results, "return data results from place json")
    //     // setPlaces(updatedPlaces);
    //   });
  }, [showToMap, singleData]);

  const onChildClickCallback = (key) => {
    setPlaces((prevPlaces) =>
      prevPlaces.map((place) => {
        if (place.id === key) {
          console.log(place.show, "data show");
          return { ...place, show: !place.show };
        }
        return place;
      })
    );
  };

  const renderMarkers = () => {
    if (singleData) {
      // Render a single marker
      return (
        <Marker
          key={places?.id}
          lat={places?.lat}
          lng={places?.lng}
          name={places?.name}
          show={places?.show}
          place={places}
          mapDimensions={mapDimensions}
        />
      );
    }

    if (places.length > 0) {
      // Render multiple markers
      return places.map((place) => (
        <Marker
          key={place.objectID}
          lat={place._geoloc.lat}
          lng={place._geoloc.lng}
          show={place.show}
          place={place}
          mapDimensions={mapDimensions}
        />
      ));
      // return(
      //   <MarkerClusterer>
      //     {(clusterer) =>
      //       places.map((place) => (
      //         <Marker
      //           key={place.objectID}
      //           lat={place._geoloc.lat}
      //           lng={place._geoloc.lng}
      //           show={place.show}
      //           place={place}
      //           mapDimensions={mapDimensions}
      //           clusterer={clusterer}
      //         />
      //       ))
      //     }
      //   </MarkerClusterer>
      // )
    }

    // No data to show
    return null;
  };

  const onChangeCallback = (ev) => {
    console.log(ev, "onChangeCallback");
    const TopLeftRightBottom = [
      ev.bounds.nw.lat,
      ev.bounds.nw.lng,
      ev.bounds.se.lat,
      ev.bounds.se.lng,
    ].join(",");
    setInsideBoundingBox(TopLeftRightBottom);
  };

  const handleMapLoaded = (map)=>{
    setMapApiLoaded(true)
  }

  console.log(centerLatLngMap, "centerLatLngMap available")

  return (
    <>
      {centerLatLngMap ? (
      <GoogleMap
        defaultZoom={10}
        defaultCenter={centerLatLngMap}
        center={centerLatLngMap}
        // bootstrapURLKeys={{ key: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY }}
        onChildClick={onChildClickCallback}
        onChange={onChangeCallback}
        onGoogleApiLoaded={({map}) => handleMapLoaded(map)}
      >
        {/* {singleData && (
            <Marker key={singleData.objectID} lat={singleData._geoloc.lat} lng={singleData._geoloc.lng} show={singleData.show} place={singleData}/>
          )}
          {showToMap.name !== "" && places.map((place) => (
            // <Marker key={place.id} lat={place.geometry.location.lat} lng={place.geometry.location.lng} show={place.show} place={place}/>
            <Marker key={place.objectID} lat={place._geoloc.lat} lng={place._geoloc.lng} show={place.show} place={place}/>
          ))} */}
        {renderMarkers()}
      </GoogleMap>
      ): (
      <div className="relative h-screen">
        <GoogleMap
          defaultZoom={10}
          defaultCenter={la_center}
          onGoogleApiLoaded={({map}) => handleMapLoaded(map)}
        />
        <div className="absolute top-0 left-0 w-full h-full bg-black opacity-50"/>
        {isLoading ? (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-2xl font-bold text-white">
            {"Loading Map..."}
          </div>
        ):(
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-2xl font-bold text-white">
            {"No data"}
          </div>
        )}
      </div>
      )}
    </>
  );
}
