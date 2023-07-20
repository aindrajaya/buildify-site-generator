import React, { Fragment, useEffect, useState, useRef } from "react";
import RequestAccess from "./Modal/RequestAcces";
import ConfirmationDialog from "./Modal/ConfirmationDialog";
import UnitName from "./Modal/UnitName";
import { BASE_URL } from "@/utils/constants";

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
import ArrowRightWhite from "../public/assets/icons/arrow-right-white.svg";
import ArrowLeftWhite from "../public/assets/icons/arrow-left-white.svg";
import ArrowLeft from "../public/assets/icons/arrowleft.svg";
import Arrow1 from "../public/assets/images/arrow-down-form.png";
import Arrow2 from "../public/assets/images/arrow-down.png";
import Pen from "../public/assets/icons/pen.svg";
import Featured1 from "../public/assets/images/featured1.png";
import Featured2 from "../public/assets/images/featured2.png";
import Featured3 from "../public/assets/images/featured3.png";
import Featured4 from "../public/assets/images/featured4.png";
import Designer from "../public/assets/icons/designer.svg";
import Developer from "../public/assets/icons/developer.svg";

import CardSlider from "./CardSlider";
import SingleMap from "./MapComponent/SingleMapWithMarker";
import DetailImageSlider from "./DetailImageSlider";
import { formatToUSD } from "../utils/converter";
import ModalWithArrow from "./Modal/ModalWithArrow"
import AmenitiesComponent from "./ListingDetailsComponent/Amenities"
import PartnersComponent from "./ListingDetailsComponent/Partners"
import FloorPlansComponent from "./ListingDetailsComponent/FloorPlan"
import TimelineComponent from "./ListingDetailsComponent/Timeline"
import PricingAndFeesComponent from "./ListingDetailsComponent/PricingAndFees"
import DepositStructureComponent from "./ListingDetailsComponent/DepositStructure"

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
  const [isMobile, setIsMobile] = useState(true);
  const [centerLatLngMap, setCenterLatLngMap] = useState([]);
  let dataIdNew = data;
  const [isLoading, setIsLoading] = useState(false);
  const [dataFromServer, setDataFromServer] = useState([])
  // const [dataFromServer, setDataFromServer] = useState([{
  //   region: "",
  //   name: "",
  //   coverPhoto: {
  //     url: "",
  //   },
  //   geographicAddress: "",
  //   startPrice: 0,
  //   summary: "",
  //   type: "",
  //   ccOrMaintFee: 0,
  //   completionDate: "",
  //   parkingCost: 0,
  //   amenities: [],
  //   _geoloc: {
  //     lat: 0,
  //     lng: 0,
  //   },
  // }]);
  // console.log(
  //   dataFromServer,
  //   "get data detiails from listing details component"
  // );
  const [featuredItems, setFeaturedItems] = useState();

  const getFeaturedData = async () => {
    try {
      const res = await fetch(`${BASE_URL}/api/listings/featured`);
      const data = await res.json();
      setFeaturedItems(data);
    } catch (error) {
      console.log(error, "error to fetch in feature slide listing");
    }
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

  useEffect(() => {
    getFeaturedData();
    setCenterLatLngMap([dataFromServer?._geoloc?.lat, dataFromServer?._geoloc?.lng])
  }, [dataFromServer?._geoloc?.lat, dataFromServer?._geoloc?.lng]);

  useEffect(() => {
    setIsLoading(true);
    async function fetchData() {
      try {
        const response = await fetch(
          `${BASE_URL}/api/buildings/detailbuilding?id=${dataIdNew}`
        );
        const data = await response.json();
        setDataFromServer(data);
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }
    fetchData();
  }, [data, dataIdNew]);
  console.log(dataFromServer)

  return (
    <div className="max-w-full mx-auto p-4 md:p-8 flex flex-col justify-start items-start">
      {/* Header */}
      <div className="self-stretch pb-2 flex-col justify-start items-start gap-4 flex">
        <div className="px-8 md:px-4 lg:px-8 justify-start items-center gap-4 md:gap-2 lg:gap-10 flex">
          <div className="p-0 rounded-lg justify-start items-center gap-2 flex">
            <div className="w-6 h-6 md:w-[20px] md:h-[20px] relative">
              {/* <div className="w-6 h-6 left-0 top-0 absolute bg-gray-800" /> */}
              <Image src={ArrowLeft} alt="arrow left" />
            </div>
            <Link href={"/pages/search-page"}>
              <div className="text-gray-800 text-lg md:text-base font-medium leading-normal">
                Back to search
              </div>
            </Link>
          </div>
          {!isMobile && (
            <div className="p-0 justify-start items-center gap-2 md:gap-1 lg:gap-[4px] flex">
              <div className="text-zinc-500 text-base md:text-sm font-normal leading-tight">
                {isLoading ? <CardSkeletonSingle /> : dataFromServer.region}
              </div>
              <div className="w-4 h-4 md:w-[20px] md:h-[20px] relative">
                <Image src={Pen} alt="arrow left" />
                {/* <div className="w-4 h-4 left-0 top-0 absolute bg-zinc-300" /> */}
              </div>
              <div className="text-zinc-700 text-base md:text-sm font-medium leading-tight">
                {isLoading ? <CardSkeletonSingle /> : dataFromServer.name}
              </div>
            </div>
          )}
        </div>
        <DetailImageSlider dataImage={dataFromServer} isMobile={isMobile}/>
      </div>

      {/* Name and Price */}
      <div className="self-stretch px-8 pt-4 pb-8 border-t border-gray-200 grid md:grid-cols-5 gap-8 items-start">
        <div className="col-span-3">
          <div className="flex-col justify-start items-start gap-2 mb-4">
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
              <span className="text-zinc-500 text-base font-normal leading-tight">
                Start From: {" "}
              </span>
              <span className="text-blue-600 text-base font-medium leading-tight">
                {isLoading ? (
                  <LoadingSpinner />
                ) : (
                  formatToUSD(dataFromServer.startPrice || 0) || "Not Showed"
                )}
              </span>
            </div>
          </div>
        </div>
        <div className="md:col-span-2 col-span-3">
          <div className="w-full px-6 py-4 bg-blue-600 rounded-lg justify-center items-center gap-12 flex">
            <div className="text-white text-base md:text-sm xl:text-base font-medium leading-normal">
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
        <br />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 md:mt-0">
          {isLoading ? <CardSkeletonSingle /> : <PartnersComponent id={data ?? ""}/>}
        </div>
      </div>

      {/* Timeline */}
      <TimelineComponent dataFromServer={dataFromServer} isMobileView={isMobile} isLoading={isLoading} />
      
      {/* Timeline */}
      <PricingAndFeesComponent dataFromServer={dataFromServer} isMobileView={isMobile} isLoading={isLoading} />

      {/* Amenities */}
      <AmenitiesComponent dataFromServer={dataFromServer} isMobileView={isMobile}/>

      {/* Deposit Structure */}
      <DepositStructureComponent dataFromServer={dataFromServer} isMobileView={isMobile}/>

      {/* Additional Info 1 */}
      <div className="self-stretch p-8 border-t border-gray-200 grid grid-cols-1 gap-4">
        <div className="text-gray-800 text-2xl font-medium leading-normal">
          Additional Information
        </div>
        <div className="flex-col justify-start items-start gap-4 w-full">
          <div className="grid grid-cols-2 gap-6 w-full">
            {/* First column */}
            <div className="flex-col justify-start items-start gap-2">
              <div className="text-zinc-700 mb-2 text-base font-medium leading-normal">
                Extended Deposit Structure
              </div>
              {dataFromServer.paymentStructures?.slice(0,1).map((item,idx) => (
                <div key={idx} className="text-zinc-500 text-base font-normal leading-normal">
                  {item.milestones.map((list, idx) => (
                    <div key={idx}>
                      {list.text}
                      <br />
                    </div>
                  ))}
                </div>
              ))}
              
            </div>
            {/* Second Column */}
            <div className="flex-col justify-start items-start gap-2">
              <div className="text-zinc-700 mb-2 text-base font-medium leading-normal">
                Free Assignment (Legal fee +HST applies)
              </div>
              <div>
                <span className="text-zinc-700 text-base font-normal leading-normal">
                  Parking:{" "}
                </span>
                <span className="text-zinc-500 text-base font-normal leading-normal">
                  {/* $68,000 60,000*Currently available for suites 600 sf and
                  larger. Other suites will be waitlisted */}
                  {formatToUSD(dataFromServer.parkingCost || 0)}
                    <br/>
                   {dataFromServer.parkingRestriction}
                  <br />
                </span>
                <br />
                <span className="text-zinc-700 text-base font-normal leading-normal">
                  Locker:{" "}
                </span>
                <span className="text-zinc-500 text-base font-normal leading-normal">
                  {formatToUSD(dataFromServer.storageCost || 0)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floor Plans */}
      <FloorPlansComponent floorPlans={dataFromServer?.floorPlans ?? []} isMobileView={isMobile}/>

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
          <div className="h-full">
            <SingleMap 
              place={dataFromServer || []}
              centerLatLngMap={centerLatLngMap}
            />
          </div>

          <div className="w-64 md:w-72 h-40 sm:h-48 p-2 sm:p-4 left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 absolute flex-col justify-center items-center gap-2">
            <div className="px-4 py-2 bg-white rounded-lg shadow flex-col justify-center items-center gap-2">
              <div className="text-center text-gray-800 text-sm sm:text-xl font-normal leading-normal">
                {dataFromServer.geographicAddress}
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
        <CardSlider
          handleItems={2}
          category={"featured"}
          items={featuredItems}
        />
      </div>
    </div>
  );
};

export default ListingDetails;
