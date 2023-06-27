"use client";
import React from "react";
import Image from "next/image";
import Navbar from "../components/Navbar";
import Search from "../components/Search";
import Listing from "../components/Listing";
import Map from "../../public/assets/images/map.png";

function ListingPage() {
  return (
    // <div className="bg-white">
    //   <Navbar />
    //   <Search />
    //   <div className="grid grid-cols-2 md:grid-cols-2 gap-8 pb-8 px-8">
    //     <Image src={Map} alt="Map" />
    //     <Listing />
    //   </div>
    // </div>
    <div className="bg-white flex flex-col">
      <div className="relative w-full z-10 block">
        <Navbar />
        <Search />
      </div>

      <div className="flex md: flex-col">
        {/* <MapLayer /> */}
        <div className="relative flex-1">
          <div className="sticky top-0 overflow-hidden">
            <Image className="w-full object-cover" src={Map} alt="Map" />
          </div>
        </div>
        <div className="overflow-y-auto flex-1 md: mt-6">
          <Listing />
        </div>
      </div>
    </div>
  );
}

export default ListingPage;
