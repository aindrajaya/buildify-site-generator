import React from "react";
import Image from "next/image";
import FormPhoto from "../public/assets/images/form-photo.png";
import Canada from "../public/assets/images/canada.png";
import TickSquare from "../public/assets/images/tick-square.png";
import Sms from "../public/assets/images/sms.png";
import Loc from "../public/assets/images/location.png";
import Call from "../public/assets/images/call.png";
import Arrow1 from "../public/assets/images/arrow-down-form.png";
import Arrow2 from "../public/assets/images/arrow-down.png";

function Form() {
  return (
    <div className=" w-[100%] py-[60px] flex-col justify-center items-center gap-2 flex">
      <div className=" w-[100%] px-[25px] md:px-[50px] py-20 bg-blue-600 bg-opacity-10 justify-center items-center gap-[161px] flex flex-col md:flex-row">
        <div className=" w-[1440px] max-2xl:w-[100%] h-[100%] py-[0] md:py-[120px] justify-between items-center gap-[60px] flex flex-col md:flex-row">
          <div className=" w-[100%] md:w-[442px] flex-col justify-center items-center gap-4 inline-flex">
            <div className=" self-stretch text-gray-800 text-[36px] font-medium leading-10">
              Talk to a Buildify agent
            </div>
            <div className=" self-stretch text-zinc-600 text-[16px] font-normal leading-normal">
              You’ll be connected with an expert local agent—there’s no pressure
              or obligation. You’ll be connected with an expert local
              agent—there’s no pressure or obligation.
            </div>
            <div className=" self-stretch h-[140px] pt-4 flex-col justify-start items-start gap-2 flex">
              <div className=" self-stretch text-gray-800 text-[14px] font-medium leading-tight">
                Contact & Address
              </div>
              <div className=" self-stretch h-12 flex-col justify-start items-start gap-2 flex">
                <div className=" justify-start items-center gap-2 inline-flex">
                  <div className=" w-4 h-4 relative">
                    <div className=" w-4 h-4 left-0 top-0 absolute"></div>
                    <Image
                      className="w-4 h-4 left-0 top-0 absolute"
                      src={Sms}
                      alt="Card 1"
                    />
                  </div>
                  <div className=" text-zinc-500 text-[14px] font-normal leading-tight">
                    sales@agencyemail.com
                  </div>
                </div>
                <div className=" justify-start items-center gap-2 inline-flex">
                  <div className=" w-4 h-4 relative">
                    <Image
                      className="w-4 h-4 left-0 top-0 absolute"
                      src={Call}
                      alt="Card 1"
                    />
                  </div>
                  <div className=" text-zinc-500 text-[14px] font-normal leading-tight">
                    (647) 370-3600
                  </div>
                </div>
              </div>
              <div className=" justify-start items-start gap-2 inline-flex">
                <div className=" py-0.5 justify-start items-start flex">
                  <div className=" w-4 h-4 relative">
                    <Image
                      className="w-4 h-4 left-0 top-0 absolute"
                      src={Loc}
                      alt="Card 1"
                    />
                  </div>
                </div>
                <div className=" text-zinc-500 text-[14px] font-normal leading-tight">
                  A Division of Century 21 Empire Realty Inc.#205,
                  <br />
                  Toronto
                </div>
              </div>
            </div>
          </div>
          <div className=" w-[100%] md:w-[559px] p-8 bg-white rounded-xl shadow flex-col justify-start items-start gap-6 inline-flex">
            <div className=" self-stretch justify-start items-center gap-4 inline-flex">
              <div className=" w-12 h-12 relative">
                <Image
                  className="w-12 h-12 left-0 top-0 absolute rounded-[80px]"
                  src={FormPhoto}
                  alt="Card 1"
                />
              </div>
              <div className=" grow shrink basis-0 flex-col justify-start items-start gap-[1px] inline-flex">
                <div className=" self-stretch text-gray-800 text-[16px] font-medium leading-normal">
                  Sallie Jonhson
                </div>
                <div className=" self-stretch text-zinc-500 text-[14px] font-normal leading-tight">
                  Home Owner/Agent
                </div>
              </div>
            </div>
            <div className=" self-stretch h-[340px] flex-col justify-start items-start gap-4 flex">
              <div className=" self-stretch h-12 px-4 py-3 bg-neutral-100 rounded-lg border border border border border-blue-600 justify-start items-center gap-3 inline-flex">
                <div className=" grow shrink basis-0 text-gray-800 text-[14px] font-normal leading-tight">
                  First Name |*
                </div>
              </div>
              <div className=" self-stretch h-12 px-4 py-3 bg-neutral-100 rounded-lg justify-start items-center gap-3 inline-flex">
                <div className=" grow shrink basis-0 text-zinc-700 text-[14px] font-normal leading-tight">
                  Last Name*
                </div>
              </div>
              <div className=" self-stretch h-12 px-4 py-3 bg-neutral-100 rounded-lg justify-start items-center gap-3 inline-flex">
                <div className=" grow shrink basis-0 text-zinc-700 text-[14px] font-normal leading-tight">
                  Email*
                </div>
              </div>
              <div className=" self-stretch h-12 px-4 py-3 bg-neutral-100 rounded-lg justify-start items-center gap-3 inline-flex">
                <div className=" justify-start items-center gap-1 flex">
                  <Image
                    className="w-5 h-5 relative"
                    src={Canada}
                    alt="Card 1"
                  />
                  <div className=" w-4 h-4 relative">
                    <Image
                      className="w-4 h-4 left-0 top-0 absolute"
                      src={Arrow2}
                      alt="Card 1"
                    />
                  </div>
                </div>
                <div className=" grow shrink basis-0 text-zinc-700 text-[14px] font-normal leading-tight">
                  Phone*
                </div>
              </div>
              <div className=" self-stretch h-12 px-4 py-3 rounded-lg border border border border border-gray-200 justify-start items-center gap-3 inline-flex">
                <div className=" grow shrink basis-0 text-zinc-700 text-[14px] font-normal leading-tight">
                  Are you a realtor?*
                </div>
                <div className=" w-4 h-4 relative">
                  <Image
                    className="w-4 h-4 left-0 top-0 absolute"
                    src={Arrow1}
                    alt="Card 1"
                  />
                </div>
              </div>
              <div className=" self-stretch justify-start items-center gap-2 inline-flex">
                <div className=" w-5 h-5 relative">
                  <Image
                    className="w-5 h-5 left-0 top-0 absolute"
                    src={TickSquare}
                    alt="Card 1"
                  />
                </div>
                <div className=" grow shrink basis-0 text-zinc-700 text-[14px] font-normal leading-tight">
                  I consent to receive electronic communication
                </div>
              </div>
            </div>
            <div className=" self-stretch h-12 px-6 py-3 bg-blue-600 rounded-lg justify-center items-center gap-3 inline-flex">
              <div className=" text-white text-[14px] font-medium leading-tight">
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
