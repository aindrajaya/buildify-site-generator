"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Map from "../../public/assets/images/map.png";
import Navbar from "../../components/Navbar";
import FilterComponent from "../../components/FilterComponent";
import SearchList from "../../components/SearchList";
import rawData from "../../rawData";
import MarkerInfoWindow from "../../components/MapComponent/MarkerInfoWindow";
// import MarkerInfoWindow from "../../components/MapComponent/CobaMarkerWithMap";

export default function SearchPage({ query, filters }) {
  /**
   * page
   * pages
   * perPage
   * results
   * total
   */
  const [buildings, setBuildings] = useState({
    page: 0,
    pages: 0,
    perPage: 0,
    results: [
      {
        objectID: "",
        coverPhoto: {
          url: "",
        },
        name: "",
        geographicAddress: "",
        startPrice: 0,
        region: "",
        state: "",
      },
    ],
    total: 0,
  });
  /**
   * results
   *  geographicAddress
   *  _geoloc
   *    lat
   *    lng
   *  logo
   *    url
   *  objectID
   *  name
   *  photos []
   *   url
   *  listingId
   *  startPrice
   *  amenities
   */
  // const [resultToMap, setResultToMap] = useState({
  //   geographicAddress: "",
  //   _geoloc: {
  //     lat: 0,
  //     lng: 0,
  //   },
  //   logo:{
  //     url: "",
  //   },
  //   objectID: "",
  //   name: "",
  //   photos: [{
  //     url: "",
  //   }],
  //   listingId:"",
  //   startPrice: 0,
  //   amenities: []
  // })
  const [resultToMap, setResultToMap] = useState();
  const [getError, setGetError] = useState();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const getData = async () => {
      try {
        let res;
        if (query !== "trending-listings" || "featured-listings") res = await fetch(`http://localhost:3000/api/buildings/search?paramsQuery=${query}`);
        if (query === "featured-listings") res = await fetch(`http://localhost:3000/api/listings/featured`);
        if (query === "trending-listings") res = await fetch(`http://localhost:3000/api/listings/trending`);
        if(filters) res = await fetch(`http://localhost:3000/api/buildings/filters?a=${filters.sellingStatus}&b=${filters.minBeds}&c=${filters.mindBaths}&d=${filters.startPrice}&e=${filters.endPrice}`);

        // if(query !== "trending-listings" || "featured-listings" && filters==="No Data") res = await fetch(`https://buildify-site-generator.vercel.app/api/buildings/search?paramsQuery=${query}`);
        // if(query === "featured-listings" && filters==="No Data") res = await fetch(`https://buildify-site-generator.vercel.app/api/listings/featured`);
        // if(query === "trending-listings" && filters==="No Data") res = await fetch(`https://buildify-site-generator.vercel.app/api/listings/trending`);
        // if(filters) res = await fetch(`https://buildify-site-generator.vercel.app/api/buildings/filters?a=${filters.sellingStatus}&b=${filters.minBeds}&c=${filters.mindBaths}&d=${filters.startPrice}&e=${filters.endPrice}`);
        // const res = await fetch(`http://localhost:3000/api/buildings/search?paramsQuery=${query}`);
        // const res = await fetch(`https://buildify-site-generator.vercel.app/api/buildings/search?paramsQuery=${query}`);
        const data = await res.json();
        console.log(data, "get with query");
        // if(data.error) setGetError(data.error)
        setBuildings(data);
        setResultToMap(data.results);
        setIsLoading(false);
      } catch (error) {
        console.error(error);
      }
    };
    // setIsLoading(true)
    getData();
    // setBuildings(rawData)
  }, [filters, query]);

  return (
    <div className="bg-white flex flex-col">
      <div className="sticky top-0 z-10">
        <Navbar />
      </div>
      <div className="sticky top-16 z-10">
        <FilterComponent />
      </div>

      <div className="flex flex-wrap">
        {/* <MapLayer /> */}
        <div className="relative w-full lg:w-1/2">
          <div className="sticky top-0 overflow-hidden h-[100vh]">
            {/* <Image className="w-full object-cover" src={Map} alt="Map" /> */}
            <MarkerInfoWindow showToMap={resultToMap || []} />
          </div>
        </div>
        <div className="overflow-y-auto w-full lg:w-1/2">
          <SearchList
            buildings={buildings}
            error={getError}
            isLoading={isLoading}
            setIsLoading={setIsLoading}
          />
        </div>
      </div>
    </div>
  );
}
