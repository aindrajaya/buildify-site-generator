"use client";
import React from "react";
import Navbar from "../components/Navbar";
import Search from "../components/Search";
import Main from "../components/Main";

function SearchPage() {
  return (
    <div className="bg-white">
      <Navbar />
      <Search />
      <Main />
    </div>
  );
}

export default SearchPage;
