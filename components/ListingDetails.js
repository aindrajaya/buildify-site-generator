import React, { useEffect, useState } from "react";
import RequestAccess from "./Modal/RequestAcces";
import ConfirmationDialog from "./Modal/ConfirmationDialog";
import UnitName from "./Modal/UnitName";

//Utils
import { LoadingSpinner } from "../components/utils/LoadingSpinner";
import CardSkeletonSingle from "./utils/CardSkeletonSingle";
import Link from "next/link";
import Image from "next/image";
import FormPhoto from "../public/assets/images/form-photo.png";
import Canada from "../public/assets/images/canada.png";
import TickSquare from "../public/assets/images/tick-square.png";
import Sms from "../public/assets/images/sms.png";
import Loc from "../public/assets/images/location.png";
import Call from "../public/assets/images/call.png";
import Arrow1 from "../public/assets/images/arrow-down-form.png";
import Arrow2 from "../public/assets/images/arrow-down.png";
import ArrowLeft from "../public/assets/icons/arrowleft.svg"
import Pen from "../public/assets/icons/pen.svg"
import Featured1 from "../public/assets/images/featured1.png";
import Featured2 from "../public/assets/images/featured2.png";
import Featured3 from "../public/assets/images/featured3.png";
import Featured4 from "../public/assets/images/featured4.png";
import Designer from "../public/assets/icons/designer.svg"
import Developer from "../public/assets/icons/developer.svg"

import CardSlider from "./CardSlider";
import MarkerInfoWindow from "./MapComponent/MarkerInfoWindow";


const cardDataFeatured = [
  { id: 1, imageSrc: Featured1 },
  { id: 2, imageSrc: Featured2 },
  { id: 3, imageSrc: Featured3 },
  { id: 4, imageSrc: Featured4 },
  { id: 5, imageSrc: Featured1 },
  { id: 6, imageSrc: Featured2 },
  { id: 7, imageSrc: Featured3 },
  { id: 8, imageSrc: Featured4 },
  { id: 9, imageSrc: Featured1 },
  { id: 10, imageSrc: Featured2 },
  { id: 11, imageSrc: Featured3 },
  { id: 12, imageSrc: Featured4 },
];

