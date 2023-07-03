import React from "react";

function Lead() {
  return (
    <div className="w-[100%] flex justify-center items-center">
      <div className=" w-[1440px] px-[25px] md:px-[50px] py-[120px] flex-col justify-center items-start md:items-center flex">
        <div className=" self-stretch p-4 md:p-10 bg-blue-600 bg-opacity-10 rounded-lg gap-8 justify-start items-center inline-flex">
          <div className=" grow shrink basis-0 h-36 gap-8 justify-center md:justify-between items-center flex flex-col md:flex-row">
            <div className=" w-[100%] md:w-[50%] mr-0 md:mr-28 flex-col justify-start items-start gap-4 inline-flex">
              <div className=" self-stretch text-slate-950 text-[32px] font-medium leading-10">
                Register for information on new projects
              </div>
              <div className=" self-stretch text-zinc-600 text-[16px] font-normal leading-normal">
                Get priority access to receive the best available floorplans and
                lowest pricing ahead of the general public
              </div>
            </div>
            <div className=" w-[100%] md:w-[50%] ml-0 md:ml-28 justify-start items-start gap-4 flex flex-col md:flex-row">
              <div className="w-[100%] grow shrink basis-0 px-4 py-3 bg-white rounded-lg border border border border border-gray-200 justify-start items-center gap-3 flex">
                <div className=" grow shrink basis-0 text-zinc-500 text-[10px] md:text-[14px] font-normal leading-tight">
                  Enter email address
                </div>
              </div>
              <div className=" w-[97px] px-6 py-3 bg-blue-600 rounded-lg justify-start items-center gap-3 flex">
                <div className=" text-white text-[14px] font-medium leading-tight">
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
