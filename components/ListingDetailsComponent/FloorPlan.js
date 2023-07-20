
import React, { useState, useEffect, useRef, Fragment } from "react";
import Image from "next/image";
import RequestAccess from "../Modal/RequestAcces";
import ModalWithArrow from "../Modal/ModalWithArrow"
import { formatToUSD } from "../../utils/converter";

function FloorPlansComponent({ floorPlans, isMobileView }) {
    const node = useRef();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isModalFloorImageOpen, setIsModalFloorImageOpen] = useState(false);
    const [selectedFloorPlan, setSelectedFloorPlan] = useState(null)
    const [dropdownTypeOpen, setDropdownTypeOpen] = useState(false);
    const [isSeeMore, setIsSeeMore] = useState(false);
    const [floorPlansTab, setFloorPlansTab] = useState([]);
    const [showFloorPlans, setShowFloorPlans] = useState([]);
    const [activeState, setActiveState] = useState({"tab" : "forSale", "bed":"-", "bath":"-", "filterActiveText":"All Bed and Bath"});

    const changeActiveState = (params = {}) => {
        const newActiveState = {
            ...activeState,
            tab: params.tab || activeState.tab,
            bed: params.bed || '-',
            bath: params.bath || '-',
        };

        setActiveState(newActiveState);
    }

    useEffect(() => {
        let tmpFloorPlans;
        if (activeState.tab === "sold") {
          tmpFloorPlans = floorPlans?.filter((item) => item.status === "Sold Out");
        } else if (activeState.tab === "forSale") {
          tmpFloorPlans = floorPlans?.filter((item) => item.status !== "Sold Out");
        }

        let filteredFloorPlans = tmpFloorPlans;

        if (activeState.bed !== "-") {
          filteredFloorPlans = filteredFloorPlans.filter(
            (item) => item.numberOfBedrooms == activeState.bed
          );
        }
        if (activeState.bath !== "-") {
          filteredFloorPlans = filteredFloorPlans.filter(
            (item) => item.numberOfBathrooms == activeState.bath
          );
        }

        setShowFloorPlans(filteredFloorPlans);

        const filterActiveText =
          activeState.bed === "-"
            ? activeState.bath === "-"
              ? `All (${filteredFloorPlans.length})`
              : `${activeState.bath} Bath (${filteredFloorPlans.length})`
            : `${activeState.bed} Bed (${filteredFloorPlans.length})`;

        setActiveState((prevState) => ({
          ...prevState,
          filterActiveText: filterActiveText,
        }));

        setFloorPlansTab(tmpFloorPlans);
      }, [activeState.tab, activeState.bed, activeState.bath, floorPlans]);

    // console.log('floorPlans', floorPlans);
    useEffect(() => {
        const handleClickOutside = (e) => {
            if(node.current && node.current.contains(e.target)){
                return;
            }
            setDropdownTypeOpen(false);
        }

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
          document.removeEventListener("mousedown", handleClickOutside);
        }
    }, []);

    const openModal = () => {
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
    };

    const closeFloorPlanModal = () => {
        setIsModalFloorImageOpen(false);
    };

    const openFloorPlanModal = (item) => {
        setSelectedFloorPlan(item)
        setIsModalFloorImageOpen(true)
    }

    const toggleDropdownType = () => {
        setDropdownTypeOpen(!dropdownTypeOpen);
    };

    const handleSeeMoreClick = () => {
        setIsSeeMore(!isSeeMore);
    };

    return (<>
        <div className="self-stretch p-4 md:p-8 border-t border-gray-200 flex-col justify-start items-start gap-4 sm:gap-8 flex overflow-hidden">
            {/* <div className="self-stretch text-gray-800 text-2xl md:text-4xl font-medium leading-normal">Floor Plans</div> */}
            <h2 className="text-gray-800 text-2xl md:text-4xl font-medium leading-normal">
                Floor Plans
            </h2>
            <div className="self-stretch p-0 flex-col justify-start items-start flex relative">
                {/* The blur layer */}
                {/* <div className="absolute inset-0 bg-white bg-opacity-30 backdrop-filter backdrop-blur-md"></div> */}

                <div className="flex flex-col md:flex-row justify-between w-full">
                    <div className="w-full nmd:w-auto mb-4 md:mb-0">
                        <div className="flex flex-row justify-evenly md:justify-start items-start">
                            <button type="button"
                                className={`px-6 py-3 justify-start items-start gap-2.5 flex ${activeState.tab === 'forSale' ? 'border-b border-blue-600 text-zinc-700' : 'text-zinc-500'}`}
                                onClick={() => changeActiveState({ "tab":"forSale"})}
                            >
                                <div className={`text-zinc-700 text-sm ${activeState.tab === 'forSale' ? 'font-bold' : ''} leading-tight`}>
                                    For Sale ({floorPlans?.filter(item => item.status !== "Sold Out").length})
                                </div>
                            </button>
                            <button type="button"
                                className={`px-6 py-3 justify-start items-start gap-2.5 flex ${activeState.tab === 'sold' ? 'border-b border-blue-600 text-zinc-700' : 'text-zinc-500'}`}
                                onClick={() => changeActiveState({ "tab":"sold"})}
                            >
                                <div className={`text-zinc-700 text-sm ${activeState.tab === 'sold' ? 'font-bold' : ''} leading-tight`}>
                                    Already Sold ({floorPlans?.filter(item => item.status === "Sold Out").length})
                                </div>
                            </button>
                        </div>
                    </div>

                    <div className="w-full md:w-1/2">
                        <div ref={node} className="flex justify-end items-end gap-4">
                            <div className="justify-end items-center gap-2 w-full md:w-auto">
                                <button
                                    id="dropdownNavbarLink"
                                    data-dropdown-toggle="dropdownNavbar"
                                    className={`md:px-3 md:py-2 mt-3 md:mt-0 px-4 py-4 mb-1 md:rounded-lg rounded-xl border-solid border-2 md:border-gray-200 border-gray-300 flex items-center justify-between w-full text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent  md:hover:text-blue-700 md:p-0 md:w-auto dark:text-white md:dark:hover:text-blue-500 dark:focus:text-white dark:border-gray-700 dark:hover:bg-gray-700 md:dark:hover:bg-transparent`}
                                    onClick={toggleDropdownType}
                                    aria-expanded={toggleDropdownType ? "true" : "false"}
                                >
                                        Filter { activeState.filterActiveText }
                                    <svg
                                        className={`w-5 h-5 ml-1 transition-transform duration-300 transform ${
                                        dropdownTypeOpen ? "rotate-180" : ""
                                        }`}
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
                                <div className="relative">
                                    {dropdownTypeOpen && <>
                                        <div
                                            id="dropdownNavbar"
                                            className="z-10 absolute mt-1 w-full font-normal bg-white divide-y divide-gray-100 rounded-lg shadow dark:bg-gray-700 dark:divide-gray-600"
                                            // className={`z-10 absolute mt-1 w-fullfont-normal bg-white divide-y divide-gray-100 rounded-lg shadow dark:bg-gray-700 dark:divide-gray-600 ${
                                            //   isMobile ? "hidden" : ""
                                            // }`}
                                        >
                                            <ul
                                                className="p-2 text-sm text-gray-700 dark:text-gray-400"
                                                aria-labelledby="dropdownNavbarLink"
                                            >
                                                <li
                                                    onClick={() => changeActiveState({ 'tab': activeState.tab })}
                                                    className={`self-stretch h-10 px-1 py-4 rounded-lg justify-start items-center gap-2 flex mb-2 sm:mb-0 cursor-pointer ${activeState.bed === '-' && activeState.bath === '-' ? 'bg-neutral-100' : ''}`}
                                                >
                                                    <div className="text-zinc-500 text-lg md:text-xl font-normal leading-tight p-2">
                                                        All ({floorPlansTab?.length})
                                                    </div>
                                                </li>
                                                {
                                                    [...new Set(floorPlansTab?.map(item => item.numberOfBedrooms))].map((item, idx) => (
                                                        <li key={idx}
                                                            onClick={() => changeActiveState({ 'bed': item })}
                                                            className={`self-stretch h-10 px-1 py-4 rounded-lg justify-start items-center gap-2 flex mb-2 sm:mb-0 cursor-pointer ${activeState.bed === item ? 'bg-neutral-100' : ''}`}
                                                        >
                                                            <div className="text-zinc-500 text-lg md:text-xl font-normal leading-tight">
                                                                {item} Bed ({floorPlansTab?.filter(floor => floor.numberOfBedrooms === item).length})
                                                            </div>
                                                        </li>
                                                    ))
                                                }
                                                {
                                                    [...new Set(floorPlansTab?.map(item => item.numberOfBathrooms))].map((item, idx) => (
                                                        <li key={idx}
                                                            onClick={() => changeActiveState({ 'bath': item })}
                                                            className={`self-stretch h-10 px-1 py-4 rounded-lg justify-start items-center gap-2 flex mb-2 sm:mb-0 cursor-pointer ${activeState.bath === item ? 'bg-neutral-100' : ''}`}
                                                        >
                                                            <div className="text-zinc-500 text-lg md:text-xl font-normal leading-tight">
                                                                {item} Bath ({floorPlansTab?.filter(floor => floor.numberOfBathrooms === item).length})
                                                            </div>
                                                        </li>
                                                    ))
                                                }
                                            </ul>
                                        </div>
                                    </>}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={`h-[450px] ${showFloorPlans?.slice(0,3) ? 'overflow-y-auto' : ''}`}>
                    {(isSeeMore ? showFloorPlans : showFloorPlans?.slice(0,3))
                        .map((item, idx) => (
                        <Fragment key={idx}>
                            <div className="self-stretch py-6 pl-4 md:py-8 border-b w-full border-gray-200 justify-start items-center gap-6 sm:flex-row inline-flex">
                                {/* Image Floorplans */}
                                <div className="w-16 h-16 md:w-24 md:h-24 bg-black bg-opacity-5 rounded-lg">
                                    <Image
                                        src={item.image.url || "https://via.placeholder.com/100x100"}
                                        width={256}
                                        height={188}
                                        alt="floorplans"
                                        onClick={(() => openFloorPlanModal(item))}
                                        style={{
                                            objectFit: "contain",
                                            width: "100%",
                                            height: "100%"
                                        }}
                                    />
                                </div>
                                <div className="flex-grow flex-shrink-0 p-0 flex-col justify-start items-start gap-2 ml-0 sm:ml-4">
                                    <div className="self-stretch h-8 p-0 flex-col justify-start items-start gap-2 flex">
                                        <div className="self-stretch text-zinc-700 text-lg md:text-xl font-medium leading-normal">
                                            Unit Name: {item.name}
                                        </div>
                                        <div className="self-stretch p-0 justify-start items-center gap-2 inline-flex mb-4">
                                            <div className="p-0 justify-start items-center gap-2 flex">
                                                <div className="w-3 h-3 left-1.33 top-1.33 absolute"></div>
                                                <div className="text-zinc-500 text-base md:text-lg font-normal leading-tight">
                                                    {item.numberOfBathrooms} bath
                                                </div>
                                            </div>
                                            <div className="p-0 justify-start items-center gap-2 flex">
                                                <div className="w-4 h-4 relative"></div>
                                                <div className="text-zinc-500 text-base md:text-lg font-normal leading-tight">
                                                    {item.numberOfBedrooms} beds
                                                </div>
                                            </div>
                                            {!isMobileView && (
                                                <div className="p-0 justify-start items-center gap-2 flex">
                                                    <div className="w-4 h-4 relative"></div>
                                                    <div className="text-zinc-500 text-base md:text-lg font-normal leading-tight">
                                                        {item.squareFeet} sq.ft.
                                                    </div>
                                                </div>
                                            )}

                                        </div>
                                    </div>
                                    <div className="w-40 mt-8 md:w-72 text-zinc-700 text-lg md:text-xl font-medium leading-normal">
                                        { item.startPrice ? formatToUSD(item.startPrice || 0) : ( activeState.tab === 'forSale' ? "Contact For Pricing" : item.status )}

                                    </div>
                                </div>
                                <div className="w-4 h-4 md:w-6 md:h-6 relative">
                                    <div className="w-4 h-4 left-0 top-0 absolute"></div>
                                </div>
                                <ModalWithArrow isOpen={isModalFloorImageOpen} onClose={closeFloorPlanModal} data={selectedFloorPlan}/>
                            </div>
                        </Fragment>
                    ))}
                </div>

                {/* Button Register to View, will call modal */}
                {/* <button
                onClick={setIsModalOpen}
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                >
                <div className="h-2 px-5 py-5 md:py-8 bg-blue-600 rounded-lg justify-start items-center gap-2 inline-flex">
                    <div className="text-white text-base md:text-lg font-medium leading-tight">
                    Register to View
                    </div>
                </div>
                </button> */}
            </div>
            <RequestAccess isOpen={isModalOpen} onClose={closeModal} />


            {/* Trial Modal */}
            {/* <ConfirmationDialog isOpen={isModalOpen} onClose={closexModal} /> */}
            {/* <UnitName isOpen={isModalOpen} onClose={closeModal}  /> */}
            <div className="p-0 rounded-lg justify-start items-center gap-2 inline-flex">
                <button onClick={handleSeeMoreClick} className="text-blue-600 text-base md:text-lg font-medium leading-normal">
                    {!isSeeMore ? "See More" : "Fewer again"}
                </button>
            </div>
        </div>
    </>);
};

export default FloorPlansComponent;