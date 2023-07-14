"use client";
import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Map from "../../public/assets/images/map.png";
import Navbar from "../../components/Navbar";
import FilterComponent from "../../components/FilterComponent";
import SearchList from "../../components/SearchList";
import rawData from "../../rawData";
import { useRouter, useSearchParams } from "next/navigation";
import MarkerInfoWindow from "../../components/MapComponent/MarkerInfoWindow";
// import MarkerInfoWindow from "../../components/MapComponent/CobaMarkerWithMap";
import {
  mapBuildingsForSearchLists,
  filterQueryToString,
} from "@/utils/converter";
import CENTER from "@/components/MapComponent/la_center";

export default function SearchPage() {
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
    results: mapBuildingsForSearchLists([]),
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
  const router = useRouter();
  const [resultToMap, setResultToMap] = useState();
  const [getError, setGetError] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const [insideBoundingBox, setInsideBoundingBox] = useState("");
  const [centerLatLngMap, setCenterLatLngMap] = useState("");
  const [mapApiLoaded, setMapApiLoaded] = useState(false);
  const [filters, setFilters] = useState({
    minBeds: 0,
    minBaths: 0,
    startPrice: 0,
    endPrice: 0,
    sellingStatus: "",
    type: [],
    moveInDate: 0,
  });
  const [filterQuery, setFilterQuery] = useState("");
  const searchParams = useSearchParams();
  const query = searchParams.get("searchQuery") ?? "";
  const previousLoadData = useRef({
    query: "-",
    filter: "-",
    insideBoundingBox: "-",
  });

  const newFilterQueryCallback = (params = {}) => {
    console.log("newFilterQueryCallback", params);
    let oldFilters = filters;

    if (params?.clear) {
      oldFilters.minBeds = 0;
      oldFilters.minBaths = 0;
      oldFilters.startPrice = 0;
      oldFilters.endPrice = 0;
      oldFilters.sellingStatus = "";
      oldFilters.type = [];
      oldFilters.moveInDate = 0;
      const url = `/pages/search-page`;
      router.push(url);
    }

    if (params?.resetInsideBoundingBox) {
      setInsideBoundingBox("");
    }

    if (params?.query) {
      const url = `/pages/search-page?${params.query}`;
      router.push(url);
    }

    if (params?.type) {
      //+Condos + or -Condos
      let type = oldFilters.type || [];
      const symbol = params.type.charAt(0);
      const newStr = params.type.slice(1);
      if (symbol == "+" && type.indexOf(newStr) === -1) {
        type.push(newStr);
      } else if (symbol == "-" && type.indexOf(newStr) !== -1) {
        // type = type.filter((item) => item !== newStr);
        type.splice(type.indexOf(newStr), 1);
      }
      oldFilters.type = type;
    }

    if (params?.minPrice) {
      oldFilters.startPrice = params.minPrice;
    }

    if (params?.maxPrice) {
      oldFilters.endPrice = params.maxPrice;
    }

    if (params?.bed) {
      const symbol = params.bed.charAt(0);
      if (symbol === "-") {
        oldFilters.minBeds = 0;
      } else {
        oldFilters.minBeds = params.bed;
      }
    }

    if (params?.bath) {
      const symbol = params.bath.charAt(0);
      if (symbol === "-") {
        oldFilters.minBaths = 0;
      } else {
        oldFilters.minBaths = params.bath;
      }
    }

    if (params?.sellingStatus) {
      const symbol = params.sellingStatus.charAt(0);
      const newStr = params.sellingStatus.slice(1);
      if (
        symbol === "+" &&
        (typeof oldFilters.sellingStatus === "undefined" ||
          oldFilters.sellingStatus !== newStr)
      ) {
        oldFilters.sellingStatus = newStr;
      } else if (symbol === "-" && oldFilters?.sellingStatus === newStr) {
        delete oldFilters.sellingStatus;
      }
    }

    if (params?.moveInDate) {
      const symbol = params.moveInDate.charAt(0);
      if (symbol == "-") {
        oldFilters.moveInDate = 0;
      } else {
        oldFilters.moveInDate = params.moveInDate;
      }
    }
    setFilters(oldFilters);
    console.log("newFilterQueryCallback", filters);
    setFilterQuery(filterQueryToString(filters));
    console.log("filterQuery", filterQueryToString(filters));
  };

  useEffect(() => {
    const getData = async (ev = "") => {
      setIsLoading(true);
      console.log(
        `getData async: ${ev}`,
        insideBoundingBox,
        centerLatLngMap,
        filterQuery
      );
      try {
        let full_url;
        const baseUrl = "http://localhost:3000";
        // const baseUrl = "https://buildify-site-generator.vercel.app";
        if (query !== "trending-listings" || query !== "featured-listings") {
          full_url = `${baseUrl}/api/buildings/search?paramsQuery=${query}&insideBoundingBox=${insideBoundingBox}&${filterQuery}`;
        }
        if (query === "featured-listings")
          full_url = `${baseUrl}/api/listings/featured`;
        if (query === "trending-listings")
          full_url = `${baseUrl}/api/listings/trending`;
        // if (filters)
        //   res = await fetch(
        //     `${baseUrl}/api/buildings/filters?a=${filters.sellingStatus}&b=${filters.minBeds}&c=${filters.minBaths}&d=${filters.startPrice}&e=${filters.endPrice}`
        //   );

        const res = await fetch(full_url);
        const data = await res.json();
        //First call after search from homepage
        if (data.results?.length > 0 && insideBoundingBox == "") {
          setCenterLatLngMap([
            data.results[0]._geoloc.lat,
            data.results[0]._geoloc.lng,
          ]);
        }
        console.log(data, "get with query");
        // if(data.error) setGetError(data.error)
        setBuildings(data);
        setResultToMap(data.results);
        setIsLoading(false);
      } catch (error) {
        console.error(error);
      }
    };

    //Check if filterQueryh and query have changed
    if (
      filterQuery !== previousLoadData.current.filter ||
      query !== previousLoadData.current.query ||
      insideBoundingBox !== previousLoadData.current.insideBoundingBox
    ) {
      //Update the previous values
      console.log({
        filter: filterQuery !== previousLoadData.current.filter,
        query: query !== previousLoadData.current.query,
        insideBoundingBox:
          insideBoundingBox !== previousLoadData.current.insideBoundingBox,
      });
      previousLoadData.current = {
        query: query,
        filter: filterQuery,
        insideBoundingBox: insideBoundingBox,
      };

      if (!centerLatLngMap) {
        setCenterLatLngMap([CENTER[0], CENTER[1]]);
        getData("empty centerLatLngMap");
      } else if (mapApiLoaded) {
        getData("map api has loaded");
      }
    }
  }, [
    insideBoundingBox,
    centerLatLngMap,
    searchParams,
    filterQuery,
    mapApiLoaded,
    query,
  ]);

  return (
    <div className="bg-white flex flex-col">
      <div className="sticky top-0 z-10">
        <Navbar />
      </div>
      <div className="sticky top-16 z-10">
        <FilterComponent newFilterQueryCallback={newFilterQueryCallback} />
      </div>

      <div className="flex flex-wrap">
        {/* <MapLayer /> */}
        <div className="relative w-full lg:w-1/2">
          <div className="sticky top-0 overflow-hidden h-[100vh]">
            {/* <Image className="w-full object-cover" src={Map} alt="Map" /> */}
            <MarkerInfoWindow
              showToMap={resultToMap || []}
              setInsideBoundingBox={setInsideBoundingBox}
              centerLatLngMap={centerLatLngMap}
              setMapApiLoaded={setMapApiLoaded}
              isParentLoading={isLoading}
            />
          </div>
        </div>
        <div className="overflow-y-auto w-full lg:w-1/2">
          <SearchList
            buildings={buildings}
            error={getError}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  );
}
