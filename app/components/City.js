import Image from "next/image";
import React from "react";
import City1 from "../../public/assets/images/city1.png";
import City2 from "../../public/assets/images/city2.png";
import City3 from "../../public/assets/images/city3.png";
import City4 from "../../public/assets/images/city4.png";
import City5 from "../../public/assets/images/city5.png";
import City6 from "../../public/assets/images/city6.png";
import City7 from "../../public/assets/images/city7.png";
import City8 from "../../public/assets/images/city8.png";

function City() {
  return (
    <div>
      <div className="City w-[1440px] h-[535px] px-[149px] py-[60px] bg-white flex-col justify-start items-center gap-[60px] inline-flex">
        <div className="Text h-[111px] flex-col justify-start items-center gap-4 flex">
          <div className="ExploreHomesOnBuildify self-stretch text-center text-gray-800 text-[36px] font-medium leading-10">
            Explore Homes on Buildify
          </div>
          <div className="TakeADeepDiveAndBrowseHomesForSaleOriginalNeighborhoodPhotosResidentReviewsAndLocalInsightsToFindWhatIsRightForYou self-stretch text-center text-zinc-600 text-[16px] font-normal leading-normal">
            Take a deep dive and browse homes for sale, original neighborhood
            photos, resident reviews and local insights to find what is right
            for you.
          </div>
        </div>
        <div className="Cards flex-col justify-start items-start gap-6 flex">
          <div className="Places w-[1142px] justify-start items-start gap-6 inline-flex">
            <div className="Image grow shrink basis-0 flex-col justify-start items-start inline-flex">
              <Image
                className="self-stretch grow shrink basis-0 bg-black bg-opacity-40 rounded-lg"
                src={City1}
                alt="Card 1"
              />
              <div className="Name flex-col justify-start items-start gap-1 flex">
                <div className="TorrantoCa text-black text-[18px] font-medium leading-7">
                  Torranto, CA
                </div>
                <div className="Homes text-black text-[14px] font-medium leading-tight">
                  12 homes
                </div>
              </div>
            </div>
            <div className="Image grow shrink basis-0 flex-col justify-start items-start inline-flex">
              <Image
                className="self-stretch grow shrink basis-0 bg-black bg-opacity-40 rounded-lg"
                src={City2}
                alt="Card 1"
              />
              <div className="Name flex-col justify-start items-start gap-1 flex">
                <div className="OttowaCa text-black text-[18px] font-medium leading-7">
                  Ottowa, CA
                </div>
                <div className="Homes text-black text-[14px] font-medium leading-tight">
                  12 homes
                </div>
              </div>
            </div>
            <div className="Image grow shrink basis-0 flex-col justify-start items-start inline-flex">
              <Image
                className="self-stretch grow shrink basis-0 bg-black bg-opacity-40 rounded-lg"
                src={City3}
                alt="Card 1"
              />
              <div className="Name flex-col justify-start items-start gap-1 flex">
                <div className="MontrealCa text-black text-[18px] font-medium leading-7">
                  Montreal, CA
                </div>
                <div className="Homes text-black text-[14px] font-medium leading-tight">
                  12 homes
                </div>
              </div>
            </div>
            <div className="Image grow shrink basis-0 flex-col justify-start items-start inline-flex">
              <Image
                className="self-stretch grow shrink basis-0 bg-black bg-opacity-40 rounded-lg"
                src={City4}
                alt="Card 1"
              />
              <div className="Name flex-col justify-start items-start gap-1 flex">
                <div className="TorrantoCa text-black text-[18px] font-medium leading-7">
                  Torranto, CA
                </div>
                <div className="Homes text-black text-[14px] font-medium leading-tight">
                  12 homes
                </div>
              </div>
            </div>
          </div>
          <div className="Places w-[1142px] justify-start items-start gap-6 inline-flex">
            <div className="Image grow shrink basis-0 flex-col justify-start items-start inline-flex">
              <Image
                className="self-stretch grow shrink basis-0 bg-black bg-opacity-40 rounded-lg"
                src={City5}
                alt="Card 1"
              />
              <div className="Name flex-col justify-start items-start gap-1 flex">
                <div className="OttowaCa text-black text-[18px] font-medium leading-7">
                  Ottowa, CA
                </div>
                <div className="Homes text-black text-[14px] font-medium leading-tight">
                  12 homes
                </div>
              </div>
            </div>
            <div className="Image grow shrink basis-0 flex-col justify-start items-start inline-flex">
              <Image
                className="self-stretch grow shrink basis-0 bg-black bg-opacity-40 rounded-lg"
                src={City6}
                alt="Card 1"
              />
              <div className="Name flex-col justify-start items-start gap-1 flex">
                <div className="MontrealCa text-black text-[18px] font-medium leading-7">
                  Montreal, CA
                </div>
                <div className="Homes text-black text-[14px] font-medium leading-tight">
                  12 homes
                </div>
              </div>
            </div>
            <div className="Image grow shrink basis-0 flex-col justify-start items-start inline-flex">
              <Image
                className="self-stretch grow shrink basis-0 bg-black bg-opacity-40 rounded-lg"
                src={City7}
                alt="Card 1"
              />
              <div className="Name flex-col justify-start items-start gap-1 flex">
                <div className="TorrantoCa text-black text-[18px] font-medium leading-7">
                  Torranto, CA
                </div>
                <div className="Homes text-black text-[14px] font-medium leading-tight">
                  12 homes
                </div>
              </div>
            </div>
            <div className="Image grow shrink basis-0 flex-col justify-start items-start inline-flex">
              <Image
                className="self-stretch grow shrink basis-0 bg-black bg-opacity-40 rounded-lg"
                src={City8}
                alt="Card 1"
              />
              <div className="Name flex-col justify-start items-start gap-1 flex">
                <div className="TorrantoCa text-black text-[18px] font-medium leading-7">
                  Torranto, CA
                </div>
                <div className="Homes text-black text-[14px] font-medium leading-tight">
                  12 homes
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default City;
