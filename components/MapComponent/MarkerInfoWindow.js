import React, { useState } from "react";

//Components
import GoogleMap from "./GoogleMap";
import Marker from "./Marker";

export default function MarkerInfoWindow({
  showToMap,
  singleData,
  setInsideBoundingBox,
  centerLatLngMap,
  setMapApiLoaded,
  isParentLoading
}) {
  // console.log(setInsideBoundingBox, centerLatLngMap, "data dari search result di market info window");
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
        showToMap.length !== 0 && showToMap?.map((get) => ({ ...get, show: false }));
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

    if (places?.length > 0) {
      // Render multiple markers
      return places.map((place) => (
        <Marker
          key={place.objectID}
          lat={place._geoloc?.lat}
          lng={place._geoloc?.lng}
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

  console.log(showToMap, "singledata yang terkirim")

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
          { places?.length != 0 ? renderMarkers() : '' }
        </GoogleMap>
      ) : ''}
      { isParentLoading ? (
        <div className="absolute top-0 left-0 w-full h-full bg-black opacity-75">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-2xl font-bold text-white">
            {"Loading Map..."}
          </div>  
        </div>
        ): ( places?.length == 0? (
            <div className="absolute top-0 left-0 w-full h-full bg-black opacity-75">
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-2xl font-bold text-white">
                {"No data"}
              </div>
            </div>
          ) : ''
      )}
    </>
  );
}
