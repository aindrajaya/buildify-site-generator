import Image from "next/image";
import React from "react";
import Embedly from "../../public/assets/images/embedly.png";
import FooterLogo from "../../public/assets/images/logo-footer.png";

function Footer() {
  return (
    <div>
      <div className="Footer w-[1440px] h-[428px] px-[149px] bg-blue-600 flex-col justify-start items-start inline-flex">
        <div className="Details self-stretch pt-[60px] pb-8 border-zinc-400 justify-between items-start gap-6 inline-flex">
          <div className="Comapny w-[443px] flex-col justify-start items-start gap-6 inline-flex">
            <div className="AgencyDetails self-stretch h-[84px] flex-col justify-start items-start gap-3 flex">
              <div className="Logo w-[136px] justify-start items-center gap-2 inline-flex">
                <div className="Embedly w-8 h-8 relative">
                  <div className="Group w-8 h-8 left-[-0px] top-[-0.80px] absolute">
                    <div className="Group1000006458 w-[17.45px] h-[16px] left-[7.27px] top-[8.80px] absolute"></div>
                    <Image
                      className="w-[17.45px] h-[16px] left-[7.27px] top-[8.80px] absolute"
                      src={Embedly}
                      alt="Card 1"
                    />
                  </div>
                </div>
                <div className="Buildify text-center text-white text-[20px] font-semibold leading-tight">
                  Buildify
                </div>
              </div>
              <div className="ADivisionOfCentury21EmpireRealtyInc205TheQueenswayToronto self-stretch text-gray-200 text-[14px] font-normal leading-tight">
                A Division of Century 21 Empire Realty Inc.#205 The Queensway,
                Toronto
              </div>
            </div>
            <div className="AgencyDetails self-stretch h-[76px] flex-col justify-start items-start gap-1 flex">
              <div className="Contact self-stretch text-white text-[18px] font-medium leading-7">
                Contact
              </div>
              <div className="Contact self-stretch h-11 flex-col justify-start items-start gap-1 flex">
                <div className="SalesAgencyemailCom self-stretch text-gray-200 text-[14px] font-normal leading-tight">
                  sales@agencyemail.com
                </div>
                <div className="6473703600 self-stretch text-gray-200 text-[14px] font-normal leading-tight">
                  (647) 370-3600
                </div>
              </div>
            </div>
          </div>
          <div className="Power flex-col justify-start items-center gap-[7px] inline-flex">
            <div className="PoweredBy justify-start items-center gap-3 inline-flex">
              <div className="PoweredBy text-center text-white text-[18px] font-medium leading-7">
                Powered by{" "}
              </div>
              <Image
                className="w-[98.97px] h-6 relative"
                src={FooterLogo}
                alt="Card 1"
              />
            </div>
            <div className="MarketingForNewHomesAndCondos text-center text-gray-200 text-[12px] font-normal leading-none">
              marketing for new homes and condos
            </div>
          </div>
        </div>
        <div className="Power self-stretch h-[152px] pt-8 pb-[60px] flex-col justify-start items-start gap-5 flex">
          <div className="PricesSpecificationsSizesFloorplanKeyplateOccupancyAreSubjectToChangeWithoutNoticeMaintenanceTaxesAreEstimationsOnlyAndAreFinalizedOnCondominiumRegistrationAllDimensionsAreApproximateAndSubjectToNormalConstructionVariancesDimensionsMayExceedTheUseableFloorAreaActualUsableFloorSpaceMayVaryFromTheStatedFloorArea self-stretch text-center text-gray-200 text-[14px] font-normal leading-tight">
            * Prices, specifications, sizes, floorplan, keyplate & occupancy are
            subject to change without notice. Maintenance & taxes are
            estimations only and are finalized on condominium registration. All
            dimensions are approximate and subject to normal construction
            variances. Dimensions may exceed the useable floor area. Actual
            usable floor space may vary from the stated floor area.
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