const ListingDetails = ({ data, singleData }) => {
  // console.log(data, "from listing details component")
  let dataIdNew = data;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [dataFromServer, setDataFromServer] = useState({
    region: "",
    name: "",
    coverPhoto: {
      url: "",
    },
    geographicAddress: "",
    startPrice: 0,
    summary: "",
    type: "",
    ccOrMaintFee: 0,
    completionDate: "",
    parkingCost: 0,
    amenities: [],
    _geoloc: {
      lat: 0,
      lng: 0,
    },
  });
  console.log(
    dataFromServer,
    "get data detiails from listing details component"
  );

  const [featuredItems, setFeaturedItems] = useState()

  const getFeaturedData = async () => {
    try {
      // const res  = await fetch(`http://localhost:3000/api/listings/featured`)
      const res = await fetch(`https://buildify-site-generator.vercel.app/api/listings/featured`);
      const data = await res.json()
      setFeaturedItems(data)
    } catch (error) {
      console.log(error, "error to fetch in feature slide listing")
    }
  }

  useEffect(() => {
    getFeaturedData()
  }, [])

  useEffect(() => {
    setIsLoading(true);
    async function fetchData() {
      try {
        const response = await fetch(
          `http://localhost:3000/api/buildings/detailbuilding?id=${dataIdNew}`
        );
        // const response = await fetch(
        //   `https://buildify-site-generator.vercel.app/api/buildings/detailbuilding?id=${dataIdNew}`
        // );
        const data = await response.json();
        setDataFromServer(data);
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }
    fetchData();
  }, [data, dataIdNew]);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="max-w-full mx-auto p-4 md:p-8 flex flex-col justify-start items-start">
      {/* Header */}
      <div className="self-stretch pb-2 flex-col justify-start items-start gap-4 flex">
        <div className="px-8 md:px-4 lg:px-8 justify-start items-center gap-4 md:gap-2 lg:gap-10 flex">
          <div className="p-0 rounded-lg justify-start items-center gap-2 flex">
            <div className="w-6 h-6 md:w-[20px] md:h-[20px] relative">
              {/* <div className="w-6 h-6 left-0 top-0 absolute bg-gray-800" /> */}
              <Image 
                src={ArrowLeft}
                alt="arrow left"
              />
            </div>
            <Link href={"/pages/search-page"}>
              <div className="text-gray-800 text-lg md:text-base font-medium leading-normal">
                Back to search
              </div>
            </Link>
          </div>
          <div className="p-0 justify-start items-center gap-2 md:gap-1 lg:gap-[4px] flex">
            <div className="text-zinc-500 text-base md:text-sm font-normal leading-tight">
              {isLoading ? <CardSkeletonSingle /> : dataFromServer.region}
            </div>
            <div className="w-4 h-4 md:w-[20px] md:h-[20px] relative">
              <Image 
                src={Pen}
                alt="arrow left"
              />
              {/* <div className="w-4 h-4 left-0 top-0 absolute bg-zinc-300" /> */}
            </div>
            <div className="text-zinc-700 text-base md:text-sm font-medium leading-tight">
              {isLoading ? <CardSkeletonSingle /> : dataFromServer.name}
            </div>
          </div>
        </div>
        <div className="self-stretch px-8 md:px-4 lg:px-8 bg-white rounded-lg justify-start items-center gap-4 md:gap-2 lg:gap-8 flex">
          <img
            className="w-full h-[360px] object-cover rounded-lg"
            src={`${
              isLoading
                ? "https://via.placeholder.com/668x360"
                : dataFromServer.coverPhoto?.url
            }`}
            alt="Placeholder"
          />
          {/* <div className="w-8 h-8 md:w-10 md:h-10 p-2 bg-black bg-opacity-40 rounded-lg justify-center items-center gap-2 flex">
            <div className="w-4 h-4 md:w-6 md:h-6 relative">
              <div className="w-4 h-4 left-0 top-0 absolute bg-white rounded-lg" />
            </div>
          </div>
          <div className="p-2 bg-black bg-opacity-40 rounded-lg justify-center items-center gap-2 flex">
            <div className="text-white text-base md:text-sm font-medium leading-tight">02/16</div>
          </div>
          <div className="w-8 h-8 md:w-10 md:h-10 p-2 bg-black bg-opacity-40 rounded-lg justify-center items-center gap-2 flex">
            <div className="w-4 h-4 md:w-6 md:h-6 relative">
              <div className="w-4 h-4 left-0 top-0 absolute bg-white rounded-lg" />
            </div>
          </div> */}
        </div>
      </div>

      {/* Name and Price */}
      {/* <div className="self-stretch px-8 pt-4 pb-8 border-t border-gray-200 flex-col md:flex-row md:justify-between items-start md:gap-12">
        <div className="p-0 flex-col justify-start items-start gap-12">
          <div className="h-16 flex-col justify-start items-start gap-2 mb-4">
            <div className="text-gray-800 text-2xl font-medium leading-loose">
              {isLoading ? <CardSkeletonSingle /> : dataFromServer.name}
            </div>
            <div className="text-zinc-500 text-base font-normal leading-normal">
              {isLoading ? (
                <CardSkeletonSingle />
              ) : (
                dataFromServer.geographicAddress
              )}
            </div>
          </div>
          <div className="h-6 flex-col justify-start items-start gap-2 mb-4">
            <div>
              <div className="text-zinc-500 text-base font-normal leading-tight">
                Start From:
              </div>
              <span className="text-gray-800 text-base font-medium leading-tight">
                ${" "}
                {isLoading ? (
                  <LoadingSpinner />
                ) : (
                  dataFromServer.startPrice || "Not Showed"
                )}
              </span>
            </div>
          </div>
        </div>
        <div className="w-full md:w-160px px-6 py-4 bg-blue-600 rounded-lg justify-center items-center gap-12 flex md:mt-12">
          <div className="text-white text-base font-medium leading-normal">
            Request to Apply
          </div>
        </div>
      </div> */}
      {/* <div className="self-stretch px-8 pt-4 pb-8 border-t border-gray-200 flex-col md:flex-row md:justify-between items-start md:gap-12">
        <div className="p-0 flex-col justify-start items-start gap-12">
          <div className="h-16 flex-col justify-start items-start gap-2 mb-4">
            <div className="text-gray-800 text-2xl font-medium leading-loose">
              {isLoading ? <CardSkeletonSingle /> : dataFromServer.name}
            </div>
            <div className="text-zinc-500 text-base font-normal leading-normal">
              {isLoading ? <CardSkeletonSingle /> : dataFromServer.geographicAddress}
            </div>
          </div>
          <div className="h-6 flex-col justify-start items-start gap-2 mb-4">
            <div>
              <div className="text-zinc-500 text-base font-normal leading-tight">
                Start From:
              </div>
              <span className="text-gray-800 text-base font-medium leading-tight">
                ${" "}
                {isLoading ? (
                  <LoadingSpinner />
                ) : (
                  dataFromServer.startPrice || "Not Showed"
                )}
              </span>
            </div>
          </div>
        </div>
        <div className="w-full md:w-160px px-6 py-4 bg-blue-600 rounded-lg justify-center items-center gap-12 flex md:mt-12">
          <div className="text-white text-base font-medium leading-normal">
            Request to Apply
          </div>
        </div>
      </div> */}
      <div className="self-stretch px-8 pt-4 pb-8 border-t border-gray-200 grid md:grid-cols-5 gap-8 items-start">
        <div className="col-span-3">
          <div className="flex-col justify-start items-start gap-2 mb-4">
            <div className="text-gray-800 text-2xl font-medium leading-loose">
              {isLoading ? <CardSkeletonSingle /> : dataFromServer.name}
            </div>
            <div className="text-zinc-500 text-base font-normal leading-normal">
              {isLoading ? <CardSkeletonSingle /> : dataFromServer.geographicAddress}
            </div>
          </div>
          <div className="h-6 flex-col justify-start items-start gap-2 mb-4">
            <div>
              <div className="text-zinc-500 text-base font-normal leading-tight">
                Start From:
              </div>
              <span className="text-gray-800 text-base font-medium leading-tight">
                ${" "}
                {isLoading ? (
                  <LoadingSpinner />
                ) : (
                  dataFromServer.startPrice || "Not Showed"
                )}
              </span>
            </div>
          </div>
        </div>
        <div className="col-span-2">
          <div className="w-full px-6 py-4 bg-blue-600 rounded-lg justify-center items-center gap-12 flex">
            <div className="text-white text-base font-medium leading-normal">
              Request to Apply
            </div>
          </div>
        </div>
      </div>




      {/* Description */}
      <div className="self-stretch p-8 border-t border-gray-200 flex-col justify-start items-start gap-4">
        <div className="self-stretch text-gray-800 text-2xl font-medium leading-normal">
          Property Details
        </div>
        <div className="self-stretch">
          <span className="text-zinc-500 text-base font-normal leading-normal">
            {isLoading ? <CardSkeletonSingle /> : dataFromServer.summary}
            {/* Welcome to Coastal Recharge - the very first home in the Overmoon collection! With 2518 square feet of immaculate interior space, this home is light, airy, and comfortable all at once. Its 5 bedroom, 2.5 bathroom layout is a perfect gathering place for up to 12 people.
            <br/><br/>
            Location, location, location. This home sits in a community of new builds just two blocks away from A1A and four blocks from the sand. From here, you’re within easy striking distance of dozens of restaurants and half a mile from Publix Super Market... */}
          </span>
          <span className="text-zinc-500 text-base font-normal leading-normal">
            {" "}
          </span>
          <span className="text-blue-600 text-base font-medium leading-normal">
            See more
          </span>
        </div>
      </div>

      {/* Partners */}
      <div className="self-stretch p-8 bg-white border-t border-gray-200 flex-col justify-start items-start gap-4 text-center md:text-left">
        <div className="self-stretch text-gray-800 text-2xl font-medium leading-normal">
          Partners
        </div>
        <div className="self-stretch p-0 justify-start items-center gap-8 flex flex-col md:flex-row mt-8 md:mt-0">
          <div className="px-2 flex-col justify-start items-center gap-2 inline-flex">
            {/* <div className="w-12 h-12 bg-black bg-opacity-5 rounded-lg border border border-gray-100" /> */}
            <Image 
              src={Designer}
              alt="designer partner"
            />
            {/* <div className="p-0 flex-col justify-start items-center gap-2 flex">
              <div className="text-center text-gray-800 text-base font-medium leading-tight">
                Designer
              </div>
              <div className="text-center text-zinc-500 text-sm font-normal leading-none">
                General Motors
              </div>
            </div> */}
          </div>
          <div className="px-2 flex-col justify-start items-center gap-2 inline-flex">
            {/* <div className="w-12 h-12 bg-black bg-opacity-5 rounded-lg border border border-gray-100" /> */}
            <Image 
              src={Developer}
              alt="developer partner"
            />
            {/* <div className="p-0 flex-col justify-start items-center gap-2 flex">
              <div className="text-center text-gray-800 text-base font-medium leading-tight">
                Developer
              </div>
              <div className="text-center text-zinc-500 text-sm font-normal leading-none">
                Valero Energy
              </div>
            </div> */}
          </div>
          <div className="px-2 flex-col justify-start items-center gap-2 inline-flex">
            {/* <div className="w-12 h-12 bg-black bg-opacity-5 rounded-lg border border border-gray-100" /> */}
            <Image 
              src={Designer}
              alt="designer partner"
            />
            {/* <div className="p-0 flex-col justify-start items-center gap-2 flex">
              <div className="text-center text-gray-800 text-base font-medium leading-tight">
                Designer
              </div>
              <div className="text-center text-zinc-500 text-sm font-normal leading-none">
                ConocoPhillips
              </div>
            </div> */}
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="self-stretch p-8 border-t border-gray-200 flex-col justify-start items-center gap-4 text-center md:text-left">
        <div className="self-stretch text-gray-800 text-2xl font-medium leading-normal">
          Information
        </div>
        {/* It must be column view */}
        <div className="self-stretch p-0 flex-col justify-start items-start gap-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 md:mt-0">
            {/* First column */}
            <div className="p-0 flex-col justify-start items-start gap-2">
              <div className="self-stretch text-zinc-700 text-base font-medium leading-normal">
                Home Type
              </div>
              <div className="self-stretch text-zinc-500 text-base font-normal leading-normal">
                {isLoading ? <CardSkeletonSingle /> : dataFromServer.type}
              </div>
            </div>
            <div className="p-0 flex-col justify-start items-start gap-2">
              <div className="self-stretch text-zinc-700 text-base font-medium leading-normal">
                Total Parking
              </div>
              <div className="self-stretch text-zinc-500 text-base font-normal leading-normal">
                {isLoading ? (
                  <CardSkeletonSingle />
                ) : (
                  dataFromServer.parkingCost || "0"
                )}
              </div>
            </div>
            <div className="p-0 flex-col justify-start items-start gap-2">
              <div className="self-stretch text-zinc-700 text-base font-medium leading-normal">
                Maintenance
              </div>
              <div className="self-stretch text-zinc-500 text-base font-normal leading-normal">
                {isLoading ? (
                  <CardSkeletonSingle />
                ) : (
                  `$ ` + dataFromServer.ccOrMaintFee
                )}
              </div>
            </div>
            {/* Second Column */}
            <div className="p-0 flex-col justify-start items-start gap-2">
              <div className="self-stretch text-zinc-700 text-base font-medium leading-normal">
                Estimated Completion
              </div>
              <div className="self-stretch text-zinc-500 text-base font-normal leading-normal">
                {isLoading ? (
                  <CardSkeletonSingle />
                ) : (
                  dataFromServer.completionDate || "TBA"
                )}
              </div>
            </div>
            <div className="p-0 flex-col justify-start items-start gap-2">
              <div className="self-stretch text-zinc-700 text-base font-medium leading-normal">
                Property Taxes
              </div>
              <div className="self-stretch text-zinc-500 text-base font-normal leading-normal">
                TBA
              </div>
            </div>
            <div className="p-0 flex-col justify-start items-start gap-2">
              <div className="self-stretch text-zinc-700 text-base font-medium leading-normal">
                Other Option
              </div>
              <div className="self-stretch text-zinc-500 text-base font-normal leading-normal">
                Add here
              </div>
            </div>
            {/* Third column */}
            <div className="p-0 flex-col justify-start items-start gap-2">
              <div className="self-stretch text-zinc-700 text-base font-medium leading-normal">
                Other Option
              </div>
              <div className="self-stretch text-zinc-500 text-base font-normal leading-normal">
                Add here
              </div>
            </div>
            <div className="p-0 opacity-0 flex-col justify-start items-start gap-2">
              <div className="self-stretch text-zinc-700 text-base font-medium leading-normal">
                Home Type
              </div>
              <div className="self-stretch text-zinc-500 text-base font-normal leading-normal">
                Condo
              </div>
            </div>
            <div className="p-0 opacity-0 flex-col justify-start items-start gap-2">
              <div className="self-stretch text-zinc-700 text-base font-medium leading-normal">
                Home Type
              </div>
              <div className="self-stretch text-zinc-500 text-base font-normal leading-normal">
                Condo
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Amenities */}
      <div className="self-stretch p-8 border-t border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex-col justify-start items-start gap-4">
          <div className="text-gray-800 text-2xl font-medium leading-normal">
            Amenities
          </div>
          <div className="flex-col justify-start items-start gap-6">
            <div className="flex justify-start items-start gap-4">
              {dataFromServer.amenities?.slice(0, 3).map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-start items-center gap-4"
                >
                  <div className="w-6 h-6 bg-black bg-opacity-5 rounded-lg" />
                  <div className="text-zinc-500 text-base font-normal leading-normal">
                    {item}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-start items-start gap-4">
              {dataFromServer.amenities?.slice(3, 7).map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-start items-center gap-4"
                >
                  <div className="w-6 h-6 bg-black bg-opacity-5 rounded-lg" />
                  <div className="text-zinc-500 text-base font-normal leading-normal">
                    {item}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-start items-start gap-4">
              {dataFromServer.amenities?.slice(7, 11).map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-start items-center gap-4"
                >
                  <div className="w-6 h-6 bg-black bg-opacity-5 rounded-lg" />
                  <div className="text-zinc-500 text-base font-normal leading-normal">
                    {item}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Additional Info 1 */}
      <div className="self-stretch p-8 border-t border-gray-200 grid grid-cols-1 gap-4">
        <div className="text-gray-800 text-2xl font-medium leading-normal">
          Additional Information
        </div>
        <div className="flex-col justify-start items-start gap-4 w-full">
          <div className="grid grid-cols-2 gap-6 w-full">
            {/* First column */}
            <div className="flex-col justify-start items-start gap-2">
              <div className="text-zinc-700 text-base font-medium leading-normal">
                Extended Deposit Structure
              </div>
              <div className="text-zinc-500 text-base font-normal leading-normal">
                $10,000 Bank Draft (with worksheet submission)
                <br />
                Balance of 5% in 30 days
                <br />
                5% on April 14, 2023
                <br />
                5% on April 15, 2024
                <br />
                5% on occupancy
              </div>
            </div>
            {/* Second Column */}
            <div className="flex-col justify-start items-start gap-2">
              <div className="text-zinc-700 text-base font-medium leading-normal">
                Free Assignment (Legal fee +HST applies)
              </div>
              <div>
                <span className="text-zinc-700 text-base font-normal leading-normal">
                  Parking:{" "}
                </span>
                <span className="text-zinc-500 text-base font-normal leading-normal">
                  $68,000 60,000*Currently available for suites 600 sf and
                  larger. Other suites will be waitlisted
                  <br />
                </span>
                <span className="text-zinc-700 text-base font-normal leading-normal">
                  Locker:{" "}
                </span>
                <span className="text-zinc-500 text-base font-normal leading-normal">
                  $6,000
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floor Plans */}
      <div className="self-stretch p-4 md:p-8 border-t border-gray-200 flex-col justify-start items-start gap-4 sm:gap-8 flex">
        {/* <div className="self-stretch text-gray-800 text-2xl md:text-4xl font-medium leading-normal">Floor Plans</div> */}
        <h2 className="text-gray-800 text-2xl md:text-4xl font-medium leading-normal">
          Floor Plans
        </h2>

        <div className="self-stretch p-0 flex-col justify-start items-start flex relative">
          {/* The blur layer */}
          <div className="absolute inset-0 bg-white bg-opacity-30 backdrop-filter backdrop-blur-md"></div>

          <div className="self-stretch pb-2 flex flex-wrap">
            <div className="p-0 border border-gray-200 justify-start items-start flex mb-4 sm:mb-0">
              <div className="px-1 py-2 border border-blue-600 justify-start items-start gap-2 flex">
                <div className="text-zinc-700 text-lg md:text-xl font-bold leading-tight">
                  For Sale (4)
                </div>
              </div>
              <div className="px-1 py-2 border justify-start items-start gap-2 flex">
                <div className="text-zinc-500 text-lg md:text-xl font-medium leading-tight">
                  Already Sold
                </div>
              </div>
            </div>
            <div className="p-0 justify-start items-start gap-2 flex">
              <div className="p-0 justify-start items-center gap-2 flex">
                <div className="px-1 py-2 rounded-lg border border-gray-200 justify-start items-center gap-2 flex">
                  <div className="text-zinc-700 text-lg md:text-xl font-medium leading-tight">
                    3 Bed (4)
                  </div>
                  <div className="w-4 h-4 relative">
                    <div className="w-3 h-3 left-0 top-0 absolute"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="h-auto p-2 bg-white rounded-lg shadow border border-neutral-100 flex-col sm:flex-row justify-start items-start flex">
            <div className="self-stretch h-10 px-1 py-4 rounded-lg justify-start items-center gap-2 flex mb-2 sm:mb-0">
              <div className="text-zinc-500 text-lg md:text-xl font-normal leading-tight">
                All (8)
              </div>
            </div>
            <div className="self-stretch h-10 px-1 py-4 bg-neutral-100 rounded-lg justify-start items-center gap-2 flex mb-2 sm:mb-0">
              <div className="text-zinc-500 text-lg md:text-xl font-normal leading-tight">
                2 Bed (6)
              </div>
            </div>
            <div className="self-stretch h-10 px-1 py-4 rounded-lg justify-start items-center gap-2 flex">
              <div className="text-zinc-500 text-lg md:text-xl font-normal leading-tight">
                3 Bed (4)
              </div>
            </div>
          </div>
          {/* Item 1 */}
          <div className="self-stretch py-6 pl-4 md:py-8 border border-gray-200 justify-start items-center gap-6 sm:flex-row inline-flex">
            <div className="w-16 h-16 md:w-24 md:h-24 bg-black bg-opacity-5 rounded-lg"></div>
            <div className="flex-grow flex-shrink-0 p-0 flex-col justify-start items-start gap-2 ml-0 sm:ml-4">
              <div className="self-stretch h-8 p-0 flex-col justify-start items-start gap-2 flex">
                <div className="self-stretch text-zinc-700 text-lg md:text-xl font-medium leading-normal">
                  Add Unit Name Here
                </div>
                <div className="self-stretch p-0 justify-start items-center gap-2 inline-flex mb-4">
                  <div className="p-0 justify-start items-center gap-2 flex">
                    <div className="w-3 h-3 left-1.33 top-1.33 absolute"></div>
                    <div className="text-zinc-500 text-base md:text-lg font-normal leading-tight">
                      2 bath
                    </div>
                  </div>
                  <div className="p-0 justify-start items-center gap-2 flex">
                    <div className="w-4 h-4 relative"></div>
                    <div className="text-zinc-500 text-base md:text-lg font-normal leading-tight">
                      2 beds
                    </div>
                  </div>
                  <div className="p-0 justify-start items-center gap-2 flex">
                    <div className="w-4 h-4 relative"></div>
                    <div className="text-zinc-500 text-base md:text-lg font-normal leading-tight">
                      2,200 sq.ft.
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-40 mt-8 md:w-72 text-zinc-700 text-lg md:text-xl font-medium leading-normal">
                $350,000
              </div>
            </div>
            <div className="w-4 h-4 md:w-6 md:h-6 relative">
              <div className="w-4 h-4 left-0 top-0 absolute"></div>
            </div>
          </div>

          {/* Item 2 */}
          <div className="self-stretch py-6 pl-4 md:py-8 border border-gray-200 justify-start items-center gap-6 sm:flex-row inline-flex">
            <div className="w-16 h-16 md:w-24 md:h-24 bg-black bg-opacity-5 rounded-lg"></div>
            <div className="flex-grow flex-shrink-0 p-0 flex-col justify-start items-start gap-2 ml-0 sm:ml-4">
              <div className="self-stretch h-8 p-0 flex-col justify-start items-start gap-2 flex">
                <div className="self-stretch text-zinc-700 text-lg md:text-xl font-medium leading-normal">
                  Add Unit Name Here
                </div>
                <div className="self-stretch p-0 justify-start items-center gap-2 inline-flex">
                  <div className="p-0 justify-start items-center gap-2 flex">
                    <div className="w-3 h-3 left-1.33 top-1.33 absolute"></div>
                    <div className="text-zinc-500 text-base md:text-lg font-normal leading-tight">
                      2 bath
                    </div>
                  </div>
                  <div className="p-0 justify-start items-center gap-2 flex">
                    <div className="w-4 h-4 relative"></div>
                    <div className="text-zinc-500 text-base md:text-lg font-normal leading-tight">
                      2 beds
                    </div>
                  </div>
                  <div className="p-0 justify-start items-center gap-2 flex">
                    <div className="w-4 h-4 relative"></div>
                    <div className="text-zinc-500 text-base md:text-lg font-normal leading-tight">
                      2,200 sq.ft.
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-40 mt-8 md:w-72 text-zinc-700 text-lg md:text-xl font-medium leading-normal">
                $350,000
              </div>
            </div>
            <div className="w-4 h-4 md:w-6 md:h-6 relative">
              <div className="w-4 h-4 left-0 top-0 absolute"></div>
            </div>
          </div>

          {/* Item 3 */}
          <div className="self-stretch py-6 pl-4 md:py-8 border border-gray-200 justify-start items-center gap-6 sm:flex-row inline-flex">
            <div className="w-16 h-16 md:w-24 md:h-24 bg-black bg-opacity-5 rounded-lg"></div>
            <div className="flex-grow flex-shrink-0 p-0 flex-col justify-start items-start gap-2 ml-0 sm:ml-4">
              <div className="self-stretch h-8 p-0 flex-col justify-start items-start gap-2 flex">
                <div className="self-stretch text-zinc-700 text-lg md:text-xl font-medium leading-normal">
                  Add Unit Name Here
                </div>
                <div className="self-stretch p-0 justify-start items-center gap-2 inline-flex">
                  <div className="p-0 justify-start items-center gap-2 flex">
                    <div className="w-3 h-3 left-1.33 top-1.33 absolute"></div>
                    <div className="text-zinc-500 text-base md:text-lg font-normal leading-tight">
                      2 bath
                    </div>
                  </div>
                  <div className="p-0 justify-start items-center gap-2 flex">
                    <div className="w-4 h-4 relative"></div>
                    <div className="text-zinc-500 text-base md:text-lg font-normal leading-tight">
                      2 beds
                    </div>
                  </div>
                  <div className="p-0 justify-start items-center gap-2 flex">
                    <div className="w-4 h-4 relative"></div>
                    <div className="text-zinc-500 text-base md:text-lg font-normal leading-tight">
                      2,200 sq.ft.
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-40 mt-8 md:w-72 text-zinc-700 text-lg md:text-xl font-medium leading-normal">
                $350,000
              </div>
            </div>
            <div className="w-4 h-4 md:w-6 md:h-6 relative">
              <div className="w-4 h-4 left-0 top-0 absolute"></div>
            </div>
          </div>

          {/* Button Register to View, will call modal */}
          <button
            onClick={setIsModalOpen}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          >
            <div className="h-2 px-6 py-2 md:py-12 bg-blue-600 rounded-lg justify-start items-center gap-2 inline-flex">
              <div className="text-white text-base md:text-lg font-medium leading-tight">
                Register to View
              </div>
            </div>
          </button>
        </div>
        <RequestAccess isOpen={isModalOpen} onClose={closeModal} />

        {/* Trial Modal */}
        {/* <ConfirmationDialog isOpen={isModalOpen} onClose={closexModal} /> */}
        {/* <UnitName isOpen={isModalOpen} onClose={closeModal}  /> */}
        <div className="p-0 rounded-lg justify-start items-center gap-2 inline-flex">
          <div className="text-blue-600 text-base md:text-lg font-medium leading-normal">
            See More
          </div>
        </div>
      </div>

      {/* Lead */}
      <div className="self-stretch h-auto p-8 border-t border-gray-200 flex-col justify-start items-start flex">
        <div className="self-stretch p-6 bg-blue-600 bg-opacity-10 rounded-lg flex-col justify-start items-start gap-8">
          <div className="h-auto p-0 mb-6 flex-col justify-start items-start gap-2">
            <div className="self-stretch text-gray-800 text-xl font-medium leading-loose">
              Register for information on new projects
            </div>
            <div className="self-stretch text-zinc-600 text-base font-normal leading-normal">
              Get priority access to receive the best available floor plans and
              lowest pricing ahead of the general public
            </div>
          </div>
          <div className="w-full sm:w-auto p-0 justify-start items-start gap-4 flex flex-col md:flex-row">
            <div className="w-[100%] grow shrink basis-0 h-12 px-4 py-2 bg-white rounded-lg border border-gray-200 justify-start items-center gap-2 flex">
              <div className="text-zinc-500 text-base font-normal leading-tight">
                Enter email address
              </div>
            </div>
            <div className="w-[100%] sm:w-36 px-6 py-3 bg-blue-600 rounded-lg justify-start items-center gap-2 flex">
              <div className="text-white text-base font-medium leading-tight">
                Sign in
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Local Information */}
      <div className="self-stretch h-112 p-8 border-t border-gray-200 flex-col justify-start items-start gap-6 sm:gap-8 flex">
        <div className="self-stretch text-gray-800 text-2xl font-medium leading-normal">
          Where it`ll be
        </div>
        <div className="w-full h-56 sm:h-80 relative">
          {/* <img
            className="w-full h-full rounded-lg"
            src="https://via.placeholder.com/676x340"
            alt="Location"
          /> */}
          <div className="h-full">
            <MarkerInfoWindow 
              singleData={singleData}
            />
          </div>
          
          <div className="w-48 sm:w-64 h-40 sm:h-48 p-2 sm:p-4 left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 absolute flex-col justify-center items-center gap-2">
            <div className="px-4 py-2 bg-white rounded-lg shadow flex-col justify-center items-center gap-2">
              <div className="text-center text-gray-800 text-lg sm:text-xl font-normal leading-normal">
                1245 E Ave Oakland
              </div>
            </div>
            <div className="w-16 sm:w-24 h-16 sm:h-24 relative">
              <div className="w-full h-full bg-blue-600 bg-opacity-10 rounded-full"></div>
              <div className="w-9 sm:w-12 h-9 sm:h-12 left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 absolute">
                <div className="w-full h-full bg-blue-600 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Form  */}
      <div className="w-full p-0 bg-blue-600 bg-opacity-10 justify-center items-center sm:flex">
        <div className="w-full max-w-xl my-4 p-8 bg-white rounded-xl shadow flex-col justify-start items-start gap-2">
          <div className=" justify-start items-start mb-4">
            <div className="text-gray-800 text-xl font-medium leading-7">
              Download Floor Plans & Prices
            </div>
          </div>
          <div className="self-stretch mt-10 p-0 justify-start items-center gap-4 flex mb-4">
            <div className="w-12 h-12 relative">
              <Image
                className="w-12 h-12 rounded-[80px]"
                src={FormPhoto}
                alt="Card 1"
              />
            </div>
            <span className="flex-grow flex-shrink-0 p-0 flex-col justify-start items-start gap-1">
              <div className="self-stretch text-gray-800 text-lg font-medium leading-normal">
                Sallie Johnson
              </div>
              <div className="self-stretch text-zinc-500 text-base font-normal leading-tight">
                Home Owner/Agent
              </div>
            </span>
          </div>

          <div className="self-stretch p-0 flex-col justify-start items-start gap-4">
            <div className="self-stretch h-12 px-4 py-[12px] bg-neutral-100 rounded-lg border border-blue-600 justify-start items-center gap-[12px] mb-4">
              <div className="text-gray-800 text-base font-normal leading-tight">
                First Name |*
              </div>
            </div>
            <div className="self-stretch h-12 px-4 py-[12px] bg-neutral-100 rounded-lg justify-start items-center gap-[12px] mb-4">
              <div className="text-zinc-700 text-base font-normal leading-tight">
                Last Name*
              </div>
            </div>
            <div className="self-stretch h-12 px-4 py-[12px] bg-neutral-100 rounded-lg justify-start items-center gap-[12px] mb-4">
              <div className="text-zinc-700 text-base font-normal leading-tight">
                Email*
              </div>
            </div>
            <div className="self-stretch h-12 px-4 py-[12px] bg-neutral-100 rounded-lg justify-start items-center gap-[12px] mb-4">
              <div className="flex justify-start items-center gap-[4px]">
                <div className="w-4 h-4 relative">
                  <Image
                    className="w-4 h-4 absolute"
                    src={Canada}
                    alt="Card 1"
                  />
                </div>
                <div className=" w-4 h-4 relative">
                  <Image
                    className="w-4 h-4 left-0 top-0 absolute"
                    src={Arrow2}
                    alt="Card 1"
                  />
                </div>
                <div className="text-zinc-700 text-base font-normal leading-tight">
                  Phone*
                </div>
              </div>
            </div>
            <div className="self-stretch h-[100%] px-4 py-[12px] rounded-lg border border-gray-200 gap-[12px] mb-4 flex justify-between">
              <div className="text-zinc-700 text-base font-normal leading-tight">
                Are you a realtor?*
              </div>
              <div className="w-4 h-4 relative">
                <Image className="w-4 h-4 absolute" src={Arrow1} alt="Card 1" />
              </div>
            </div>
            <div className="w-[100%] h-[100%] p-0 flex gap-2 mb-10">
              <div className=" w-5 h-5 relative">
                <Image className="w-[100%]" src={TickSquare} alt="Card 1" />
              </div>
              <div className="text-zinc-700 text-base font-normal leading-tight">
                I consent to receive electronic communication
              </div>
            </div>
          </div>

          <div className="self-stretch h-12 px-6 py-[12px] bg-blue-600 rounded-lg justify-center items-center gap-[12px]">
            <div className="text-white text-base font-medium leading-normal">
              Register Now
            </div>
          </div>
        </div>
      </div>

      {/* Additional Info 2*/}
      <div className="w-full p-4 sm:flex border-t flex-col justify-start items-center gap-4 sm:gap-8 text-center md:text-left">
        <div className="self-stretch text-gray-800 text-2xl font-medium leading-normal">
          Featured Listings
        </div>
        {/* <div className="flex flex-col sm:flex-row justify-center items-center md:items-start gap-4 sm:gap-8 mt-8 md:mt-0">
          <div className="flex flex-col justify-start items-start gap-4">
            <div className="w-full sm:w-64 h-32 sm:h-72 relative">
              <img
                className="w-full h-full rounded-lg"
                src="https://via.placeholder.com/322x272"
                alt="House"
              />
              <div className="absolute inset-0 flex justify-center items-center bg-black bg-opacity-40 rounded">
                <div className="text-white text-sm sm:text-base font-medium leading-none">
                  Tag Here
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-start items-start gap-2">
              <div className="text-gray-800 text-base sm:text-lg font-medium leading-normal">
                House Name Will Add Here
              </div>
              <div className="text-zinc-500 text-sm sm:text-base font-normal leading-tight">
                1245 E Ave Oakland
              </div>
              <div className="flex">
                <span className="text-zinc-500 text-sm sm:text-base font-normal leading-tight">
                  Start From:
                </span>
                <span className="text-gray-800 text-sm sm:text-base font-medium leading-tight ml-1">
                  $1,500,000
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-start items-start gap-4">
            <div className="w-full sm:w-64 h-32 sm:h-72 relative">
              <img
                className="w-full h-full rounded-lg"
                src="https://via.placeholder.com/322x272"
                alt="House"
              />
              <div className="absolute inset-0 flex justify-center items-center bg-black bg-opacity-40 rounded">
                <div className="text-white text-sm sm:text-base font-medium leading-none">
                  Tag Here
                </div>
              </div>
              <div className="absolute top-4 right-4 flex justify-center items-center bg-black bg-opacity-30 rounded-full">
                <div className="w-2 h-2 sm:w-3 sm:h-3 bg-white rounded-full"></div>
              </div>
              <div className="absolute bottom-4 right-4 flex justify-center items-center bg-black bg-opacity-30 rounded-full">
                <div className="w-2 h-2 sm:w-3 sm:h-3 bg-white rounded-full"></div>
              </div>
            </div>
            <div className="flex flex-col justify-start items-start gap-2">
              <div className="text-gray-800 text-base sm:text-lg font-medium leading-normal">
                House Name Will Add Here
              </div>
              <div className="text-zinc-500 text-sm sm:text-base font-normal leading-tight">
                1245 E Ave Oakland
              </div>
              <div className="flex">
                <span className="text-zinc-500 text-sm sm:text-base font-normal leading-tight">
                  Start From:
                </span>
                <span className="text-gray-800 text-sm sm:text-base font-medium leading-tight ml-1">
                  $1,500,000
                </span>
              </div>
            </div>
          </div>
        </div> */}
        <CardSlider handleItems={2} category={"featured"} items={featuredItems}/>
      </div>

    </div>
  );
};

export default ListingDetails;
