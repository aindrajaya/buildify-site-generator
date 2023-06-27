import React, { useState } from 'react';

const RequestAccess = ({ isOpen, onClose }) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="bg-gray-900 bg-opacity-75 fixed inset-0 flex items-center justify-center z-50">
      <div className="fixed inset-0" onClick={onClose}></div>
      <div className="w-[600px] h-[644px] p-10 bg-white rounded-xl flex-col justify-start items-start gap-6">
        <div className="self-stretch pb-4 border border-gray-100 justify-start items-center gap-6 inline-flex">
          <div className="grow shrink basis-0 text-gray-800 text-18 font-medium leading-7">Register to Access</div>
          <div className="w-6 h-6 relative">
            <div className="w-6 h-6 left-0 top-0 absolute"></div>
          </div>
        </div>
        <div className="self-stretch h-[340px] flex-col justify-start items-start gap-4 flex">
          <div className="self-stretch h-12 px-4 py-3 bg-neutral-100 rounded-lg border border-blue-600 justify-start items-center gap-3 inline-flex">
            <div className="grow shrink basis-0 text-gray-800 text-14 font-normal leading-tight">First Name |*</div>
          </div>
          <div className="self-stretch h-12 px-4 py-3 bg-neutral-100 rounded-lg justify-start items-center gap-3 inline-flex">
            <div className="grow shrink basis-0 text-zinc-700 text-14 font-normal leading-tight">Last Name*</div>
          </div>
          <div className="self-stretch h-12 px-4 py-3 bg-neutral-100 rounded-lg justify-start items-center gap-3 inline-flex">
            <div className="grow shrink basis-0 text-zinc-700 text-14 font-normal leading-tight">Email*</div>
          </div>
          <div className="self-stretch h-12 px-4 py-3 bg-neutral-100 rounded-lg justify-start items-center gap-3 inline-flex">
            <div className="justify-start items-center gap-1 flex">
              <div className="w-5 h-5 relative" />
              <div className="w-4 h-4 relative">
                <div className="w-4 h-4 left-0 top-0 absolute"></div>
              </div>
            </div>
            <div className="grow shrink basis-0 text-zinc-700 text-14 font-normal leading-tight">Phone*</div>
          </div>
          <div className="self-stretch h-12 px-4 py-3 rounded-lg border border-gray-200 justify-start items-center gap-3 inline-flex">
            <div className="grow shrink basis-0 text-zinc-700 text-14 font-normal leading-tight">Are you a realtor?*</div>
            <div className="w-4 h-4 relative">
              <div className="w-4 h-4 left-0 top-0 absolute"></div>
            </div>
          </div>
          <div className="self-stretch justify-start items-center gap-2 inline-flex">
            <div className="w-5 h-5 relative">
              <div className="w-5 h-5 left-0 top-0 absolute"></div>
            </div>
            <div className="grow shrink basis-0 text-zinc-700 text-14 font-normal leading-tight">I consent to receive electronic communication</div>
          </div>
        </div>
        <div className="self-stretch h-12 px-6 py-3 bg-blue-600 rounded-lg justify-center items-center gap-3 inline-flex">
          <div className="text-white text-14 font-medium leading-tight">Register Now</div>
        </div>
        <div className="self-stretch text-zinc-500 text-14 font-normal leading-tight">Please check your text messages in 60 seconds. Follow the link in your SMS and you`ll be taken straight to the project portal, where you can access all the information about this project.</div>
      </div>
    </div>
  );
};

export default RequestAccess;
