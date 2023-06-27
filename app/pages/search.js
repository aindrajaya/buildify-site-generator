"use client";
import React, { useState } from "react";
import Image from "next/image";
import Map from "../../public/assets/images/map.png";
import Navbar from "../components/Navbar";
import Search from "../components/Search";
import SearchList from "../components/SearchList";

function SearchPage() {
  return (
    // <div className="bg-white">
    //   <div className="fixed w-full z-10 block">
    //     <Navbar />
    //     <Search />
    //   </div>

    //   <div className="grid grid-cols-2 md:grid-cols-2 gap-8">
    //     <div className="relative right-0">
    //       <Image className="fixed w-1/2" src={Map} alt="Map" />
    //     </div>
    //     <SearchList />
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
          <SearchList />
        </div>
      </div>
    </div>
  );
}

export default SearchPage;
