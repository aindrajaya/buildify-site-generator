import React, {} from 'react';
import PropTypes from 'prop-types';
import isEmpty from 'lodash.isempty';

//Component and Const
import CENTER from './la_center';
import GoogleMap from './GoogleMap';
import InfoWindowTail from "./InfoWindowTail"

// Info window Component
const InfoWindow = ({ place }) => {
  const infoWindowStyle = {
    position: 'relative',
    bottom: 150,
    left: '-45px',
    width: 220,
    backgroundColor: 'white',
    boxShadow: '0 2px 7px 1px rgba(0, 0, 0, 0.3)',
    padding: 10,
    fontSize: 14,
    zIndex: 100,
  };

  return (
    // <InfoWindowTail />
    <div style={infoWindowStyle}>
      <h1 style={{color:"black"}}>{place.name}</h1>
      <div style={{ fontSize: 16 }}>{place.name}</div>
      <div style={{ fontSize: 14 }}>
        <span style={{ color: 'grey' }}>{place.name} </span>
        {/* <span style={{ color: 'orange' }}>
          {String.fromCharCode(9733).repeat(Math.floor(place.rating))}
        </span>
        <span style={{ color: 'lightgrey' }}>
          {String.fromCharCode(9733).repeat(5 - Math.floor(place.rating))}
        </span> */}
      </div>
      <div style={{ fontSize: 14, color: 'grey' }}>{place.name}</div>
      <div style={{ fontSize: 14, color: 'grey' }}>{'$'.repeat(place.startPrice)}</div>
      {/* <div style={{ fontSize: 14, color: 'green' }}>{place.opening_hours.open_now ? 'Open' : 'Closed'}</div> */}
      {/* <div style={{ fontSize: 14 }}>
        <span style={{ color: 'grey' }}>{place.rating} </span>
        <span style={{ color: 'orange' }}>
          {String.fromCharCode(9733).repeat(Math.floor(place.rating))}
        </span>
        <span style={{ color: 'lightgrey' }}>
          {String.fromCharCode(9733).repeat(5 - Math.floor(place.rating))}
        </span>
      </div>
      <div style={{ fontSize: 14, color: 'grey' }}>{place.types[0]}</div>
      <div style={{ fontSize: 14, color: 'grey' }}>{'$'.repeat(place.price_level)}</div>
      <div style={{ fontSize: 14, color: 'green' }}>{place.opening_hours.open_now ? 'Open' : 'Closed'}</div>*/}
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
}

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
const Marker = ({ show, place }) => {
  console.log(show, "data place show")

  const markerStyle = {
    border: '1px solid white',
    borderRadius: '50%',
    height: 20,
    width: 20,
    backgroundColor: show ? 'red' : 'blue',
    cursor: 'pointer',
    zIndex: 10,
  };

  return (
    <>
      <div style={markerStyle} />
      {show && <InfoWindow place={place} />}
    </>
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

export default function MarkerInfoWindow({showToMap, singleData}) {
  console.log(showToMap, "data dari search result di market info window")
  const [places, setPlaces] = React.useState([]);
  console.log(places, "update data")

  React.useEffect(() => {
    if(!singleData){
      const updateData = showToMap && showToMap.map((get) => ({...get, show: false})) 
      setPlaces(updateData)
    } else {
      const updateData = singleData ? { ...singleData, show: false } : null;
      setPlaces(updateData)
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
          console.log(place.show, "data show")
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
          key={singleData.id}
          lat={singleData.lat}
          lng={singleData.lng}
          name={singleData.name}
          show={singleData.show} 
          place={singleData}
        />
      );
    }

    if (showToMap.length > 0) {
      // Render multiple markers
      return showToMap.map((place) => (
        <Marker key={place.objectID} lat={place._geoloc.lat} lng={place._geoloc.lng} show={place.show} place={place}/>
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
          bootstrapURLKeys={{ key: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY }}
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
