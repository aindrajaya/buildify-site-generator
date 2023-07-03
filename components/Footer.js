import Image from "next/image";
import React from "react";
import Embedly from "../public/assets/images/embedly.png";
import FooterLogo from "../public/assets/images/logo-footer.png";

function Footer() {
  return (
    <div className="w-[100%]">
      <div className=" w-[100%] px-[25px] md:px-[50px] pb-28 md:pb-0 bg-blue-600 flex-col justify-center items-center inline-flex">
        <div className=" w-[1440px] max-2xl:w-[100%] h-[100%] flex-col justify-start items-start inline-flex">
          <div className=" self-stretch pt-[60px] pb-8 border-zinc-400 justify-between items-start gap-6 flex flex-col md:flex-row">
            <div className=" w-[100%] flex-col justify-start items-start gap-6 inline-flex">
              <div className=" self-stretch h-[100%] flex-col justify-start items-start  flex">
                <div className=" w-[100%] justify-start items-center gap-2 inline-flex">
                  <div className=" w-8 h-8 relative">
                    <div className=" w-8 h-8 left-[-0px] top-[-0.80px] absolute">
                      <div className=" w-[17.45px] h-[16px] left-[7.27px] top-[8.80px] absolute"></div>
                      <Image
                        className="w-[17.45px] h-[16px] left-[7.27px] top-[8.80px] absolute"
                        src={Embedly}
                        alt="Card 1"
                      />
                    </div>
                  </div>
                  <div className=" text-center text-white text-[20px] font-semibold leading-tight">
                    Buildify
                  </div>
                </div>
                <div className=" self-stretch text-gray-200 text-[14px] font-normal leading-tight">
                  A Division of Century 21 Empire Realty Inc.#205 The Queensway,
                  Toronto
                </div>
              </div>
              <div className=" self-stretch h-[76px] flex-col justify-start items-start gap-1 flex">
                <div className=" self-stretch text-white text-[18px] font-medium leading-7">
                  Contact
                </div>
                <div className=" self-stretch h-11 flex-col justify-start items-start gap-1 flex">
                  <div className=" self-stretch text-gray-200 text-[14px] font-normal leading-tight">
                    sales@agencyemail.com
                  </div>
                  <div className=" self-stretch text-gray-200 text-[14px] font-normal leading-tight">
                    (647) 370-3600
                  </div>
                </div>
              </div>
            </div>
            <div className="w-[100%] flex-col justify-start items-start md:items-end gap-[7px] inline-flex">
              <div className=" justify-start items-center gap-3 inline-flex">
                <div className=" text-center text-white text-[18px] font-medium leading-7">
                  Powered by{" "}
                </div>
                <Image
                  className="w-[98.97px] h-6 relative"
                  src={FooterLogo}
                  alt="Card 1"
                />
              </div>
              <div className=" text-center text-gray-200 text-[12px] font-normal leading-none">
                marketing for new homes and condos
              </div>
            </div>
          </div>
          <div className=" self-stretch h-[152px] pt-8 pb-[60px] flex-col justify-start items-start gap-5 flex">
            <div className=" self-stretch text-left md:text-center text-gray-200 text-[14px] font-normal leading-tight">
              * Prices, specifications, sizes, floorplan, keyplate & occupancy
              are subject to change without notice. Maintenance & taxes are
              estimations only and are finalized on condominium registration.
              All dimensions are approximate and subject to normal construction
              variances. Dimensions may exceed the useable floor area. Actual
              usable floor space may vary from the stated floor area.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
