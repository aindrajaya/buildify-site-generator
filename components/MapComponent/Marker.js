import React, { useState } from "react";
import { useRouter } from "next/navigation";
import PropTypes from "prop-types";

//Components
import Spinner from "../utils/Spinner";
import InfoWindow from "./InfoWindow";

const MarkerIcon = ({ colorPropsUserPreference }) => (
  <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g filter="url(#filter0_d_301_42)">
          <ellipse cx="16.595" cy="12.979" rx="12.595" ry="12.979" fill={colorPropsUserPreference} fillOpacity="0.1" shapeRendering="crispEdges"/>
          <path d="M28.69 12.979C28.69 19.8852 23.2608 25.458 16.595 25.458C9.92917 25.458 4.5 19.8852 4.5 12.979C4.5 6.07278 9.92917 0.5 16.595 0.5C23.2608 0.5 28.69 6.07278 28.69 12.979Z" stroke={colorPropsUserPreference} strokeOpacity="0.1" shapeRendering="crispEdges"/>
      </g>
      <g clipPath="url(#clip0_301_42)">
          <path d="M22.0087 11.0417C21.3794 8.1884 18.9641 6.90381 16.8425 6.90381C16.8425 6.90381 16.8425 6.90381 16.8365 6.90381C14.721 6.90381 12.2997 8.18222 11.6704 11.0355C10.9692 14.2223 12.8631 16.9211 14.5771 18.6195C15.2124 19.2495 16.0275 19.5644 16.8425 19.5644C17.6576 19.5644 18.4727 19.2495 19.102 18.6195C20.816 16.9211 22.7099 14.2284 22.0087 11.0417ZM16.8425 14.1358C15.7997 14.1358 14.9547 13.265 14.9547 12.1904C14.9547 11.1158 15.7997 10.245 16.8425 10.245C17.8854 10.245 18.7304 11.1158 18.7304 12.1904C18.7304 13.265 17.8854 14.1358 16.8425 14.1358Z" fill={colorPropsUserPreference}/>
      </g>
      <defs>
          <filter id="filter0_d_301_42" x="2.38419e-07" y="0" width="33.19" height="33.958" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feFlood floodOpacity="0" result="BackgroundImageFix"/>
              <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
              <feOffset dy="4"/>
              <feGaussianBlur stdDeviation="2"/>
              <feComposite in2="hardAlpha" operator="out"/>
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
              <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_301_42"/>
              <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_301_42" result="shape"/>
          </filter>
          <clipPath id="clip0_301_42">
              <rect width="14.3836" height="14.8222" fill="white" transform="translate(9.65072 5.823)"/>
          </clipPath>
      </defs>
  </svg>
);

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
        <div key={place.objectID}>
          {place.objectID !== undefined ? (
            router.push(`/pages/listings/${place.objectID}`)
          ) : (
            <Spinner />
          )}
        </div>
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
        <MarkerIcon colorPropsUserPreference="#236afe"/>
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

export default Marker;