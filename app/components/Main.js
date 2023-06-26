"use client";
import Image from "next/image";
import React, {useState} from "react";
import Map from "../../public/assets/images/map.png";
import House1 from "../../public/assets/images/house1.png";
import House2 from "../../public/assets/images/house2.png";
import House3 from "../../public/assets/images/house3.png";
import House4 from "../../public/assets/images/house4.png";
import embedLogo from "../../public/assets/icons/embedly.svg";
import layer2logo from "../../public/assets/icons/Layer2.svg";

const Main = () => {
  const [dropdownNewListingOpen, setDropdownNewListingOpen] = useState(false);
  const toggleDropdownNewListing = () => {
    setDropdownNewListingOpen(!dropdownNewListingOpen);
  };

  return (
    <div>
      <div className="mb-8 mt-4 h-1 bg-[#EAEAEA]"></div>
      <div className="grid grid-cols-2 md:grid-cols-2 gap-8 pb-8 px-8">
        <div>
          <Image src={Map} alt="Map" />
        </div>
        <div>
          <div className="flex justify-between mb-8">
            <div className="flex flex-col">
              <h3 className="text-black font-bold text-2xl">Oakland, Sydney</h3>
              <p className="text-black text-lg">456 search results</p>
            </div>
            <div className="relative">
              <button
                id="dropdownNavbarLink"
                data-dropdown-toggle="dropdownNavbar"
                className="md:px-6 md:py-3 rounded-lg border-solid border-2 border-gray-200 flex items-center justify-between w-full text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent  md:hover:text-blue-700 md:p-0 md:w-auto dark:text-white md:dark:hover:text-blue-500 dark:focus:text-white dark:border-gray-700 dark:hover:bg-gray-700 md:dark:hover:bg-transparent"
                onClick={toggleDropdownNewListing}
                aria-expanded={toggleDropdownNewListing ? "true" : "false"}
              >
                New Listing{" "}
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
              {dropdownNewListingOpen && (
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
            </div>

          </div>

          <div style={{ height: 'calc(2 * (400px + 10px))', overflowY: 'scroll' }}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Image src={House1} alt="Map" width={500} />
                <div className="mb-6 mt-4">
                  <h4 className="text-black font-medium text-xl">
                    House name will add here
                  </h4>
                  <p className="text-gray-500 text-lg my-1">1245 E Ave Oakland</p>
                  <p className="text-gray-500 text-lg my-1">
                    Start From: <span className="text-black">$1.500.000</span>
                  </p>
                </div>
              </div>
              <div>
                <Image src={House2} alt="Map" width={500} />
                <div className="mb-6 mt-4">
                  <h4 className="text-black font-medium text-xl">
                    House name will add here
                  </h4>
                  <p className="text-gray-500 text-lg my-1">1245 E Ave Oakland</p>
                  <p className="text-gray-500 text-lg my-1">
                    Start From: <span className="text-black">$1.500.000</span>
                  </p>
                </div>
              </div>
              <div>
                <Image src={House3} alt="Map" width={500} />
                <div className="mb-6 mt-4">
                  <h4 className="text-black font-medium text-xl">
                    House name will add here
                  </h4>
                  <p className="text-gray-500 text-lg my-1">1245 E Ave Oakland</p>
                  <p className="text-gray-500 text-lg my-1">
                    Start From: <span className="text-black">$1.500.000</span>
                  </p>
                </div>
              </div>
              <div>
                <Image src={House4} alt="Map" width={500} />
                <div className="mb-6 mt-4">
                  <h4 className="text-black font-medium text-xl">
                    House name will add here
                  </h4>
                  <p className="text-gray-500 text-lg my-1">1245 E Ave Oakland</p>
                  <p className="text-gray-500 text-lg my-1">
                    Start From: <span className="text-black">$1.500.000</span>
                  </p>
                </div>
              </div>
              <div>
                <Image src={House4} alt="Map" width={500} />
                <div className="mb-6 mt-4">
                  <h4 className="text-black font-medium text-xl">
                    House name will add here
                  </h4>
                  <p className="text-gray-500 text-lg my-1">1245 E Ave Oakland</p>
                  <p className="text-gray-500 text-lg my-1">
                    Start From: <span className="text-black">$1.500.000</span>
                  </p>
                </div>
              </div>
              <div>
                <Image src={House4} alt="Map" width={500} />
                <div className="mb-6 mt-4">
                  <h4 className="text-black font-medium text-xl">
                    House name will add here
                  </h4>
                  <p className="text-gray-500 text-lg my-1">1245 E Ave Oakland</p>
                  <p className="text-gray-500 text-lg my-1">
                    Start From: <span className="text-black">$1.500.000</span>
                  </p>
                </div>
              </div>
              <div>
                <Image src={House4} alt="Map" width={500} />
                <div className="mb-6 mt-4">
                  <h4 className="text-black font-medium text-xl">
                    House name will add here
                  </h4>
                  <p className="text-gray-500 text-lg my-1">1245 E Ave Oakland</p>
                  <p className="text-gray-500 text-lg my-1">
                    Start From: <span className="text-black">$1.500.000</span>
                  </p>
                </div>
              </div>
              <div>
                <Image src={House4} alt="Map" width={500} />
                <div className="mb-6 mt-4">
                  <h4 className="text-black font-medium text-xl">
                    House name will add here
                  </h4>
                  <p className="text-gray-500 text-lg my-1">1245 E Ave Oakland</p>
                  <p className="text-gray-500 text-lg my-1">
                    Start From: <span className="text-black">$1.500.000</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <nav aria-label="Page navigation example">
            <ul className="flex justify-center items-center my-5">
              <li>
                <a
                  href="#"
                  className="block px-3 py-2 mx-2 rounded-lg mr-8 ml-0 leading-tight text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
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
                      fill-rule="evenodd"
                      d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                      clip-rule="evenodd"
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
                  className="block px-3 py-2 mx-2 rounded-lg ml-8 leading-tight text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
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
                      fill-rule="evenodd"
                      d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                      clip-rule="evenodd"
                    ></path>
                  </svg>
                </a>
              </li>
            </ul>
          </nav>

          <div className="w-full max-w-[732px] bg-blue-600 flex flex-col justify-start items-start">
            <div className="self-stretch border border-zinc-400 flex justify-start items-start gap-6 p-4 md:p-8">
              <div className="w-full md:w-[442px] flex flex-col justify-start items-start gap-2">
                <div className="w-full md:w-[136px] flex justify-start items-center gap-2">
                  <div className="w-8 h-8 relative">
                    <div className="w-8 h-8 left-0 top-[0.80px] absolute">
                      <div className="w-[17.45px] h-4 left-[7.27px] top-[8.80px] absolute">
                        <Image src={embedLogo} alt="Map" />
                      </div>
                    </div>
                  </div>
                  <div className="text-center text-white text-lg font-semibold leading-tight">Buildify</div>
                </div>
                <div className="self-stretch text-gray-200 text-sm font-normal leading-tight">
                  A Division of Century 21 Empire Realty Inc.#205 - 1460 The Queensway, Toronto
                </div>
              </div>
              <div className="flex-grow flex-shrink-0 flex-basis-0 flex flex-col justify-start items-start gap-2">
                <div className="self-stretch text-white text-xl font-medium leading-7">Contact</div>
                <div className="self-stretch h-[44px] flex flex-col justify-start items-start gap-1">
                  <div className="self-stretch text-gray-200 text-sm font-normal leading-tight">sales@agencyemail.com</div>
                  <div className="self-stretch text-gray-200 text-sm font-normal leading-tight">(647) 370-3600</div>
                </div>
              </div>
            </div>
            <div className="self-stretch flex flex-col justify-start items-start gap-5 p-4 md:p-8">
              <div className="flex flex-col justify-start items-center gap-2">
                <div className="justify-start items-center gap-2 flex">
                  <div className="text-center text-white text-xl font-medium leading-7">Powered by</div>
                  <div className="w-[98.97px] h-6 relative">
                    <Image src={layer2logo} alt="Map" />
                  </div>
                </div>
                <div className="text-center text-gray-200 text-sm font-normal leading-none">
                  marketing for new homes and condos
                </div>
              </div>
              <div className="text-gray-200 text-sm font-normal leading-tight">Terms of Use & Privacy</div>
              <div className="self-stretch text-gray-200 text-sm font-normal leading-tight">
                * Prices, specifications, sizes, floorplan, keyplate & occupancy are subject to change without notice. Maintenance
                & taxes are estimations only and are finalized on condominium registration. All dimensions are approximate and
                subject to normal construction variances. Dimensions may exceed the useable floor area. Actual usable floor space
                may vary from the stated floor area.
              </div>
            </div>
          </div>


        </div>
      </div>
    </div>
  );
};

export default Main;
