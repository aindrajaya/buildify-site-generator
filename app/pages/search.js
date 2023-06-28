"use client";
import React, {useEffect, useState} from "react";
import Image from "next/image";
import Map from "../../public/assets/images/map.png";
import Navbar from "../../components/Navbar";
import Search from "../../components/Search";
import SearchList from "../../components/SearchList";
import rawData from "../../rawData"

export default function SearchPage({query}) {
  /**
   * page
   * pages
   * perPage
   * results
   * total
   */
  const [buildings, setBuildings] = useState({
    page: 0,
    pages: 0,
    perPage: 0,
    results: [{
      objectID: "",
      coverPhoto: {
        url: "",
      },
      name: "",
      geographicAddress: "",
      startPrice: 0,
      region: "",
      state: ""
    }],
    total: 0
  })
  const [getError, setGetError] = useState()
  const [isLoading, setIsLoading] = useState(false)

  useEffect( () => {
    const getData = async () => {
      try {
        const res = await fetch(`http://localhost:3000/api/buildings?paramsQuery=${query}`);
        // const res = await fetch(`https://buildify-site-generator.vercel.app/api/buildings?paramsQuery=${query}`);
        const data = await res.json()
        console.log(data, "get with query")
        // if(data.error) setGetError(data.error)
        setBuildings(data)
        setIsLoading(false)
      } catch (error) {
        console.error(error)
      }
    }
    // setIsLoading(true)
    getData()
    // setBuildings(rawData)
  }, [query])

  return (
    // <div className="bg-white">
    //   <div className="fixed w-full z-10 block">
    //     <Navbar />
    //     <Search />
    //   </div>

    //   <div className="grid grid-cols-2 md:grid-cols-2 gap-8">
    //     <div className="relative right-0">
    //       <Image className="fixed w-1/2" src={Map} alt="Map" />
    //     </div>
    //     <SearchList />
    //   </div>
    // </div>
    <div className="bg-white flex flex-col">
      <div className="relative w-full z-10 block">
        <Navbar />
        <Search />
      </div>

      <div className="flex flex-wrap">
        {/* <MapLayer /> */}
        <div className="relative w-full lg:w-1/2">
          <div className="sticky top-0 overflow-hidden">
            <Image className="w-full object-cover" src={Map} alt="Map" />
          </div>
        </div>
        <div className="overflow-y-auto w-full lg:w-1/2">
          <SearchList buildings={buildings} error={getError} isLoading={isLoading} setIsLoading={setIsLoading}/>
        </div>
      </div>
    </div>
  ); 
}