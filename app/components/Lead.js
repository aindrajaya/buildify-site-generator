import React from "react";

function Lead() {
  return (
    <div>
      <div className="Lead w-[1440px] h-[344px] px-[149px] py-[60px] flex-col justify-start items-start inline-flex">
        <div className="Content self-stretch p-10 bg-blue-600 bg-opacity-10 rounded-lg justify-start items-center gap-8 inline-flex">
          <div className="Left grow shrink basis-0 h-36 justify-between items-center gap-8 flex">
            <div className="Tag w-[442px] flex-col justify-start items-start gap-4 inline-flex">
              <div className="Area self-stretch text-slate-950 text-[32px] font-medium leading-10">
                Register for information on new projects
              </div>
              <div className="EnsjOslo self-stretch text-zinc-600 text-[16px] font-normal leading-normal">
                Get priority access to receive the best available floorplans and
                lowest pricing ahead of the general public
              </div>
            </div>
            <div className="Field h-12 justify-start items-start gap-4 flex">
              <div className="Search grow shrink basis-0 h-12 px-4 py-2.5 bg-white rounded-lg border border border border border-gray-200 justify-start items-center gap-3 flex">
                <div className="EnterEmailAddress grow shrink basis-0 text-zinc-500 text-[14px] font-normal leading-tight">
                  Enter email address
                </div>
              </div>
              <div className="Button w-[97px] px-6 py-3 bg-blue-600 rounded-lg justify-start items-center gap-3 flex">
                <div className="Button text-white text-[14px] font-medium leading-tight">
                  Sign in
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Lead;
