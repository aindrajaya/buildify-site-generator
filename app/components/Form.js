import React from "react";
import Image from "next/image";
import FormPhoto from "../../public/assets/images/form-photo.png";
import Canada from "../../public/assets/images/canada.png";
import TickSquare from "../../public/assets/images/tick-square.png";
import Sms from "../../public/assets/images/sms.png";
import Loc from "../../public/assets/images/location.png";
import Call from "../../public/assets/images/call.png";
import Arrow1 from "../../public/assets/images/arrow-down-form.png";
import Arrow2 from "../../public/assets/images/arrow-down.png";

function Form() {
  return (
    <div>
      <div className="Form w-[1440px] h-[828px] py-[60px] flex-col justify-start items-start gap-2.5 inline-flex">
        <div className="Content w-[1440px] px-[149px] py-20 bg-blue-600 bg-opacity-10 justify-between items-center gap-[161px] inline-flex">
          <div className="Text w-[442px] flex-col justify-start items-start gap-4 inline-flex">
            <div className="TalkToABuildifyAgent self-stretch text-gray-800 text-[36px] font-medium leading-10">
              Talk to a Buildify agent
            </div>
            <div className="YouLlBeConnectedWithAnExpertLocalAgentThereSNoPressureOrObligationYouLlBeConnectedWithAnExpertLocalAgentThereSNoPressureOrObligation self-stretch text-zinc-600 text-[16px] font-normal leading-normal">
              You’ll be connected with an expert local agent—there’s no pressure
              or obligation. You’ll be connected with an expert local
              agent—there’s no pressure or obligation.
            </div>
            <div className="AgencyDetails self-stretch h-[140px] pt-4 flex-col justify-start items-start gap-2 flex">
              <div className="ContactAddress self-stretch text-gray-800 text-[14px] font-medium leading-tight">
                Contact & Address
              </div>
              <div className="Contact self-stretch h-12 flex-col justify-start items-start gap-2 flex">
                <div className="Item justify-start items-center gap-2 inline-flex">
                  <div className="Sms w-4 h-4 relative">
                    <div className="Sms w-4 h-4 left-0 top-0 absolute"></div>
                    <Image
                      className="w-4 h-4 left-0 top-0 absolute"
                      src={Sms}
                      alt="Card 1"
                    />
                  </div>
                  <div className="SalesAgencyemailCom text-zinc-500 text-[14px] font-normal leading-tight">
                    sales@agencyemail.com
                  </div>
                </div>
                <div className="Item justify-start items-center gap-2 inline-flex">
                  <div className="Call w-4 h-4 relative">
                    <Image
                      className="w-4 h-4 left-0 top-0 absolute"
                      src={Call}
                      alt="Card 1"
                    />
                  </div>
                  <div className="6473703600 text-zinc-500 text-[14px] font-normal leading-tight">
                    (647) 370-3600
                  </div>
                </div>
              </div>
              <div className="Item justify-start items-start gap-2 inline-flex">
                <div className="Icon py-0.5 justify-start items-start flex">
                  <div className="Location w-4 h-4 relative">
                    <Image
                      className="w-4 h-4 left-0 top-0 absolute"
                      src={Loc}
                      alt="Card 1"
                    />
                  </div>
                </div>
                <div className="ADivisionOfCentury21EmpireRealtyInc205Toronto text-zinc-500 text-[14px] font-normal leading-tight">
                  A Division of Century 21 Empire Realty Inc.#205,
                  <br />
                  Toronto
                </div>
              </div>
            </div>
          </div>
          <div className="Contact w-[559px] p-8 bg-white rounded-xl shadow flex-col justify-start items-start gap-6 inline-flex">
            <div className="Agent self-stretch justify-start items-center gap-4 inline-flex">
              <div className="Image w-12 h-12 relative">
                <Image
                  className="w-12 h-12 left-0 top-0 absolute rounded-[80px]"
                  src={FormPhoto}
                  alt="Card 1"
                />
              </div>
              <div className="Name grow shrink basis-0 flex-col justify-start items-start gap-[1px] inline-flex">
                <div className="SallieJonhson self-stretch text-gray-800 text-[16px] font-medium leading-normal">
                  Sallie Jonhson
                </div>
                <div className="HomeOwnerAgent self-stretch text-zinc-500 text-[14px] font-normal leading-tight">
                  Home Owner/Agent
                </div>
              </div>
            </div>
            <div className="Field self-stretch h-[340px] flex-col justify-start items-start gap-4 flex">
              <div className="Field self-stretch h-12 px-4 py-3 bg-neutral-100 rounded-lg border border border border border-blue-600 justify-start items-center gap-3 inline-flex">
                <div className="FirstName grow shrink basis-0 text-gray-800 text-[14px] font-normal leading-tight">
                  First Name |*
                </div>
              </div>
              <div className="Field self-stretch h-12 px-4 py-3 bg-neutral-100 rounded-lg justify-start items-center gap-3 inline-flex">
                <div className="FirstName grow shrink basis-0 text-zinc-700 text-[14px] font-normal leading-tight">
                  Last Name*
                </div>
              </div>
              <div className="Field self-stretch h-12 px-4 py-3 bg-neutral-100 rounded-lg justify-start items-center gap-3 inline-flex">
                <div className="FirstName grow shrink basis-0 text-zinc-700 text-[14px] font-normal leading-tight">
                  Email*
                </div>
              </div>
              <div className="Field self-stretch h-12 px-4 py-3 bg-neutral-100 rounded-lg justify-start items-center gap-3 inline-flex">
                <div className="Flag justify-start items-center gap-1 flex">
                  <Image
                    className="w-5 h-5 relative"
                    src={Canada}
                    alt="Card 1"
                  />
                  <div className="ArrowDown w-4 h-4 relative">
                    <Image
                      className="w-4 h-4 left-0 top-0 absolute"
                      src={Arrow2}
                      alt="Card 1"
                    />
                  </div>
                </div>
                <div className="Phone grow shrink basis-0 text-zinc-700 text-[14px] font-normal leading-tight">
                  Phone*
                </div>
              </div>
              <div className="Field self-stretch h-12 px-4 py-3 rounded-lg border border border border border-gray-200 justify-start items-center gap-3 inline-flex">
                <div className="AreYouARealtor grow shrink basis-0 text-zinc-700 text-[14px] font-normal leading-tight">
                  Are you a realtor?*
                </div>
                <div className="ArrowDown w-4 h-4 relative">
                  <div className="ArrowDown w-4 h-4 left-0 top-0 absolute"></div>
                  <Image
                    className="w-4 h-4 left-0 top-0 absolute"
                    src={Arrow1}
                    alt="Card 1"
                  />
                </div>
              </div>
              <div className="Check self-stretch justify-start items-center gap-2 inline-flex">
                <div className="TickSquare w-5 h-5 relative">
                  <Image
                    className="w-5 h-5 left-0 top-0 absolute"
                    src={TickSquare}
                    alt="Card 1"
                  />
                </div>
                <div className="IConsentToReceiveElectronicCommunication grow shrink basis-0 text-zinc-700 text-[14px] font-normal leading-tight">
                  I consent to receive electronic communication
                </div>
              </div>
            </div>
            <div className="Button self-stretch h-12 px-6 py-3 bg-blue-600 rounded-lg justify-center items-center gap-3 inline-flex">
              <div className="Button text-white text-[14px] font-medium leading-tight">
                Register Now
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Form;
