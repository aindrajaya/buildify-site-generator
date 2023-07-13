import React, { useState } from "react";
import { useRouter } from "next/navigation";

const cities = [
  { id: 1, name: "Toronto, Ontario", value: "toronto" },
  { id: 2, name: "Vancouver, British Columbia", value: "vancouver" },
  { id: 3, name: "Montreal, Quebec", value: "montreal" },
  { id: 4, name: "Calgary, Alberta", value: "calgary" },
  { id: 5, name: "Edmonton, Alberta", value: "edmonton" },
  { id: 6, name: "Ottawa, Ontario", value: "ottawa" },
  { id: 7, name: "Winnipeg, Manitoba", value: "winnipeg" },
  { id: 8, name: "Quebec City, Quebec", value: "quebec" },
  { id: 9, name: "Hamilton, Ontario", value: "hamilton" },
  { id: 10, name: "Kitchener, Ontario", value: "kitchener" },
  { id: 11, name: "Victoria, British Columbia", value: "victoria" },
  { id: 12, name: "Halifax, Nova Scotia", value: "halifax" },
  { id: 13, name: "Saskatoon, Saskatchewan", value: "saskatoon" },
  { id: 14, name: "Regina, Saskatchewan", value: "regina" },
  { id: 15, name: "London, Ontario", value: "london" },
  { id: 16, name: "St. John's, Newfoundland and Labrador", value: "stjohns" },
  { id: 17, name: "Charlottetown, Prince Edward Island", value: "charlottetown" },
  { id: 18, name: "Yellowknife, Northwest Territories", value: "yellowknife" },
  { id: 19, name: "Whitehorse, Yukon", value: "whitehorse" },
  { id: 20, name: "Iqaluit, Nunavut", value: "iqaluit" },
  // Add more cities...
];

const SearchBox = ({ isMobile, newFilterQueryCallback }) => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const handleInputChange = async (e) => {
    const {value} = e.target;
    setSearchQuery(value);

    setSuggestions([]); //clear suggsetions when input value is empty
    // const baseUrl = "http://localhost:3000";
    const baseUrl = "https://buildify-site-generator.vercel.app";
    const res = await fetch(`${baseUrl}/api/buildings/suggestion?paramsQuery=${value}`);
    const filtered = await res.json();
    console.log(filtered);
    setSuggestions(filtered.results);

    if(value === ""){
      setSuggestions([]); // Clear suggestions when input value is empty
    } else {
      const filtered = cities.filter((data) =>
        data.name.toLowerCase().includes(value.toLowerCase()) 
      );
      const limitedSuggestions = filtered.slice(0, 4); // Limit to 4 suggestions
      setSuggestions(limitedSuggestions);
    }
  };

  const handleKeyDownEnter = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSearch(e.currentTarget.value);
    }
  };

  const handleSearch = (data) => {
    if(data === ""){
      alert("Please insert a Search value");
    } else {
      newFilterQueryCallback({query: `searchQuery=${data}`, resetInsideBoundingBox: true})
      searchTermQuery(data);
    }
  }

  const searchTermQuery = (params) => {
    //Handle API request for search based on term
    // const url = `/pages/search-page?searchQuery=${params}`;
    // router.push(url);
    setSearchQuery("");
    setSuggestions([])
  };

  return (
    <div className={`${isMobile ? "w-80" : ""}`}>
      <form>
        <label
          htmlFor="default-search"
          className="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white"
        >
          Search
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <svg
              aria-hidden="true"
              className="w-5 h-5 text-gray-500 dark:text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              ></path>
            </svg>
          </div>
          <input
            type="search"
            id="default-search"
            className="block w-[100%] md:w-[350px] p-4 pl-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            placeholder="Enter city, location, condo..."
            value={searchQuery}
            onChange={handleInputChange}
            onKeyDown={handleKeyDownEnter}
            required
          />
          {suggestions.length > 0 && (
            <ul className="absolute w-full bg-white rounded-lg shadow mt-2">
              {suggestions.map((data) => (
                <li
                  key={data.objectID}
                  className="px-4 py-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 text-black"
                  onClick={() => handleSearch(data.name)}
                >
                  {data.region}, {data.geographicAddress}  
                </li>
              ))}
            </ul>
          )}
        </div>
      </form>
    </div>
  );
};

export default SearchBox;
