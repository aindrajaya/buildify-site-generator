import React, { useState, useEffect, useRef } from "react";
import Spinner from "../components/utils/Spinner";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Search from "../public/assets/icons/search-normal.png";
import LocationDropdown from "../public/assets/icons/location2.png";
import { BASE_URL } from "@/utils/constants";
import { mapListSuggestions } from "@/utils/converter";

const SearchForm = () => {
  const [suggestions, setSuggestions] = useState([]);
  const [valueInput, setValueInput] = useState("");
  const [isHandling, setIsHandling] = useState(false);
  const router = useRouter();
  const wrapperRef = useRef(null);

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [])

  const handleClickOutside = (event) => {
    const { current: wrap } = wrapperRef;
    if (wrap && !wrap.contains(event.target)) {
      setSuggestions([]);
    }
  }

  const handleSearchChange = async (e) => {
    const { value } = e.target;
    setValueInput(value);
    console.log(suggestions, "data suggestions");

    setSuggestions([]); //clear suggsetions when input value is empty
    const res = await fetch(`${BASE_URL}/api/buildings/suggestion?paramsQuery=${value}`);
    const filtered = await res.json();
    setSuggestions(mapListSuggestions(filtered.results));
  };

  const suggestionBoxStyle =
    suggestions.length < 4
      ? "top-[196px] left-0 right-0 mx-auto md:top-[196px]"
      : "mt-[475px] left-0 right-0 mx-auto md:mt-[415px] sm:mt-[450px] z-1";

  const suggestionBoxClassStyle = "top-0 mt-[140px] left-0 right-0 mx-auto md:mt-[230px] sm:mt-[140px] lg:mt-[190px] z-1";

  const suggestionBoxInlineStyle = {
    zIndex: 1,
    '@media (min-width: 700px) and (max-width: 846px)' : { marginTop:'50px' }
  };

  const handleSuggestionsClick = (data) => {
    setValueInput(data.name);
    setSuggestions([]);
  }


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
    <div ref={wrapperRef} className="w-[250px] md:w-[579px] h-[60px] pl-0 md:pl-5 pr-2.5 py-5 bg-white rounded-lg justify-start items-center gap-3 inline-flex">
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
        <div style={ suggestionBoxInlineStyle }
          className={`w-full md:w-[563px] bg-white rounded-lg shadow absolute ${suggestionBoxClassStyle}`}
        >
          {suggestions.map((data, idx) => (
             (typeof data !== 'string') ? (
              <li
                className="w-full md:w-[563px] p-3 rounded-lg justify-start items-center gap-3 inline-flex"
                key={idx}
                onClick={() => handleSuggestionsClick(data.name)}
              >
                  {data?.coverPhoto ? (
                    <div className="w-[50px] relative">
                      <Image
                        className="w-[50px] h-[50px] rounded-xl"
                        src={data?.coverPhoto?.url}
                        alt="Location Photo"
                        width={50}
                        height={50}
                      />
                    </div>
                  ) : (
                    <div className="w-4 relative">
                      <Image
                          src={LocationDropdown}
                          alt="Location Icon"
                          />
                    </div>
                    )
                  }
                <div className="w-full md:w-[385px] text-sm md:text-base text-gray-800 font-normal leading-normal">
                  { data?.type?.join(" and ") } { data?.sellingStatus == "Selling Now" ? "For Sale" : data?.sellingStatus}
                  <div className="self-stretch text-zinc-500 text-base font-normal leading-normal">
                    {data.geographicAddress}
                  </div>
                </div>
              </li>
            ) : (
              <li
                className="w-full md:w-[563px] h-12 p-3 rounded-lg justify-start items-center gap-3 inline-flex"
                key={idx}
                onClick={() => handleSuggestionsClick(data)}
              >
                <div className="w-4 h-4 relative my-5">
                  <Image
                    className="w-4 h-4 left-0 top-0 absolute"
                    src={LocationDropdown}
                    alt="Location Icon"
                  />
                </div>
                <div className="my-5 w-full md:w-[385px] text-sm md:text-base text-gray-800 font-normal leading-normal">
                  {data}
                </div>
              </li>
            )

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