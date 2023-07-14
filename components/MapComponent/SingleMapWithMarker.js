import React, { useState, useEffect } from 'react';
//Component and Const
import GoogleMap from "./GoogleMap";
import {Marker} from "./MarkerInfoWindow";

export default function SingleMap({ place, centerLatLngMap}) {
  // console.log(centerLatLngMap, "place from single map")
  const [mapApiLoaded, setMapApiLoaded] = useState(false);
  const [mapDimensions, setMapDimensions] = useState({ width: 0, height: 0 });

  const handleMapResize = () => {
    const mapElement = document.getElementById("google-map"); // Replace "google-map" with the actual ID of the map element
    if (mapElement) {
      const { width, height } = mapElement.getBoundingClientRect();
      setMapDimensions({ width, height });
    }
  };

  const handleMapLoaded = () => {
    setMapApiLoaded(true);
  }

  React.useEffect(() => {
    handleMapResize();
    window.addEventListener("resize", handleMapResize);
    return () => {
      window.removeEventListener("resize", handleMapResize);
    };
  }, []);

  return (
    <div style={{ height: '100%', width: '100%' }}>
      <GoogleMap
        defaultZoom={10}
        defaultCenter={centerLatLngMap}
        center={centerLatLngMap}
        onGoogleApiLoaded={() => handleMapLoaded()}
      >
       {mapApiLoaded && (
          <Marker
            key={place?.objectID}
            lat={place._geoloc?.lat}
            lng={place._geoloc?.lng}
            show={true}
            place={place}
            mapDimensions={mapDimensions}
          />
        )}
      </GoogleMap>
    </div>
  );
}
