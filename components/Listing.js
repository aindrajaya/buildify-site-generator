"use client";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import Map from "../public/assets/images/map.png";
import House1 from "../public/assets/images/house1.png";
import House2 from "../public/assets/images/house2.png";
import House3 from "../public/assets/images/house3.png";
import House4 from "../public/assets/images/house4.png";
import embedLogo from "../public/assets/icons/embedly.svg";
import layer2logo from "../public/assets/icons/Layer2.svg";
import ListingDetails from "./ListingDetails";

const Listing = ({ id, singleData }) => {
  // console.log(id, "data from listing component")

  const [dropdownNewListingOpen, setDropdownNewListingOpen] = useState(false);
  const toggleDropdownNewListing = () => {
    setDropdownNewListingOpen(!dropdownNewListingOpen);
  };

  return (
    <div>
      <ListingDetails data={id} singleData={singleData}/>

      {/* <nav aria-label="Page navigation example">
        <ul className="flex justify-center items-center my-5">
          <li>
            <a
              href="#"
              className="block px-3 py-2 mx-2 rounded-lg ml-0 leading-tight text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
            >
              <span className="sr-only">Previous</span>
              <svg
                aria-hidden="true"
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                  clipRule="evenodd"
                ></path>
              </svg>
            </a>
          </li>
          <li>
            <a
              href="#"
              className="px-3 py-2 mx-2 rounded-lg leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
            >
              1
            </a>
          </li>
          <li>
            <a
              href="#"
              className="px-3 py-2 mx-2 rounded-lg leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
            >
              2
            </a>
          </li>
          <li>
            <a
              href="#"
              aria-current="page"
              className="z-10 px-3 py-2 mx-2 rounded-lg leading-tight text-blue-600 border border-blue-300 bg-blue-50 hover:bg-blue-100 hover:text-blue-700 dark:border-gray-700 dark:bg-gray-700 dark:text-white"
            >
              3
            </a>
          </li>

          <li>
            <a
              href="#"
              className="px-3 py-2 mx-2 rounded-lg leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
            >
              ...
            </a>
          </li>
          <li>
            <a
              href="#"
              className="px-3 py-2 mx-2 rounded-lg leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
            >
              6
            </a>
          </li>
          <li>
            <a
              href="#"
              className="block px-3 py-2 mx-2 rounded-lg mr-0 leading-tight text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
            >
              <span className="sr-only">Next</span>
              <svg
                aria-hidden="true"
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                  clipRule="evenodd"
                ></path>
              </svg>
            </a>
          </li>
        </ul>
      </nav> */}

      <div className="w-full max-w-full bg-blue-600">
        <div className="border border-zinc-400 flex flex-col md:flex-row justify-between items-start gap-6 p-4 md:p-8">
          <div className="w-full md:w-[442px] flex flex-col justify-start items-start gap-2">
            <div className="w-[100%] h-[100%] flex justify-start items-center">
              <div className="w-8 h-8 relative">
                <div className="w-8 h-8 left-0 top-[0.80px] absolute">
                  <div className="w-[17.45px] h-4 left-[7.27px] top-[8.80px] absolute">
                    <Image src={embedLogo} alt="Map" />
                  </div>
                </div>
              </div>
              <div className="text-center text-white text-lg font-semibold leading-tight">
                Buildify
              </div>
            </div>
            <div className="self-stretch text-gray-200 text-sm font-normal leading-tight">
              A Division of Century 21 Empire Realty Inc.#205 - 1460 The
              Queensway, Toronto
            </div>
          </div>
          <div className="flex-grow flex-shrink-0 flex-basis-0 flex flex-col justify-start items-start gap-2">
            <div className="self-stretch text-white text-xl font-medium leading-7">
              Contact
            </div>
            <div className="self-stretch h-[44px] flex flex-col justify-start items-start gap-1">
              <div className="self-stretch text-gray-200 text-sm font-normal leading-tight">
                sales@agencyemail.com
              </div>
              <div className="self-stretch text-gray-200 text-sm font-normal leading-tight">
                (647) 370-3600
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-start items-start gap-5 p-4 md:p-8">
          <div className="flex flex-col justify-start items-start gap-2">
            <div className="justify-start items-center gap-2 flex">
              <div className="text-center text-white text-xl font-medium leading-7">
                Powered by
              </div>
              <div className="w-[98.97px] h-6 relative">
                <Image src={layer2logo} alt="Map" />
              </div>
            </div>
            <div className="text-center text-gray-200 text-sm font-normal leading-none">
              marketing for new homes and condos
            </div>
          </div>
          <div className="text-gray-200 text-sm font-normal leading-tight">
            Terms of Use & Privacy
          </div>
          <div className="self-stretch text-gray-200 text-sm font-normal leading-tight">
            * Prices, specifications, sizes, floorplan, keyplate & occupancy are
            subject to change without notice. Maintenance & taxes are
            estimations only and are finalized on condominium registration. All
            dimensions are approximate and subject to normal construction
            variances. Dimensions may exceed the useable floor area. Actual
            usable floor space may vary from the stated floor area.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Listing;
