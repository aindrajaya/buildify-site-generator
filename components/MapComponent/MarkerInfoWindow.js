import React, { useState } from "react";
import PropTypes from "prop-types";
import isEmpty from "lodash.isempty";

//Component and Const
import CENTER from "./la_center";
import GoogleMap from "./GoogleMap";
import InfoWindowTail from "./InfoWindowTail";

import Location from "../../public/assets/icons/location.png";
import Image from "next/image";
import Featured1 from "../../public/assets/images/featured1.png";
import LocationCard from "../../public/assets/images/location.png";
// import "../../app/styles/styles.css"; // Import the CSS file

// Info window Component
const InfoWindow = ({ place }) => {
  const infoWindowStyle = {
    position: "relative",
    bottom: 150,
    left: "-45px",
    backgroundColor: "white",
    boxShadow: "0 2px 7px 1px rgba(0, 0, 0, 0.3)",
    padding: 10,
    fontSize: 14,
    zIndex: 100,
  };

  return (
    <div className={infoWindowStyle}>
      <div className=" w-[326px] h-[600px] flex-col justify-start items-start inline-flex">
        <div className=" self-stretch h-[244px] flex-col justify-center items-center flex">
          <div className=" self-stretch grow shrink basis-0 relative">
            <div className=" w-[326px] h-[244px] left-0 top-0 absolute bg-zinc-100 rounded-tl-xl rounded-tr-xl" />
            <Image
              className=" w-[326px] h-[244px]  absolute rounded-tl-xl rounded-tr-xl"
              src={Featured1}
              alt="Property Image"
              width={500}
              height={500}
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
              Selling
            </div>
          </div>
          <div className=" p-1 bg-white rounded-[200px] justify-start items-start inline-flex">
            <div className=" w-4 h-4 relative">
              <div className=" w-4 h-4 left-0 top-0 absolute"></div>
            </div>
          </div>
        </div>
        <div className=" self-stretch h-[136px] p-4 bg-white rounded-bl-xl rounded-br-xl flex-col justify-start items-start flex">
          <div className=" self-stretch h-[72px] flex-col justify-start items-start gap-1 flex">
            <div className=" self-stretch justify-start items-center gap-1 inline-flex">
              <div className=" grow shrink basis-0 text-gray-800 text-[16px] font-medium leading-normal">
                The Cataline House for Sale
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
                1245 E Ave Oakland
              </div>
            </div>
            <div className=" self-stretch justify-start items-center gap-2 inline-flex">
              <div className=" grow shrink basis-0 text-zinc-500 text-[14px] font-normal leading-tight">
                {place.name}
              </div>
            </div>
          </div>
          <div className=" self-stretch text-gray-800 text-[16px] font-medium leading-normal">
            From $4,350,000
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
    // photos: PropTypes.arrayOf({
    //   url: PropTypes.string
    // }),
    // photos: PropTypes.object({
    //   url: PropTypes.string,
    // }),
  }).isRequired,
};

// InfoWindow.propTypes = {
//   place: PropTypes.shape({
//     name: PropTypes.string,
//     formatted_address: PropTypes.string,
//     rating: PropTypes.number,
//     types: PropTypes.arrayOf(PropTypes.string),
//     price_level: PropTypes.number,
//     opening_hours: PropTypes.shape({
//       open_now: PropTypes.bool,
//     }),
//   }).isRequired,
// }

// Marker Component
const Marker = ({ place }) => {
  const [isHovered, setIsHovered] = useState(false);

  const markerStyle = {
    width: "200px",
    height: "200px",
    transition: "transform 0.3s",
  };

  return (
    <div
      className={markerStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Image src={Location} alt="Location Icon" width={50} />
      {isHovered && <InfoWindow place={place} />}{" "}
    </div>
  );
};

Marker.propTypes = {
  show: PropTypes.bool,
  place: PropTypes.shape({
    name: PropTypes.string,
    geographicAddress: PropTypes.string,
    startPrice: PropTypes.number,
    // photos: PropTypes.object({
    //   url: PropTypes.string,
    // }),
    // photos: PropTypes.arrayOf({
    //   url: PropTypes.string
    // }),
  }),
};

// Marker.propTypes = {
//   show: PropTypes.bool,
//   place: PropTypes.shape({
//     name: PropTypes.string,
//     rating: PropTypes.number,
//     types: PropTypes.arrayOf(PropTypes.string),
//     price_level: PropTypes.number,
//     opening_hours: PropTypes.shape({
//       open_now: PropTypes.bool,
//     }),
//   }),
// };

export default function MarkerInfoWindow({ showToMap, singleData }) {
  console.log(showToMap, "data dari search result di market info window");
  const [places, setPlaces] = React.useState([]);
  console.log(places, "update data");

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
        />
      ));
    }

    // No data to show
    return null;
  };

  return (
    <>
      {!isEmpty(places) && (
        <GoogleMap
          defaultZoom={10}
          defaultCenter={CENTER}
          bootstrapURLKeys={{
            key: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
          }}
          onChildClick={onChildClickCallback}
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
      )}
    </>
  );
}
