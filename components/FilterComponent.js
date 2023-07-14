"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import SearchBox from "./SearchBox";
import PriceSliderFilter from "./PriceSlider";
import UnitSliderFilder from "./UnitSlider";
import BedAndBaths from "./BedaAndBaths";
import PriceInputComponent from "./PriceInputComponent";

import SettingIcon from "../public/assets/icons/setting-4.svg";
import CheckIcon from "../public/assets/icons/checkIcon.svg";
import Spinner from "./utils/Spinner";

const FilterComponent = ({ newFilterQueryCallback }) => {
  const [isMobile, setIsMobile] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownMoveOpen, setDropdownMoveOpen] = useState(false);
  const [dropdownTypeOpen, setDropdownTypeOpen] = useState(false);
  const [dropdownStatusOpen, setDropdownStatusOpen] = useState(false);
  const [dropdownBandBOPen, setDropdownBandBOPen] = useState(false);
  const [dropdownPriceOpen, setDropdownPriceOpen] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [filteredResults, setFilteredResults] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [isLoadingFilter, setIsLoadingFilter] = useState(false);
  const handleFilterClick = (e) => {
    e.preventDefault();
    // setIsLoadingFilter(true);
    // console.log(isLoadingFilter, "filter loading")
    newFilterQueryCallback({
      clear: true,
    });
    // setTimeout(() => {
    //   setIsLoadingFilter(false);
    // }, 3000)
  };

  const handleStatusItemClick = (status) => {
    setSelectedStatus(status);
  };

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

  const toggleDropdownType = () => {
    setDropdownTypeOpen(!dropdownTypeOpen);
    setDropdownMoveOpen(false);
    setDropdownStatusOpen(false);
    setDropdownBandBOPen(false);
    setDropdownPriceOpen(false);
  };

  const toggleDropdownStatus = () => {
    setDropdownStatusOpen(!dropdownStatusOpen);
    setDropdownMoveOpen(false);
    setDropdownTypeOpen(false);
    setDropdownBandBOPen(false);
    setDropdownPriceOpen(false);
  };

  const toggleDropdownBandB = () => {
    setDropdownBandBOPen(!dropdownBandBOPen);
    setDropdownMoveOpen(false);
    setDropdownTypeOpen(false);
    setDropdownStatusOpen(false);
    setDropdownPriceOpen(false);
  };

  const toggleDropdownPrice = () => {
    setDropdownPriceOpen(!dropdownPriceOpen);
    setDropdownMoveOpen(false);
    setDropdownTypeOpen(false);
    setDropdownStatusOpen(false);
    setDropdownBandBOPen(false);
  };

  const toggleDropdownMove = () => {
    setDropdownMoveOpen(!dropdownMoveOpen);
    setDropdownTypeOpen(false);
    setDropdownStatusOpen(false);
    setDropdownBandBOPen(false);
    setDropdownPriceOpen(false);
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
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

  const dropdownRef = useRef(null);

  useEffect(() => {
    const closeDropdowns = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownMoveOpen(false);
        setDropdownTypeOpen(false);
        setDropdownStatusOpen(false);
        setDropdownBandBOPen(false);
        setDropdownPriceOpen(false);
      }
    };

    document.addEventListener("click", closeDropdowns);

    return () => {
      document.removeEventListener("click", closeDropdowns);
    };
  }, []);

  return (
    <div ref={dropdownRef}>
      <nav className="bg-white border-gray-200 dark:bg-gray-900 dark:border-gray-700 z-50">
        {/* <div className=" flex flex-wrap items-center justify-between md:justify-start p-4 mx-4"> */}
        <div className=" flex flex-wrap items-center justify-between p-4">
          <SearchBox
            isMobile={isMobile}
            newFilterQueryCallback={newFilterQueryCallback}
          />

          {/* <div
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
          </div> */}
          <button
            data-collapse-toggle="navbar-dropdown"
            type="button"
            className={`inline-flex items-center p-2 ml-3 text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600
              ${menuOpen ? "bg-gray-100" : ""}
            `}
            aria-controls="navbar-dropdown"
            aria-expanded={menuOpen ? "true" : "false"}
            onClick={toggleMenu}
          >
            <span className="sr-only">Open main menu</span>
            {menuOpen ? (
              <svg
                className="w-6 h-6"
                aria-hidden="true"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                ></path>
              </svg>
            ) : (
              // <svg
              //   className="w-6 h-6"
              //   aria-hidden="true"
              //   fill="currentColor"
              //   viewBox="0 0 20 20"
              //   xmlns="http://www.w3.org/2000/svg"
              // >
              //   <path
              //     fillRule="evenodd"
              //     d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
              //     clipRule="evenodd"
              //   ></path>
              // </svg>
              <Image src={SettingIcon} alt="setting icon" />
            )}
          </button>

          <div
            // className="hidden w-full md:block md:w-auto"
            className={`${
              menuOpen ? "flex" : "hidden"
            } w-full md:w-auto md:flex md:flex-row md:items-center md:justify-center`}
            id="navbar-dropdown"
          >
            {/* <ul className="flex flex-col font-medium p-4 md:p-0 mt-4 mr-8 border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-4 md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700"> */}
            <ul
              className={`flex flex-col font-medium p-4 md:p-0 md:mr-8 ml-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-4 md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700 ${
                isMobile ? "w-full" : ""
              }`}
            >
              <li className="relative">
                <button
                  id="dropdownNavbarLink"
                  data-dropdown-toggle="dropdownNavbar"
                  className={`md:px-3 md:py-2 px-4 py-4 mb-1 md:rounded-lg rounded-xl border-solid border-2 md:border-gray-200 border-gray-300 flex items-center justify-between w-full  text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent  md:hover:text-blue-700 md:p-0 md:w-auto dark:text-white md:dark:hover:text-blue-500 dark:focus:text-white dark:border-gray-700 dark:hover:bg-gray-700 md:dark:hover:bg-transparent ${
                    isMobile ? "md:hidden" : ""
                  }`}
                  // className="md:px-3 md:py-2 rounded-lg border-solid border-2 border-gray-200 flex items-center justify-between w-full text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent  md:hover:text-blue-700 md:p-0 md:w-auto dark:text-white md:dark:hover:text-blue-500 dark:focus:text-white dark:border-gray-700 dark:hover:bg-gray-700 md:dark:hover:bg-transparent"
                  onClick={toggleDropdownType}
                  aria-expanded={toggleDropdownType ? "true" : "false"}
                >
                  Type{" "}
                  <svg
                    // className="w-5 h-5 ml-1"
                    className={`w-5 h-5 ml-1 transition-transform duration-300 transform ${
                      dropdownTypeOpen ? "rotate-180" : ""
                    }`}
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
                    // className="z-10 absolute mt-2 w-44 font-normal bg-white divide-y divide-gray-100 rounded-lg shadow dark:bg-gray-700 dark:divide-gray-600"
                    className={`z-10 absolute mt-1 w-72 font-normal bg-white divide-y divide-gray-100 rounded-lg shadow dark:bg-gray-700 dark:divide-gray-600 ${
                      isMobile ? "hidden" : ""
                    }`}
                  >
                    <ul
                      className="py-2 text-sm text-gray-700 dark:text-gray-400"
                      aria-labelledby="dropdownNavbarLink"
                    >
                      <li
                        onClick={(e) => {
                          e.preventDefault();
                          newFilterQueryCallback({ type: "+condo" });
                        }}
                      >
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
                          // className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                          className="block px-4 py-2 opacity-50 cursor-not-allowed"
                          onClick={(e) => e.preventDefault()}
                        >
                          Townhouse (coming soon)
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          // className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                          className="block px-4 py-2 opacity-50 cursor-not-allowed"
                          onClick={(e) => e.preventDefault()}
                        >
                          Single Family House (coming soon)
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
                  className={`md:px-3 md:py-2 px-4 py-4 mb-1 md:rounded-lg rounded-xl border-solid border-2 md:border-gray-200 border-gray-300 flex items-center justify-between w-full  text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent  md:hover:text-blue-700 md:p-0 md:w-auto dark:text-white md:dark:hover:text-blue-500 dark:focus:text-white dark:border-gray-700 dark:hover:bg-gray-700 md:dark:hover:bg-transparent ${
                    isMobile ? "md:hidden" : ""
                  }`}
                  // className="md:px-3 md:py-2 rounded-lg border-solid border-2 border-gray-200 flex items-center justify-between w-full text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent  md:hover:text-blue-700 md:p-0 md:w-auto dark:text-white md:dark:hover:text-blue-500 dark:focus:text-white dark:border-gray-700 dark:hover:bg-gray-700 md:dark:hover:bg-transparent"
                  onClick={toggleDropdownStatus}
                  aria-expanded={toggleDropdownStatus ? "true" : "false"}
                >
                  Status{" "}
                  <svg
                    // className="w-5 h-5 ml-1"
                    className={`w-5 h-5 ml-1 transition-transform duration-300 transform ${
                      dropdownStatusOpen ? "rotate-180" : ""
                    }`}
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
                    // className="z-10 absolute mt-2 w-44 font-normal bg-white divide-y divide-gray-100 rounded-lg shadow dark:bg-gray-700 dark:divide-gray-600"
                    className={`z-10 absolute mt-1 w-44 font-normal bg-white divide-y divide-gray-100 rounded-lg shadow dark:bg-gray-700 dark:divide-gray-600 ${
                      isMobile ? "hidden" : ""
                    }`}
                  >
                    <ul
                      className="py-2 text-sm text-gray-700 dark:text-gray-400"
                      aria-labelledby="dropdownNavbarLink"
                    >
                      <li
                        onClick={(e) => {
                          e.preventDefault();
                          handleStatusItemClick("Registration");
                          newFilterQueryCallback({
                            sellingStatus: "+Registration",
                          });
                        }}
                        className={`flex items-center ${
                          selectedStatus === "Registration"
                            ? "font-semibold"
                            : ""
                        }`}
                      >
                        <a
                          href="#"
                          className="w-full px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white flex items-center"
                        >
                          <span className="flex-grow">Registration</span>
                          {selectedStatus === "Registration" && (
                            <span className="flex items-center ml-2">
                              <Image
                                src={CheckIcon}
                                alt="check icon"
                                width={16}
                                height={16}
                              />
                            </span>
                          )}
                        </a>
                      </li>
                      <li
                        onClick={(e) => {
                          e.preventDefault();
                          handleStatusItemClick("Selling");
                          newFilterQueryCallback({
                            sellingStatus: "+Selling Now",
                          });
                        }}
                        className={`flex items-center ${
                          selectedStatus === "Selling" ? "font-semibold" : ""
                        }`}
                      >
                        <a
                          href="#"
                          className="w-full px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white flex items-center"
                        >
                          <span className="flex-grow">Selling</span>
                          {selectedStatus === "Selling" && (
                            <span className="flex items-center ml-2">
                              <Image
                                src={CheckIcon}
                                alt="check icon"
                                width={16}
                                height={16}
                              />
                            </span>
                          )}
                        </a>
                      </li>
                      <li
                        onClick={(e) => {
                          e.preventDefault();
                          handleStatusItemClick("Sold Out");
                          newFilterQueryCallback({
                            sellingStatus: "+Sold Out",
                          });
                        }}
                        className={`flex items-center ${
                          selectedStatus === "Sold Out" ? "font-semibold" : ""
                        }`}
                      >
                        <a
                          href="#"
                          className="w-full px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white flex items-center"
                        >
                          <span className="flex-grow">Sold Out</span>
                          {selectedStatus === "Sold Out" && (
                            <span className="flex items-center ml-2">
                              <Image
                                src={CheckIcon}
                                alt="check icon"
                                width={16}
                                height={16}
                              />
                            </span>
                          )}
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
                  // className="md:px-3 md:py-2 rounded-lg border-solid border-2 border-gray-200 flex items-center justify-between w-full text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent  md:hover:text-blue-700 md:p-0 md:w-auto dark:text-white md:dark:hover:text-blue-500 dark:focus:text-white dark:border-gray-700 dark:hover:bg-gray-700 md:dark:hover:bg-transparent"
                  className={`md:px-3 md:py-2 px-4 py-4 mb-1 md:rounded-lg rounded-xl border-solid border-2 md:border-gray-200 border-gray-300 flex items-center justify-between w-full  text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent  md:hover:text-blue-700 md:p-0 md:w-auto dark:text-white md:dark:hover:text-blue-500 dark:focus:text-white dark:border-gray-700 dark:hover:bg-gray-700 md:dark:hover:bg-transparent ${
                    isMobile ? "md:hidden" : ""
                  }`}
                  onClick={toggleDropdownPrice}
                  aria-expanded={toggleDropdownPrice ? "true" : "false"}
                >
                  Price{" "}
                  <svg
                    // className="w-5 h-5 ml-1"
                    className={`w-5 h-5 ml-1 transition-transform duration-300 transform ${
                      dropdownPriceOpen ? "rotate-180" : ""
                    }`}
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
                    // className="z-10 absolute mt-2 w-44 font-normal bg-white divide-y divide-gray-100 rounded-lg shadow dark:bg-gray-700 dark:divide-gray-600"
                    className={`z-10 absolute mt-1 w-44 font-normal bg-white divide-y divide-gray-100 rounded-lg shadow dark:bg-gray-700 dark:divide-gray-600 ${
                      isMobile ? "hidden" : ""
                    }`}
                  >
                    <PriceInputComponent
                      newFilterQueryCallback={newFilterQueryCallback}
                    />
                  </div>
                )}
              </li>
              <li className="relative">
                <button
                  id="dropdownNavbarLink"
                  data-dropdown-toggle="dropdownNavbar"
                  className={`md:px-3 md:py-2 px-4 py-4 mb-1 md:rounded-lg rounded-xl border-solid border-2 md:border-gray-200 border-gray-300 flex items-center justify-between w-full  text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent  md:hover:text-blue-700 md:p-0 md:w-auto dark:text-white md:dark:hover:text-blue-500 dark:focus:text-white dark:border-gray-700 dark:hover:bg-gray-700 md:dark:hover:bg-transparent ${
                    isMobile ? "md:hidden" : ""
                  }`}
                  // className="md:px-3 md:py-2 rounded-lg border-solid border-2 border-gray-200 flex items-center justify-between w-full text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent  md:hover:text-blue-700 md:p-0 md:w-auto dark:text-white md:dark:hover:text-blue-500 dark:focus:text-white dark:border-gray-700 dark:hover:bg-gray-700 md:dark:hover:bg-transparent"
                  onClick={toggleDropdownBandB}
                  aria-expanded={toggleDropdownBandB ? "true" : "false"}
                >
                  Beds & Baths{" "}
                  <svg
                    // className="w-5 h-5 ml-1"
                    className={`w-5 h-5 ml-1 transition-transform duration-300 transform ${
                      dropdownBandBOPen ? "rotate-180" : ""
                    }`}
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
                    // className="z-10 absolute mt-2 w-44 font-normal bg-white divide-y divide-gray-100 rounded-lg shadow dark:bg-gray-700 dark:divide-gray-600"
                    className={`z-10 absolute mt-1 w-44 font-normal bg-white divide-y divide-gray-100 rounded-lg shadow dark:bg-gray-700 dark:divide-gray-600 ${
                      isMobile ? "hidden" : ""
                    }`}
                  >
                    <BedAndBaths
                      newFilterQueryCallback={newFilterQueryCallback}
                    />
                  </div>
                )}
              </li>
              <li className="relative">
                <button
                  id="dropdownNavbarLink"
                  data-dropdown-toggle="dropdownNavbar"
                  // className="md:px-3 md:py-2 rounded-lg border-solid border-2 border-gray-200 flex items-center justify-between w-full text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent  md:hover:text-blue-700 md:p-0 md:w-auto dark:text-white md:dark:hover:text-blue-500 dark:focus:text-white dark:border-gray-700 dark:hover:bg-gray-700 md:dark:hover:bg-transparent"
                  className={`md:px-3 md:py-2 px-4 py-4 mb-1 md:rounded-lg rounded-xl border-solid border-2 md:border-gray-200 border-gray-300 flex items-center justify-between w-full  text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent  md:hover:text-blue-700 md:p-0 md:w-auto dark:text-white md:dark:hover:text-blue-500 dark:focus:text-white dark:border-gray-700 dark:hover:bg-gray-700 md:dark:hover:bg-transparent ${
                    isMobile ? "md:hidden" : ""
                  }`}
                  onClick={toggleDropdownMove}
                  aria-expanded={dropdownMoveOpen ? "true" : "false"}
                >
                  Occupancy{" "}
                  <svg
                    // className="w-5 h-5 ml-1"
                    className={`w-5 h-5 ml-1 transition-transform duration-300 transform ${
                      dropdownMoveOpen ? "rotate-180" : ""
                    }`}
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
                {dropdownMoveOpen && (
                  <div
                    id="dropdownNavbar"
                    // className="z-10 absolute mt-2 w-[452px] h-[216px] p-2 bg-white rounded-lg shadow border border-neutral-100 justify-start items-start gap-2 inline-flex"
                    className={`z-10 absolute mt-1 w-[152px] h-[216px] p-2 bg-white rounded-lg shadow border border-neutral-100 justify-start items-start gap-2 inline-flex ${
                      isMobile ? "hidden" : ""
                    }`}
                  >
                    <div className="w-[140px] p-[0px] bg-white flex-col justify-start items-start inline-flex">
                      <div
                        onClick={(e) => {
                          e.preventDefault();
                          newFilterQueryCallback({
                            moveInDate: "+2023",
                          });
                        }}
                        className="self-stretch h-10 px-2 py-[12px] rounded-lg justify-start items-center gap-2 inline-flex"
                      >
                        <div className="text-zinc-500 text-[14px] font-normal leading-tight">
                          2023
                        </div>
                      </div>
                      <div
                        onClick={(e) => {
                          e.preventDefault();
                          newFilterQueryCallback({
                            moveInDate: "+2024",
                          });
                        }}
                        className="self-stretch h-10 px-2 py-[12px] bg-neutral-100 rounded-lg justify-start items-center gap-2 inline-flex"
                      >
                        <div className="text-zinc-500 text-[14px] font-normal leading-tight">
                          2024
                        </div>
                      </div>
                      <div
                        onClick={(e) => {
                          e.preventDefault();
                          newFilterQueryCallback({
                            moveInDate: "+2025",
                          });
                        }}
                        className="self-stretch h-10 px-2 py-[12px] rounded-lg justify-start items-center gap-2 inline-flex"
                      >
                        <div className="text-zinc-500 text-[14px] font-normal leading-tight">
                          2025
                        </div>
                      </div>
                      <div
                        onClick={(e) => {
                          e.preventDefault();
                          newFilterQueryCallback({
                            moveInDate: "+2026",
                          });
                        }}
                        className="self-stretch h-10 px-2 py-[12px] rounded-lg justify-start items-center gap-2 inline-flex"
                      >
                        <div className="text-zinc-500 text-[14px] font-normal leading-tight">
                          2026
                        </div>
                      </div>
                      <div
                        onClick={(e) => {
                          e.preventDefault();
                          newFilterQueryCallback({
                            moveInDate: "+2027",
                          });
                        }}
                        className="self-stretch h-10 px-2 py-[12px] rounded-lg justify-start items-center gap-2 inline-flex"
                      >
                        <div className="text-zinc-500 text-[14px] font-normal leading-tight">
                          2027
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </li>
              <li className="relative">
                <div className="w-full p-2 bg-white justify-between items-center gap-4 inline-flex">
                  <button
                    type="button"
                    onClick={handleFilterClick}
                    // onClick={(e) => {
                    //   e.preventDefault();
                    //   setIsLoadingFilter(true);
                    //   newFilterQueryCallback({
                    //     clear:true
                    //   });
                    //   setTimeout(() => {
                    //     setIsLoadingFilter(false);
                    //   }, 5000)
                    // }}
                    className=" md:px-2 md:py-1 text-gray-900 hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
                  >
                    <div className="text-zinc-700 text-[14px] font-medium">
                      {isLoadingFilter ? <Spinner /> : "Clear Filters"}
                    </div>
                  </button>
                  <div
                    className={`${
                      !isMobile ? "md:hidden" : ""
                    } bg-blue-500 px-6 py-3 bg-blue-600 rounded-lg justify-center items-center gap-3 flex`}
                  >
                    <div className="text-white text-[16px] font-medium leading-normal">
                      Apply Filter
                    </div>
                  </div>
                </div>
                {/* <a
                  href="#"
                  // className="block md:px-4 md:py-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
                  className={`block md:px-4 md:py-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent ${
                    isMobile ? "md:hidden bg-gray-500" : ""
                  }`}
                >
                  Clear filters
                </a>
                <button
                  className={`${!isMobile ? "md:hidden" : ""} bg-blue-500`}
                >
                  <div className="w-[129px] h-12 px-6 py-3 bg-blue-600 rounded-lg justify-center items-center gap-3 inline-flex">
                    <div className="text-white text-[16px] font-medium leading-normal">Apply Filter</div>
                  </div>
                </button> */}
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default FilterComponent;
