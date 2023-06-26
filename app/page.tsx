"use client";
import SearchPage from "./pages/search";
import ListingPage from "./pages/listing";
import Homepage from "./pages/homepage";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useState } from "react";

export default function Home() {
  const [changePage, setChangePage] = useState(true);

  const toggleClicked = () => {
    setChangePage(!changePage);
  };

  const DynamicButton = dynamic(() =>
    import("react").then((React) => {
      const Button = () => (
        <button className="w-full" onClick={toggleClicked}>
          Click this button to another Page
        </button>
      );
      return Button;
    })
  );

  return (
    <>
      {/* <DynamicButton/>
      {changePage ? (
        <SearchPage />
      ) : (
        <ListingPage />
      )} */}
      <Homepage />
    </>
  );
}
