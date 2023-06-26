"use client";
import React from "react";
import Navbar from "../components/Navbar";
import Search from "../components/Search";
import Listing from "../components/Listing";

function ListingPage() {
  return (
    <div className="bg-white">
      <Navbar />
      <Search />
      <Listing />
    </div>
  );
}

export default ListingPage;
