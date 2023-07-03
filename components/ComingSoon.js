import React from "react";
import CardSlider from "./CardSlider";

import Soon1 from "../public/assets/images/featured1.png";
import Soon2 from "../public/assets/images/featured2.png";
import Soon3 from "../public/assets/images/featured3.png";
import Soon4 from "../public/assets/images/featured4.png";

const cardDataComingSoon = [
  {
    objectID: "NPZ75V",
    coverPhoto: { url: Soon1 },
    name: "Lorem Ipsum 1",
    geographicAddress: "Address somewhere Lorem Ipsum",
  },
  {
    objectID: "NPZ75V",
    coverPhoto: { url: Soon2 },
    name: "Lorem Ipsum 2",
    geographicAddress: "Address somewhere Lorem Ipsum",
  },
  {
    objectID: "NPZ75V",
    coverPhoto: { url: Soon3 },
    name: "Lorem Ipsum 3",
    geographicAddress: "Address somewhere Lorem Ipsum",
  },
  {
    objectID: "NPZ75V",
    coverPhoto: { url: Soon4 },
    name: "Lorem Ipsum 4",
    geographicAddress: "Address somewhere Lorem Ipsum",
  },
  {
    objectID: "NPZ75V",
    coverPhoto: { url: Soon1 },
    name: "Lorem Ipsum 5",
    geographicAddress: "Address somewhere Lorem Ipsum",
  },
  {
    objectID: "NPZ75V",
    coverPhoto: { url: Soon2 },
    name: "Lorem Ipsum 6",
    geographicAddress: "Address somewhere Lorem Ipsum",
  },
  {
    objectID: "NPZ75V",
    coverPhoto: { url: Soon3 },
    name: "Lorem Ipsum 7",
    geographicAddress: "Address somewhere Lorem Ipsum",
  },
  {
    objectID: "NPZ75V",
    coverPhoto: { url: Soon4 },
    name: "Lorem Ipsum 8",
    geographicAddress: "Address somewhere Lorem Ipsum",
  },
  {
    objectID: "NPZ75V",
    coverPhoto: { url: Soon1 },
    name: "Lorem Ipsum 9",
    geographicAddress: "Address somewhere Lorem Ipsum",
  },
  {
    objectID: "NPZ75V",
    coverPhoto: { url: Soon2 },
    name: "Lorem Ipsum 10",
    geographicAddress: "Address somewhere Lorem Ipsum",
  },
  {
    objectID: "NPZ75V",
    coverPhoto: { url: Soon3 },
    name: "Lorem Ipsum 11",
    geographicAddress: "Address somewhere Lorem Ipsum",
  },
  {
    objectID: "NPZ75V",
    coverPhoto: { url: Soon4 },
    name: "Lorem Ipsum 111",
    geographicAddress: "Address somewhere Lorem Ipsum",
  },
];

function ComingSoon() {
  return (
    <div className=" w-[100%] h-[100%] px-[25px] md:px-[50px] py-[60px] bg-white flex-col justify-start items-center gap-[60px] inline-flex">
      <div className=" w-[1440px] max-2xl:w-[100%] h-[100%] py-[60px] flex-col justify-start items-start gap-[60px] inline-flex">
        <div className=" self-stretch justify-start items-center gap-6 inline-flex">
          <div className=" grow shrink basis-0 text-slate-950 text-[32px] font-medium leading-0 md:leading-10">
            Coming Soon
          </div>
          <div className=" px-4 py-2 rounded-lg border border-zinc-200 justify-start items-center gap-2 flex">
            <div className=" text-gray-800 text-[14px] md:text-[16px] font-medium leading-normal">
              View All
            </div>
          </div>
        </div>
        <CardSlider
          handleItems={4}
          category={"soon"}
          items={cardDataComingSoon}
        />
      </div>
    </div>
  );
}

export default ComingSoon;
