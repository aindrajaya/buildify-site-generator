import Link from "next/link";
import React, { useEffect, useState } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);  // Menu closed by default

  // useEffect(() => {
  //   const handleScroll = () => {
  //     const navbar = document.querySelector("nav");
  //     if (navbar) {
  //       if (window.scrollY > 0) {
  //         navbar.classList.add("fixed", "top-0", "left-0", "w-full");
  //       } else {
  //         navbar.classList.remove("fixed", "top-0", "left-0", "w-full");
  //       }
  //     }
  //   };

  //   handleScroll();
  //   window.addEventListener("scroll", handleScroll);

  //   return () => {
  //     window.removeEventListener("scroll", handleScroll);
  //   };
  // }, []);

  return (
    <header className={`bg-[#236BFE] dark:bg-gray-900 w-full z-10 sticky top-0 left-0`}>
      <nav className="border-gray-200 z-10 flex flex-col md:flex-row justify-between items-center sticky mx-4 p-4">
        {/* Logo and Hamburger menu */}
        <div className="flex justify-between items-center w-full md:w-auto">
          <Link href="/" className="flex items-center mr-4">
            <img
              src="https://uploads-ssl.webflow.com/633cd45b6676f53abdcfecd2/633cd45b6676f5a778cfed00_Logo%20White.svg"
              className="h-8 mr-3"
              alt="Buildify Logo"
            />
          </Link>
          {/* Hamburger Menu for mobile only */}
          <button
            type="button"
            className="md:hidden inline-flex items-center p-2 text-sm text-gray-500 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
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

        {/* Menu Links - Show for desktop and for mobile when menu is open */}
        <div
          className={`z-50 mt-4 md:mt-0 md:flex md:space-x-8 md:border-0 md:bg-[#236BFE] dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700 ${
            isMenuOpen ? "block" : "hidden md:flex"
          }`}
        >
          <ul className="font-medium space-y-2 md:space-y-0 md:flex md:space-x-4">
            <li>
              <Link href="#" className="block py-2 pl-3 pr-4 text-white rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-white md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">
                Search Page
              </Link>
            </li>
            <li>
              <Link href="#" className="block py-2 pl-3 pr-4 text-white rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-white md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">
                Menu
              </Link>
            </li>
            <li>
              <button
                type="button"
                className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 text-center"
              >
                Get VIP Access
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
