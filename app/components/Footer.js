import Image from "next/image";
import React from "react";
import Embedly from "../../public/assets/images/embedly.png";
import FooterLogo from "../../public/assets/images/logo-footer.png";

function Footer() {
  return (
    <div className="w-full max-w-full bg-blue-600">
        <div className="border border-zinc-400 flex flex-col md:flex-row justify-between items-start gap-6 p-4 md:p-8">
          <div className="w-full md:w-[442px] flex flex-col justify-start items-start gap-2">
            <div className="w-full md:w-[136px] flex justify-start items-center gap-2">
              <div className="w-8 h-8 relative">
                <div className="w-8 h-8 left-0 top-[0.80px] absolute">
                  <div className="w-[17.45px] h-4 left-[7.27px] top-[8.80px] absolute">
                    <Image src={Embedly} alt="Map" />
                  </div>
                </div>
              </div>
              <div className="text-center text-white text-lg font-semibold leading-tight">Buildify</div>
            </div>
            <div className="self-stretch text-gray-200 text-sm font-normal leading-tight">
              A Division of Century 21 Empire Realty Inc.#205 - 1460 The Queensway, Toronto
            </div>
          </div>
          <div className="flex-grow flex-shrink-0 flex-basis-0 flex flex-col justify-start items-start gap-2">
            <div className="self-stretch text-white text-xl font-medium leading-7">Contact</div>
            <div className="self-stretch h-[44px] flex flex-col justify-start items-start gap-1">
              <div className="self-stretch text-gray-200 text-sm font-normal leading-tight">sales@agencyemail.com</div>
              <div className="self-stretch text-gray-200 text-sm font-normal leading-tight">(647) 370-3600</div>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-start items-start gap-5 p-4 md:p-8">
          <div className="flex flex-col justify-start items-center gap-2">
            <div className="justify-start items-center gap-2 flex">
              <div className="text-center text-white text-xl font-medium leading-7">Powered by</div>
              <div className="w-[98.97px] h-6 relative">
                <Image src={FooterLogo} alt="Map" />
              </div>
            </div>
            <div className="text-center text-gray-200 text-sm font-normal leading-none">
              marketing for new homes and condos
            </div>
          </div>
          <div className="text-gray-200 text-sm font-normal leading-tight">Terms of Use & Privacy</div>
          <div className="self-stretch text-gray-200 text-sm font-normal leading-tight">
            * Prices, specifications, sizes, floorplan, keyplate & occupancy are subject to change without notice. Maintenance
            & taxes are estimations only and are finalized on condominium registration. All dimensions are approximate and
            subject to normal construction variances. Dimensions may exceed the useable floor area. Actual usable floor space
            may vary from the stated floor area.
          </div>
        </div>
      </div>
  );
}

export default Footer;
