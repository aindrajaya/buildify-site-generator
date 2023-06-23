import React from 'react'

const ListingDetailsBaru = () => {
  return (
    <div className="max-w-[732px] h-auto p-0 flex-col justify-start items-start inline-flex">
      <div className="self-stretch pb-2 flex-col justify-start items-start gap-4 flex">
        <div className="px-8 md:px-4 lg:px-8 justify-start items-center gap-4 md:gap-2 lg:gap-10 flex">
          <div className="p-0 rounded-lg justify-start items-center gap-2 flex">
            <div className="w-6 h-6 md:w-[20px] md:h-[20px] relative">
              <div className="w-6 h-6 left-0 top-0 absolute bg-gray-800" />
            </div>
            <div className="text-gray-800 text-lg md:text-base font-medium leading-normal">Back to search</div>
          </div>
          <div className="p-0 justify-start items-center gap-2 md:gap-1 lg:gap-[4px] flex">
            <div className="text-zinc-500 text-base md:text-sm font-normal leading-tight">Toronto</div>
            <div className="w-4 h-4 md:w-[20px] md:h-[20px] relative">
              <div className="w-4 h-4 left-0 top-0 absolute bg-zinc-300" />
            </div>
            <div className="text-zinc-700 text-base md:text-sm font-medium leading-tight">House Name Here</div>
          </div>
        </div>
        <div className="self-stretch px-8 md:px-4 lg:px-8 bg-white rounded-lg justify-start items-center gap-4 md:gap-2 lg:gap-8 flex">
          <img className="w-full h-[360px] object-cover rounded-lg" src="https://via.placeholder.com/668x360" alt="Placeholder" />
          {/* <div className="w-8 h-8 md:w-10 md:h-10 p-2 bg-black bg-opacity-40 rounded-lg justify-center items-center gap-2 flex">
            <div className="w-4 h-4 md:w-6 md:h-6 relative">
              <div className="w-4 h-4 left-0 top-0 absolute bg-white rounded-lg" />
            </div>
          </div>
          <div className="p-2 bg-black bg-opacity-40 rounded-lg justify-center items-center gap-2 flex">
            <div className="text-white text-base md:text-sm font-medium leading-tight">02/16</div>
          </div>
          <div className="w-8 h-8 md:w-10 md:h-10 p-2 bg-black bg-opacity-40 rounded-lg justify-center items-center gap-2 flex">
            <div className="w-4 h-4 md:w-6 md:h-6 relative">
              <div className="w-4 h-4 left-0 top-0 absolute bg-white rounded-lg" />
            </div>
          </div> */}
        </div>
      </div>
      <div className="self-stretch px-8 pt-4 pb-8 border border-gray-200 flex-col md:flex-row md:justify-between items-start md:gap-12">
        <div className="p-0 flex-col justify-start items-start gap-12">
          <div className="h-16 flex-col justify-start items-start gap-2">
            <div className="text-gray-800 text-2xl font-medium leading-loose">House Name Will Add Here</div>
            <div className="text-zinc-500 text-base font-normal leading-normal">1245 E Ave Oakland</div>
          </div>
          <div className="h-6 flex-col justify-start items-start gap-2">
            <div>
              <div className="text-zinc-500 text-base font-normal leading-tight">Start From:</div>
              <span className="text-gray-800 text-base font-medium leading-tight">$1,500,000</span>
            </div>
          </div>
        </div>
        <div className="w-full md:w-160px px-6 py-4 bg-blue-600 rounded-lg justify-center items-center gap-12 flex md:mt-12">
          <div className="text-white text-base font-medium leading-normal">Request to Apply</div>
        </div>
      </div>
      <div className="self-stretch p-8 border border-gray-200 flex-col justify-start items-start gap-4">
        <div className="self-stretch text-gray-800 text-2xl font-medium leading-normal">Property Details</div>
        <div className="self-stretch">
          <span className="text-zinc-500 text-base font-normal leading-normal">
            Welcome to Coastal Recharge - the very first home in the Overmoon collection! With 2518 square feet of immaculate interior space, this home is light, airy, and comfortable all at once. Its 5 bedroom, 2.5 bathroom layout is a perfect gathering place for up to 12 people.
            <br/><br/>
            Location, location, location. This home sits in a community of new builds just two blocks away from A1A and four blocks from the sand. From here, you’re within easy striking distance of dozens of restaurants and half a mile from Publix Super Market...
          </span>
          <span className="text-zinc-500 text-base font-normal leading-normal"> </span>
          <span className="text-blue-600 text-base font-medium leading-normal">See more</span>
        </div>
      </div>
      <div className="self-stretch p-8 bg-white border border-gray-200 flex-col justify-start items-start gap-4">
        <div className="self-stretch text-gray-800 text-2xl font-medium leading-normal">Partners</div>
        <div className="self-stretch p-0 justify-start items-center gap-8 inline-flex">
          <div className="px-2 flex-col justify-start items-center gap-2 inline-flex">
            <div className="w-12 h-12 bg-black bg-opacity-5 rounded-lg border border border-gray-100" />
            <div className="p-0 flex-col justify-start items-center gap-2 flex">
              <div className="text-center text-gray-800 text-base font-medium leading-tight">Designer</div>
              <div className="text-center text-zinc-500 text-sm font-normal leading-none">General Motors</div>
            </div>
          </div>
          <div className="px-2 flex-col justify-start items-center gap-2 inline-flex">
            <div className="w-12 h-12 bg-black bg-opacity-5 rounded-lg border border border-gray-100" />
            <div className="p-0 flex-col justify-start items-center gap-2 flex">
              <div className="text-center text-gray-800 text-base font-medium leading-tight">Developer</div>
              <div className="text-center text-zinc-500 text-sm font-normal leading-none">Valero Energy</div>
            </div>
          </div>
          <div className="px-2 flex-col justify-start items-center gap-2 inline-flex">
            <div className="w-12 h-12 bg-black bg-opacity-5 rounded-lg border border border-gray-100" />
            <div className="p-0 flex-col justify-start items-center gap-2 flex">
              <div className="text-center text-gray-800 text-base font-medium leading-tight">Designer</div>
              <div className="text-center text-zinc-500 text-sm font-normal leading-none">ConocoPhillips</div>
            </div>
          </div>
        </div>
      </div>
      <div className="self-stretch p-8 border border-gray-200 flex-col justify-start items-center gap-4">
        <div className="self-stretch text-gray-800 text-2xl font-medium leading-normal">Information</div>
        <div className="self-stretch p-0 flex-col justify-start items-start gap-4">
          <div className="self-stretch justify-start items-start gap-4 flex">
            <div className="p-0 flex-col justify-start items-start gap-2">
              <div className="self-stretch text-zinc-700 text-base font-medium leading-normal">Home Type</div>
              <div className="self-stretch text-zinc-500 text-base font-normal leading-normal">Condo</div>
            </div>
            <div className="p-0 flex-col justify-start items-start gap-2">
              <div className="self-stretch text-zinc-700 text-base font-medium leading-normal">Total Parking</div>
              <div className="self-stretch text-zinc-500 text-base font-normal leading-normal">0</div>
            </div>
            <div className="p-0 flex-col justify-start items-start gap-2">
              <div className="self-stretch text-zinc-700 text-base font-medium leading-normal">Maintenance</div>
              <div className="self-stretch text-zinc-500 text-base font-normal leading-normal">$0.69</div>
            </div>
          </div>
          <div className="self-stretch justify-start items-start gap-4 flex">
            <div className="p-0 flex-col justify-start items-start gap-2">
              <div className="self-stretch text-zinc-700 text-base font-medium leading-normal">Estimated Completion</div>
              <div className="self-stretch text-zinc-500 text-base font-normal leading-normal">2025</div>
            </div>
            <div className="p-0 flex-col justify-start items-start gap-2">
              <div className="self-stretch text-zinc-700 text-base font-medium leading-normal">Other Option</div>
              <div className="self-stretch text-zinc-500 text-base font-normal leading-normal">Add here</div>
            </div>
            <div className="p-0 flex-col justify-start items-start gap-2">
              <div className="self-stretch text-zinc-700 text-base font-medium leading-normal">Other Option</div>
              <div className="self-stretch text-zinc-500 text-base font-normal leading-normal">Add here</div>
            </div>
          </div>
          <div className="self-stretch justify-start items-start gap-4 flex">
            <div className="p-0 flex-col justify-start items-start gap-2">
              <div className="self-stretch text-zinc-700 text-base font-medium leading-normal">Property Taxes</div>
              <div className="self-stretch text-zinc-500 text-base font-normal leading-normal">1%</div>
            </div>
            <div className="p-0 opacity-0 flex-col justify-start items-start gap-2">
              <div className="self-stretch text-zinc-700 text-base font-medium leading-normal">Home Type</div>
              <div className="self-stretch text-zinc-500 text-base font-normal leading-normal">Condo</div>
            </div>
            <div className="p-0 opacity-0 flex-col justify-start items-start gap-2">
              <div className="self-stretch text-zinc-700 text-base font-medium leading-normal">Home Type</div>
              <div className="self-stretch text-zinc-500 text-base font-normal leading-normal">Condo</div>
            </div>
          </div>
        </div>
      </div>
      <div className="self-stretch p-8 border border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex-col justify-start items-start gap-4">
          <div className="text-gray-800 text-2xl font-medium leading-normal">Amenities</div>
          <div className="flex-col justify-start items-start gap-6">
            <div className="flex justify-start items-start gap-4">
              <div className="flex justify-start items-center gap-4">
                <div className="w-6 h-6 bg-black bg-opacity-5 rounded-lg" />
                <div className="text-zinc-500 text-base font-normal leading-normal">Free street parking</div>
              </div>
              <div className="flex justify-start items-center gap-4">
                <div className="w-6 h-6 bg-black bg-opacity-5 rounded-lg" />
                <div className="text-zinc-500 text-base font-normal leading-normal">24h electricity</div>
              </div>
              <div className="flex justify-start items-center gap-4">
                <div className="w-6 h-6 bg-black bg-opacity-5 rounded-lg" />
                <div className="text-zinc-500 text-base font-normal leading-normal">Fire extinguisher</div>
              </div>
            </div>
            <div className="flex justify-start items-start gap-4">
              <div className="flex justify-start items-center gap-4">
                <div className="w-6 h-6 bg-black bg-opacity-5 rounded-lg" />
                <div className="text-zinc-500 text-base font-normal leading-normal">Home security</div>
              </div>
              <div className="flex justify-start items-center gap-4">
                <div className="w-6 h-6 bg-black bg-opacity-5 rounded-lg" />
                <div className="text-zinc-500 text-base font-normal leading-normal">Quiet surrounding</div>
              </div>
              <div className="flex justify-start items-center gap-4">
                <div className="w-6 h-6 bg-black bg-opacity-5 rounded-lg" />
                <div className="text-zinc-500 text-base font-normal leading-normal">24h electricity</div>
              </div>
            </div>
            <div className="flex justify-start items-start gap-4">
              <div className="flex justify-start items-center gap-4">
                <div className="w-6 h-6 bg-black bg-opacity-5 rounded-lg" />
                <div className="text-zinc-500 text-base font-normal leading-normal">Fire extinguisher</div>
              </div>
              <div className="flex justify-start items-center gap-4">
                <div className="w-6 h-6 bg-black bg-opacity-5 rounded-lg" />
                <div className="text-zinc-500 text-base font-normal leading-normal">Home security</div>
              </div>
              <div className="flex justify-start items-center gap-4">
                <div className="w-6 h-6 bg-black bg-opacity-5 rounded-lg" />
                <div className="text-zinc-500 text-base font-normal leading-normal">See more</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="self-stretch p-8 border border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex-col justify-start items-start gap-4">
          <div className="text-gray-800 text-2xl font-medium leading-normal">Additional Information</div>
          <div className="flex-col justify-start items-start gap-6">
            <div className="flex-col justify-start items-start gap-2">
              <div className="text-zinc-700 text-base font-medium leading-normal">Extended Deposit Structure</div>
              <div className="text-zinc-500 text-base font-normal leading-normal">$10,000 Bank Draft (with worksheet submission)<br/>Balance of 5% in 30 days<br/>5% on April 14, 2023<br/>5% on April 15, 2024<br/>5% on occupancy</div>
            </div>
            <div className="flex-col justify-start items-start gap-2">
              <div className="text-zinc-700 text-base font-medium leading-normal">Free Assignment (Legal fee +HST applies)</div>
              <div>
                <span className="text-zinc-700 text-base font-normal leading-normal">Parking: </span>
                <span className="text-zinc-500 text-base font-normal leading-normal">$68,000 60,000*Currently available for suites 600 sf and larger. Other suites will be waitlisted<br/></span>
                <span className="text-zinc-700 text-base font-normal leading-normal">Locker: </span>
                <span className="text-zinc-500 text-base font-normal leading-normal">$6,000</span>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}

export default ListingDetailsBaru