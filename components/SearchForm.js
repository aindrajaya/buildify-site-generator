import React, { useState } from "react";
import Spinner from "../components/utils/Spinner";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Search from "../public/assets/icons/search-normal.png";
import LocationDropdown from "../public/assets/icons/location2.png";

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
  {
    id: 17,
    name: "Charlottetown, Prince Edward Island",
    value: "charlottetown",
  },
  { id: 18, name: "Yellowknife, Northwest Territories", value: "yellowknife" },
  { id: 19, name: "Whitehorse, Yukon", value: "whitehorse" },
  { id: 20, name: "Iqaluit, Nunavut", value: "iqaluit" },
  // Add more cities...
];

const SearchForm = () => {
  const [suggestions, setSuggestions] = useState([]);
  const [valueInput, setValueInput] = useState("");
  const [isHandling, setIsHandling] = useState(false);
  const router = useRouter();
  console.log(valueInput, "input value");

  const handleSearchChange = async (e) => {
    const { value } = e.target;
    setValueInput(value);
    console.log(suggestions, "data suggestions");

    setSuggestions([]); //clear suggsetions when input value is empty
    const baseUrl = "http://localhost:3000";
    // const baseUrl = "https://buildify-site-generator.vercel.app";
    const res = await fetch(
      `${baseUrl}/api/buildings/suggestion?paramsQuery=${value}`
    );
    const filtered = await res.json();

    setSuggestions(filtered.results);
  };

  const suggestionBoxStyle =
    suggestions.length < 4
      ? "top-[196px] left-0 right-0 mx-auto"
      : "mt-[275px] left-0 right-0 mx-auto";

  const handleSuggestionsClick = (data) => {
    setValueInput(data.name);
    setSuggestions([]);
  };

  const clicked = (params) => {
    if (valueInput === "") {
      alert("Please insert a Search value");
    } else {
      setIsHandling(true);
      // alert(params) //to handle data
      // router.push(`/pages/search-page?search=${params}`)
      const url = `/pages/search-page?searchQuery=${params}`;
      router.push(url);
      setTimeout(() => {
        setIsHandling(false);
      }, 5000);
      // setValueInput(city.name);
      setSuggestions([]);
    }
  };

  return (
    <div className="w-[250px] md:w-[579px] h-[60px] pl-0 md:pl-5 pr-2.5 py-5 bg-white rounded-lg justify-start items-center gap-3 inline-flex">
      <div className="w-1 md:w-5 h-5 relative">
        <div className="w-1 md:w-5 h-5 left-0 top-0 absolute"></div>
        <Image
          className="w-1 md:w-5 h-5 left-0 top-0 absolute"
          src={Search}
          alt="Search Icon"
        />
      </div>
      <input
        className="focus:outline-none grow shrink basis-0 text-zinc-500 text-[12px] md:text-[24px] font-normal leading-normal"
        placeholder="Enter city, location, condo..."
        // type="text"
        onChange={handleSearchChange}
        value={valueInput}
      />
      {suggestions.length > 0 && (
        <div
          className={`w-[579px] bg-white rounded-lg shadow absolute ${suggestionBoxStyle}`}
        >
          {suggestions.map((data) => (
            <li
              className="w-[563px] h-12 p-3 rounded-lg justify-start items-center gap-3 inline-flex"
              key={data.objectID}
              onClick={() => handleSuggestionsClick(data)}
            >
              <div className="w-4 h-4 relative">
                <Image
                  className="w-4 h-4 left-0 top-0 absolute"
                  src={LocationDropdown}
                  alt="Location Icon"
                />
              </div>
              <div className="w-[385px] text-gray-800 text-[16px] font-normal leading-normal">
                {data.name}, {data.geographicAddress}
              </div>
            </li>
          ))}
        </div>
      )}
      {isHandling ? (
        <div className="justify-start items-center">
          <Spinner />
        </div>
      ) : (
        <button
          className="px-2 md:px-6 py-2 bg-blue-600 rounded-lg justify-start items-center gap-2 flex"
          onClick={() => clicked(valueInput)}
        >
          <div className="text-white text-[10px] md:text-[16px] font-medium leading-normal">
            Search
          </div>
        </button>
      )}
    </div>
  );
};

export default SearchForm;
