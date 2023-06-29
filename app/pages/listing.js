"use client";
import React from "react";
import Image from "next/image";
import Navbar from "../../components/Navbar";
import Search from "../../components/Search";
import Listing from "../../components/Listing";
import Map from "../../public/assets/images/map.png";

function ListingPage({id}) {
  // console.log(id, "data from listing page")

  return (
    <div className="bg-white flex flex-col">
      <div className="relative w-full z-10 block">
        <Navbar />
        <Search />
      </div>

      <div className="flex flex-wrap">
        <div className="relative w-full lg:w-1/2">
          <div className="sticky top-0 overflow-hidden">
            <Image className="w-full object-cover" src={Map} alt="Map" />
          </div>
        </div>
        <div className="overflow-y-auto w-full lg:w-1/2">
          <Listing id={id}/>
        </div>
      </div>
    </div>
  );
}

export default ListingPage;
