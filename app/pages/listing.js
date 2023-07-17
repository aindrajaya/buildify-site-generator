"use client";
import React, { useState, useEffect, use } from "react";
import Image from "next/image";
import Navbar from "../../components/Navbar";
import FilterComponent from "../../components/FilterComponent";
import Listing from "../../components/Listing";
import Map from "../../public/assets/images/map.png";
import MarkerInfoWindow from "@/components/MapComponent/MarkerInfoWindow";
import SingleMap from "@/components/MapComponent/SingleMapWithMarker";

function ListingPage({ id }) {
  /**
   * Issues
   * 1. Has an issue that the map point is not in the right place when clicked list of building
   * 2. the data lat, lng not in the right position
   */

  console.log(id, "data from listing page");
  let dataIdNew = id;
  // const baseUrl = "http://localhost:3000";
  const baseUrl = "https://buildify-site-generator.vercel.app"
  const [isLoading, setIsLoading] = useState(false);
  const [isMobile, setIsMobile] = useState(false)
  const [centerLatLngMap, setCenterLatLngMap] = useState([]);
  const [dataFromServer, setDataFromServer] = useState({
    region: "",
    name: "",
    coverPhoto: {
      url: "",
    },
    geographicAddress: "",
    startPrice: 0,
    summary: "",
    type: "",
    ccOrMaintFee: 0,
    completionDate: "",
    parkingCost: 0,
    amenities: [],
    _geoloc: {
      lat: 0,
      lng: 0,
    },
  });

  // console.log(dataFromServer, "get data from server to send in map")

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setIsMobile(true);
      } else {
        setIsMobile(false);
      }
    };
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  });

  useEffect(() => {
    setIsLoading(true);
    async function fetchData() {
      try {
        const response = await fetch(
          `${baseUrl}/api/buildings/detailbuilding?id=${dataIdNew}`
        );
        const data = await response.json();
        setDataFromServer(data);
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }
    fetchData();
  }, [dataIdNew]);

  useEffect(() => {
    setCenterLatLngMap([dataFromServer._geoloc?.lat, dataFromServer._geoloc?.lng]);
  }, [dataFromServer._geoloc?.lat, dataFromServer._geoloc?.lng])

  const dataToArray = [dataFromServer]

  return (
    <div className="bg-white flex flex-col">
      <div className="sticky top-0 z-10">
        <Navbar />
      </div>
      <div className="sticky top-16 z-10">
        <FilterComponent />
      </div>

      <div className="flex flex-wrap">
        {!isMobile && (
          <div className="relative w-full lg:w-1/2">
            <div className="sticky top-16 overflow-hidden h-[100vh]">
              {/* <Image className="w-full object-cover" src={Map} alt="Map" /> */}
              {/* <MarkerInfoWindow
                showToMap={dataFromServer || []}
                singleData={dataFromServer}
              /> */}
              <SingleMap 
                place={dataToArray || []}
                centerLatLngMap={centerLatLngMap}
              />
            </div>
          </div>
        )}
        
        <div className="overflow-y-auto w-full lg:w-1/2">
          <Listing id={id} singleData={dataFromServer} />
        </div>
      </div>
    </div>
  );
}

export default ListingPage;
