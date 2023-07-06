import React, {useState} from 'react'
import Spinner from "../components/utils/Spinner"
import {useRouter} from "next/navigation"

const SearchForm = () => {
  const [valueInput, setValueInput] = useState("");
  const [isHandling, setIsHandling] = useState(false);
  const router = useRouter()
  console.log(valueInput, "input value")
  const clicked = (params) => {
    if(valueInput === ""){
      alert("Please insert a Search value")
    } else {
      setIsHandling(true);
      // alert(params) //to handle data
      // router.push(`/pages/search-page?search=${params}`)
      const url = `/pages/search-page?searchQuery=${params}`;
      router.push(url);
      setTimeout(() => {
        setIsHandling(false);
      }, 5000);
      setValueInput("");
    }
  };

  return (
    <div className="w-[250px] md:w-[579px] h-[60px] pl-0 md:pl-5 pr-2.5 py-5 bg-white rounded-lg justify-start items-center gap-3 inline-flex">
      <div className="w-1 md:w-5 h-5 relative">
        <div className="w-1 md:w-5 h-5 left-0 top-0 absolute"></div>
      </div>
      <input
        className="focus:outline-none grow shrink basis-0 text-zinc-500 text-[12px] md:text-[24px] font-normal leading-normal"
        placeholder="Enter city, location, condo..."
        // type="text"
        onChange={(e) => {
          setValueInput(e.target.value);
        }}
        value={valueInput}
      />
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
