import Image from "next/image";
import React from "react";
import Map from "../../public/assets/images/map.png";
import House1 from "../../public/assets/images/house1.png";
import House2 from "../../public/assets/images/house2.png";
import House3 from "../../public/assets/images/house3.png";
import House4 from "../../public/assets/images/house4.png";

const Main = () => {
  return (
    <div>
      <div class="mb-8 mt-4 h-1 bg-[#EAEAEA]"></div>
      <div class="grid grid-cols-2 md:grid-cols-2 gap-8 pb-8 px-8">
        <div>
          <Image src={Map} alt="Map" />
        </div>
        <div>
          <div class="flex justify-between mb-8">
            <div class="flex flex-col">
              <h3 class="text-black font-bold text-2xl">Oakland, Sydney</h3>
              <p class="text-black text-lg">456 search results</p>
            </div>
            <button
              id="dropdownNavbarLink"
              data-dropdown-toggle="dropdownNavbar"
              class="md:px-6 md:py-3 rounded-lg border-solid border-2 border-gray-200 flex items-center justify-between w-full text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent  md:hover:text-blue-700 md:p-0 md:w-auto dark:text-white md:dark:hover:text-blue-500 dark:focus:text-white dark:border-gray-700 dark:hover:bg-gray-700 md:dark:hover:bg-transparent"
            >
              New Listing{" "}
              <svg
                class="w-5 h-5 ml-1"
                aria-hidden="true"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clip-rule="evenodd"
                ></path>
              </svg>
            </button>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <Image src={House1} alt="Map" width={500} />
              <div class="mb-6 mt-4">
                <h4 class="text-black font-medium text-xl">
                  House name will add here
                </h4>
                <p class="text-gray-500 text-lg my-1">1245 E Ave Oakland</p>
                <p class="text-gray-500 text-lg my-1">
                  Start From: <span class="text-black">$1.500.000</span>
                </p>
              </div>
            </div>
            <div>
              <Image src={House2} alt="Map" width={500} />
              <div class="mb-6 mt-4">
                <h4 class="text-black font-medium text-xl">
                  House name will add here
                </h4>
                <p class="text-gray-500 text-lg my-1">1245 E Ave Oakland</p>
                <p class="text-gray-500 text-lg my-1">
                  Start From: <span class="text-black">$1.500.000</span>
                </p>
              </div>
            </div>
            <div>
              <Image src={House3} alt="Map" width={500} />
              <div class="mb-6 mt-4">
                <h4 class="text-black font-medium text-xl">
                  House name will add here
                </h4>
                <p class="text-gray-500 text-lg my-1">1245 E Ave Oakland</p>
                <p class="text-gray-500 text-lg my-1">
                  Start From: <span class="text-black">$1.500.000</span>
                </p>
              </div>
            </div>
            <div>
              <Image src={House4} alt="Map" width={500} />
              <div class="mb-6 mt-4">
                <h4 class="text-black font-medium text-xl">
                  House name will add here
                </h4>
                <p class="text-gray-500 text-lg my-1">1245 E Ave Oakland</p>
                <p class="text-gray-500 text-lg my-1">
                  Start From: <span class="text-black">$1.500.000</span>
                </p>
              </div>
            </div>
          </div>

          <nav aria-label="Page navigation example">
            <ul class="flex justify-center items-center my-5">
              <li>
                <a
                  href="#"
                  class="block px-3 py-2 mx-2 rounded-lg mr-8 ml-0 leading-tight text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
                >
                  <span class="sr-only">Previous</span>
                  <svg
                    aria-hidden="true"
                    class="w-5 h-5"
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
                  class="px-3 py-2 mx-2 rounded-lg leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
                >
                  1
                </a>
              </li>
              <li>
                <a
                  href="#"
                  class="px-3 py-2 mx-2 rounded-lg leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
                >
                  2
                </a>
              </li>
              <li>
                <a
                  href="#"
                  aria-current="page"
                  class="z-10 px-3 py-2 mx-2 rounded-lg leading-tight text-blue-600 border border-blue-300 bg-blue-50 hover:bg-blue-100 hover:text-blue-700 dark:border-gray-700 dark:bg-gray-700 dark:text-white"
                >
                  3
                </a>
              </li>

              <li>
                <a
                  href="#"
                  class="px-3 py-2 mx-2 rounded-lg leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
                >
                  ...
                </a>
              </li>
              <li>
                <a
                  href="#"
                  class="px-3 py-2 mx-2 rounded-lg leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
                >
                  6
                </a>
              </li>
              <li>
                <a
                  href="#"
                  class="block px-3 py-2 mx-2 rounded-lg ml-8 leading-tight text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
                >
                  <span class="sr-only">Next</span>
                  <svg
                    aria-hidden="true"
                    class="w-5 h-5"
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
        </div>
      </div>
    </div>
  );
};

export default Main;
