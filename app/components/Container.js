import Image from "next/image";
import React from "react";
import Hero from "./Hero";
import OurFeatured from "./OurFeatured";
import TrendListing from "./TrendListing";
import ComingSoon from "./ComingSoon";
import Lead from "./Lead";
import City from "./City";
import Builder from "./Builder";
import Form from "./Form";
import Locations from "./Locations";
import Footer from "./Footer";

function Container() {
  return (
    <div>
      <div className="Container w-[1440px] h-[5316px] flex-col justify-start items-start inline-flex">
        <Hero />
        <OurFeatured />
        <TrendListing />
        <ComingSoon />
        <Lead />
        <City />
        <Builder />
        <Form />
        <Locations />
        <Footer />
      </div>
    </div>
  );
}

export default Container;
