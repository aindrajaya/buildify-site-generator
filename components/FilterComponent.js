"use client";
import React, { useEffect, useState } from "react";
import SearchBox from "./SearchBox";

const FilterComponent = () => {
  const [isMobile, setIsMobile] = useState(true);
  const [dropdownCityOpen, setDropdownCityOpen] = useState(false);
  const [dropdownTypeOpen, setDropdownTypeOpen] = useState(false);
  const [dropdownStatusOpen, setDropdownStatusOpen] = useState(false);
  const [dropdownBandBOPen, setDropdownBandBOPen] = useState(false);
  const [dropdownPriceOpen, setDropdownPriceOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [filteredResults, setFilteredResults] = useState([]);

  // Function to handle search query change
  const handleSearchQueryChange = (event) => {
    setSearchQuery(event.target.value);
    filterResults(event.target.value);
  };

  // Function to filter results based on search query
  const filterResults = (query) => {
    // Implement your filtering logic here
    // You can use the query and selected filters to filter the data
    // For example, you can filter the data based on city, type, status, or price
    // Update the filteredResults state with the filtered data
    const filteredData = setFilteredResults(filteredData); // Your filtering logic here;
  };

  const toggleDropdownCity = () => {
    setDropdownCityOpen(!dropdownCityOpen);
  };

  const toggleDropdownType = () => {
    setDropdownTypeOpen(!dropdownTypeOpen);
  };

  const toggleDropdownStatus = () => {
    setDropdownStatusOpen(!dropdownStatusOpen);
  };

  const toggleDropdownBandB = () => {
    setDropdownBandBOPen(!dropdownBandBOPen);
  }

  const toggleDropdownPrice = () => {
    setDropdownPriceOpen(!dropdownPriceOpen);
  };

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div>
      <nav className="bg-white border-gray-200 dark:bg-gray-900 dark:border-gray-700">
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
          <SearchBox />

          <div
            className={`flex md:flex-row md:order-2 ${
              isMobile ? "hidden" : "flex"
            }`}
          >
            <button
              type="button"
              className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 text-center mr-3 md:mr-0 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              Get VIP Access
            </button>
            <button
              data-collapse-toggle="navbar-sticky"
              type="button"
              className="inline-flex items-center p-2 text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
              aria-controls="navbar-sticky"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className="w-6 h-6"
                aria-hidden="true"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                  clipRule="evenodd"
                ></path>
              </svg>
            </button>
          </div>

          <button
            data-collapse-toggle="navbar-dropdown"
            type="button"
            className="inline-flex items-center p-2 ml-3 text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
            aria-controls="navbar-dropdown"
            aria-expanded="false"
          >
            <span className="sr-only">Open main menu</span>
            <svg
              className="w-6 h-6"
              aria-hidden="true"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                clipRule="evenodd"
              ></path>
            </svg>
          </button>
          <div
            className="hidden w-full md:block md:w-auto"
            id="navbar-dropdown"
          >
            <ul className="flex flex-col font-medium p-4 md:p-0 mt-4 mr-8 border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-4 md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
              <li className="relative">
                <button
                  id="dropdownNavbarLink"
                  data-dropdown-toggle="dropdownNavbar"
                  className="md:px-3 md:py-2 rounded-lg border-solid border-2 border-gray-200 flex items-center justify-between w-full text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent  md:hover:text-blue-700 md:p-0 md:w-auto dark:text-white md:dark:hover:text-blue-500 dark:focus:text-white dark:border-gray-700 dark:hover:bg-gray-700 md:dark:hover:bg-transparent"
                  onClick={toggleDropdownCity}
                  aria-expanded={dropdownCityOpen ? "true" : "false"}
                >
                  City{" "}
                  <svg
                    className="w-5 h-5 ml-1"
                    aria-hidden="true"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    ></path>
                  </svg>
                </button>
                {dropdownCityOpen && (
                  <div
                    id="dropdownNavbar"
                    className="z-10 absolute mt-2 w-[452px] h-[216px] p-2 bg-white rounded-lg shadow border border-neutral-100 justify-start items-start gap-2 inline-flex"
                  >
                    <div className="w-[140px] p-[0px] bg-white flex-col justify-start items-start inline-flex">
                      <div className="self-stretch h-10 px-2 py-[12px] rounded-lg justify-start items-center gap-2 inline-flex">
                        <div className="text-zinc-500 text-[14px] font-normal leading-tight">
                          Idaho
                        </div>
                      </div>
                      <div className="self-stretch h-10 px-2 py-[12px] bg-neutral-100 rounded-lg justify-start items-center gap-2 inline-flex">
                        <div className="text-zinc-500 text-[14px] font-normal leading-tight">
                          Arkansas
                        </div>
                      </div>
                      <div className="self-stretch h-10 px-2 py-[12px] rounded-lg justify-start items-center gap-2 inline-flex">
                        <div className="text-zinc-500 text-[14px] font-normal leading-tight">
                          Alaska
                        </div>
                      </div>
                      <div className="self-stretch h-10 px-2 py-[12px] rounded-lg justify-start items-center gap-2 inline-flex">
                        <div className="text-zinc-500 text-[14px] font-normal leading-tight">
                          Connecticut
                        </div>
                      </div>
                      <div className="self-stretch h-10 px-2 py-[12px] rounded-lg justify-start items-center gap-2 inline-flex">
                        <div className="text-zinc-500 text-[14px] font-normal leading-tight">
                          Florida
                        </div>
                      </div>
                    </div>
                    <div className="w-[140px] p-[0px] bg-white flex-col justify-start items-start inline-flex">
                      <div className="self-stretch h-10 px-2 py-[12px] rounded-lg justify-start items-center gap-2 inline-flex">
                        <div className="text-zinc-500 text-[14px] font-normal leading-tight">
                          Alabama
                        </div>
                      </div>
                      <div className="self-stretch h-10 px-2 py-[12px] rounded-lg justify-start items-center gap-2 inline-flex">
                        <div className="text-zinc-500 text-[14px] font-normal leading-tight">
                          Indiana
                        </div>
                      </div>
                      <div className="self-stretch h-10 px-2 py-[12px] rounded-lg justify-start items-center gap-2 inline-flex">
                        <div className="text-zinc-500 text-[14px] font-normal leading-tight">
                          Utah
                        </div>
                      </div>
                      <div className="self-stretch h-10 px-2 py-[12px] rounded-lg justify-start items-center gap-2 inline-flex">
                        <div className="text-zinc-500 text-[14px] font-normal leading-tight">
                          Delaware
                        </div>
                      </div>
                      <div className="self-stretch h-10 px-2 py-[12px] rounded-lg justify-start items-center gap-2 inline-flex">
                        <div className="text-zinc-500 text-[14px] font-normal leading-tight">
                          Arizona
                        </div>
                      </div>
                    </div>
                    <div className="w-[140px] p-[0px] bg-white flex-col justify-start items-start inline-flex">
                      <div className="self-stretch h-10 px-2 py-[12px] rounded-lg justify-start items-center gap-2 inline-flex">
                        <div className="text-zinc-500 text-[14px] font-normal leading-tight">
                          Colorado
                        </div>
                      </div>
                      <div className="self-stretch h-10 px-2 py-[12px] rounded-lg justify-start items-center gap-2 inline-flex">
                        <div className="text-zinc-500 text-[14px] font-normal leading-tight">
                          Illinois
                        </div>
                      </div>
                      <div className="self-stretch h-10 px-2 py-[12px] rounded-lg justify-start items-center gap-2 inline-flex">
                        <div className="text-zinc-500 text-[14px] font-normal leading-tight">
                          Hawaii
                        </div>
                      </div>
                      <div className="self-stretch h-10 px-2 py-[12px] rounded-lg justify-start items-center gap-2 inline-flex">
                        <div className="text-zinc-500 text-[14px] font-normal leading-tight">
                          California
                        </div>
                      </div>
                      <div className="self-stretch h-10 px-2 py-[12px] rounded-lg justify-start items-center gap-2 inline-flex">
                        <div className="text-zinc-500 text-[14px] font-normal leading-tight">
                          Idaho
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </li>
              <li className="relative">
                <button
                  id="dropdownNavbarLink"
                  data-dropdown-toggle="dropdownNavbar"
                  className="md:px-3 md:py-2 rounded-lg border-solid border-2 border-gray-200 flex items-center justify-between w-full text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent  md:hover:text-blue-700 md:p-0 md:w-auto dark:text-white md:dark:hover:text-blue-500 dark:focus:text-white dark:border-gray-700 dark:hover:bg-gray-700 md:dark:hover:bg-transparent"
                  onClick={toggleDropdownType}
                  aria-expanded={toggleDropdownType ? "true" : "false"}
                >
                  Type{" "}
                  <svg
                    className="w-5 h-5 ml-1"
                    aria-hidden="true"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    ></path>
                  </svg>
                </button>
                {dropdownTypeOpen && (
                  <div
                    id="dropdownNavbar"
                    className="z-10 absolute mt-2 w-44 font-normal bg-white divide-y divide-gray-100 rounded-lg shadow dark:bg-gray-700 dark:divide-gray-600"
                  >
                    <ul
                      className="py-2 text-sm text-gray-700 dark:text-gray-400"
                      aria-labelledby="dropdownNavbarLink"
                    >
                      <li>
                        <a
                          href="#"
                          className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                        >
                          Condo
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                        >
                          Townhouse
                        </a>
                      </li>
                    </ul>
                  </div>
                )}
              </li>
              <li className="relative">
                <button
                  id="dropdownNavbarLink"
                  data-dropdown-toggle="dropdownNavbar"
                  className="md:px-3 md:py-2 rounded-lg border-solid border-2 border-gray-200 flex items-center justify-between w-full text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent  md:hover:text-blue-700 md:p-0 md:w-auto dark:text-white md:dark:hover:text-blue-500 dark:focus:text-white dark:border-gray-700 dark:hover:bg-gray-700 md:dark:hover:bg-transparent"
                  onClick={toggleDropdownStatus}
                  aria-expanded={toggleDropdownStatus ? "true" : "false"}
                >
                  Status{" "}
                  <svg
                    className="w-5 h-5 ml-1"
                    aria-hidden="true"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    ></path>
                  </svg>
                </button>
                {dropdownStatusOpen && (
                  <div
                    id="dropdownNavbar"
                    className="z-10 absolute mt-2 w-44 font-normal bg-white divide-y divide-gray-100 rounded-lg shadow dark:bg-gray-700 dark:divide-gray-600"
                  >
                    <ul
                      className="py-2 text-sm text-gray-700 dark:text-gray-400"
                      aria-labelledby="dropdownNavbarLink"
                    >
                      <li>
                        <a
                          href="#"
                          className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                        >
                          Available
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                        >
                          Selling Now
                        </a>
                      </li>
                    </ul>
                  </div>
                )}
              </li>
              <li className="relative">
                <button
                  id="dropdownNavbarLink"
                  data-dropdown-toggle="dropdownNavbar"
                  className="md:px-3 md:py-2 rounded-lg border-solid border-2 border-gray-200 flex items-center justify-between w-full text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent  md:hover:text-blue-700 md:p-0 md:w-auto dark:text-white md:dark:hover:text-blue-500 dark:focus:text-white dark:border-gray-700 dark:hover:bg-gray-700 md:dark:hover:bg-transparent"
                  onClick={toggleDropdownPrice}
                  aria-expanded={toggleDropdownPrice ? "true" : "false"}
                >
                  Price{" "}
                  <svg
                    className="w-5 h-5 ml-1"
                    aria-hidden="true"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    ></path>
                  </svg>
                </button>
                {dropdownPriceOpen && (
                  <div
                    id="dropdownNavbar"
                    className="z-10 absolute mt-2 w-44 font-normal bg-white divide-y divide-gray-100 rounded-lg shadow dark:bg-gray-700 dark:divide-gray-600"
                  >
                    <ul
                      className="py-2 text-sm text-gray-700 dark:text-gray-400"
                      aria-labelledby="dropdownNavbarLink"
                    >
                      <li>
                        <a
                          href="#"
                          className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                        >
                          $50000 to $100000
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                        >
                          $100000 to $500000
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                        >
                          $500000 to $1000000
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                        >
                          $1000000 to $Above 1000000
                        </a>
                      </li>
                    </ul>
                    
                  </div>
                )}
              </li>
              <li className="relative">
                <button
                  id="dropdownNavbarLink"
                  data-dropdown-toggle="dropdownNavbar"
                  className="md:px-3 md:py-2 rounded-lg border-solid border-2 border-gray-200 flex items-center justify-between w-full text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent  md:hover:text-blue-700 md:p-0 md:w-auto dark:text-white md:dark:hover:text-blue-500 dark:focus:text-white dark:border-gray-700 dark:hover:bg-gray-700 md:dark:hover:bg-transparent"
                  onClick={toggleDropdownBandB}
                  aria-expanded={toggleDropdownBandB ? "true" : "false"}
                >
                  Beds & Baths{" "}
                  <svg
                    className="w-5 h-5 ml-1"
                    aria-hidden="true"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    ></path>
                  </svg>
                </button>
                {dropdownBandBOPen && (
                  <div
                    id="dropdownNavbar"
                    className="z-10 absolute mt-2 w-44 font-normal bg-white divide-y divide-gray-100 rounded-lg shadow dark:bg-gray-700 dark:divide-gray-600"
                  >
                    <ul
                      className="py-2 text-sm text-gray-700 dark:text-gray-400"
                      aria-labelledby="dropdownNavbarLink"
                    >
                      <li>
                        <a
                          href="#"
                          className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                        >
                          Menu 1
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                        >
                          Menu 2
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                        >
                          Menu 3
                        </a>
                      </li>
                    </ul>
                    <div className="py-1">
                      <a
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-400 dark:hover:text-white"
                      >
                        Sign out
                      </a>
                    </div>
                  </div>
                )}
              </li>
              <li>
                <a
                  href="#"
                  className="block md:px-4 md:py-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
                >
                  Clear filters
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default FilterComponent;
