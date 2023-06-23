import React from 'react'

const ListingDetails = () => {
  return (
    <div className="max-w-[732px] h-auto p-0 flex-col justify-start items-start inline-flex">
      <div className="self-stretch h-[408px] pb-2 flex-col justify-start items-start gap-4 flex">
          <div className="px-8 justify-start items-center gap-10 inline-flex">
              <div className="p-[0px] rounded-lg justify-start items-center gap-2 flex">
                  <div className="w-[20px] h-[20px] relative">
                      <div className="w-[20px] h-[20px] left-[0px] top-[0px] absolute">
                      </div>
                  </div>
                  <div className="text-gray-800 text-[16px] font-medium leading-normal">Back to search</div>
              </div>
              <div className="p-[0px] justify-start items-center gap-[4px] flex">
                  <div className="text-zinc-500 text-[14px] font-normal leading-tight">Toronto</div>
                  <div className="w-[20px] h-[20px] relative">
                      <div className="w-[20px] h-[20px] left-[0px] top-[0px] absolute bg-zinc-300" />
                  </div>
                  <div className="text-zinc-700 text-[14px] font-medium leading-tight">House Name Here</div>
              </div>
          </div>
          <div className="self-stretch h-[360px] px-8 bg-white rounded-lg justify-start items-center gap-8 inline-flex">
              <img className="grow shrink basis-0 self-stretch rounded-lg" src="https://via.placeholder.com/668x360" />
              <div className="w-10 h-10 p-2 bg-black bg-opacity-40 rounded-lg justify-center items-center gap-2 flex">
                  <div className="w-6 h-6 relative">
                      <div className="w-6 h-6 left-[0px] top-[0px] absolute">
                      </div>
                  </div>
              </div>
              <div className="p-2 bg-black bg-opacity-40 rounded-lg justify-center items-center gap-2 flex">
                  <div className="text-white text-[14px] font-medium leading-tight">02/16</div>
              </div>
              <div className="w-10 h-10 p-2 bg-black bg-opacity-40 rounded-lg justify-center items-center gap-2 flex">
                  <div className="w-6 h-6 relative">
                      <div className="w-6 h-6 left-[0px] top-[0px] absolute">
                      </div>
                  </div>
              </div>
          </div>
      </div>
      <div className="self-stretch px-8 pt-4 pb-8 border border-gray-200 justify-between items-start gap-[12px] inline-flex">
          <div className="p-[0px] flex-col justify-start items-start gap-[12px] inline-flex">
              <div className="h-16 p-[0px] flex-col justify-start items-start gap-2 flex">
                  <div className="w-[676px] text-gray-800 text-[24px] font-medium leading-loose">Hose Name Will Add Here</div>
                  <div className="w-[676px] text-zinc-500 text-[16px] font-normal leading-normal">1245 E Ave Oakland</div>
              </div>
              <div className="h-6 p-[0px] flex-col justify-start items-start gap-2 flex">
                  <div className="w-[676px]"><div style={{ color: 'zinc-500', fontSize: '14px', fontWeight: 'normal', lineHeight: 'tight' }}>Start From:</div><span style={{ color: 'gray-800', fontSize: '14px', fontWeight: 'medium', lineHeight: 'tight' }}>$1,500,000</span></div>
              </div>
          </div>
          <div className="w-[173px] px-6 py-[12px] bg-blue-600 rounded-lg justify-center items-center gap-[12px] flex">
              <div className="text-white text-[16px] font-medium leading-normal">Request to Apply</div>
          </div>
      </div>
      <div className="self-stretch h-[276px] p-8 border border-gray-200 flex-col justify-start items-start gap-[20px] flex">
          <div className="self-stretch text-gray-800 text-[20px] font-medium leading-normal">Property Details</div>
          <div className="self-stretch"><span style={{ color: 'zinc', fontSize: '16px', fontWeight: 'normal', lineHeight: 'normal' }}>
              Welcome to Coastal Recharge - the very first home in the Overmoon collection! With 2518 square feet of immaculate interior space, this home is light, airy, and comfortable all at once. Its 5 bedroom, 2.5 bathroom layout is a perfect gathering place for up to 12 people.
              <br/><br/>
              Location, location, location. This home sits in a community of new builds just two blocks away from A1A and four blocks from the sand. From here, you’re within easy striking distance of dozens of restaurants and half a mile from Publix Super Market......
            </span>
            <span style={{ color: 'zinc', fontSize: '16px', fontWeight: 'normal', lineHeight: 'normal' }}> </span>
            <span style={{ color: 'blue-600', fontSize: '16px', fontWeight: 'medium', lineHeight: 'normal' }}>See more</span>
          </div>
      </div>
      <div className="self-stretch h-[202px] p-8 bg-white border border-gray-200 flex-col justify-start items-start gap-[20px] flex">
          <div className="self-stretch text-gray-800 text-[20px] font-medium leading-normal">Partners</div>
          <div className="self-stretch p-[0px] justify-start items-center gap-8 inline-flex">
              <div className="px-2 flex-col justify-start items-center gap-2 inline-flex">
                  <div className="w-12 h-12 bg-black bg-opacity-5 rounded-lg border border border border border-gray-100" />
                  <div className="p-[0px] flex-col justify-start items-center gap-[2px] flex">
                      <div className="text-center text-gray-800 text-[14px] font-medium leading-tight">Designer</div>
                      <div className="text-center text-zinc-500 text-[12px] font-normal leading-none">General Motors</div>
                  </div>
              </div>
              <div className="px-2 flex-col justify-start items-center gap-2 inline-flex">
                  <div className="w-12 h-12 bg-black bg-opacity-5 rounded-lg border border border border border-gray-100" />
                  <div className="p-[0px] flex-col justify-start items-center gap-[2px] flex">
                      <div className="text-center text-gray-800 text-[14px] font-medium leading-tight">Developer</div>
                      <div className="text-center text-zinc-500 text-[12px] font-normal leading-none">Valero Energy</div>
                  </div>
              </div>
              <div className="px-2 flex-col justify-start items-center gap-2 inline-flex">
                  <div className="w-12 h-12 bg-black bg-opacity-5 rounded-lg border border border border border-gray-100" />
                  <div className="p-[0px] flex-col justify-start items-center gap-[2px] flex">
                      <div className="text-center text-gray-800 text-[14px] font-medium leading-tight">Designer</div>
                      <div className="text-center text-zinc-500 text-[12px] font-normal leading-none">ConocoPhillips</div>
                  </div>
              </div>
          </div>
      </div>
      <div className="self-stretch h-[304px] p-8 border border-gray-200 flex-col justify-start items-center gap-[20px] flex">
          <div className="self-stretch text-gray-800 text-[20px] font-medium leading-normal">Information</div>
          <div className="self-stretch h-[196px] p-[0px] flex-col justify-start items-start gap-[20px] flex">
              <div className="self-stretch p-[0px] justify-start items-start gap-[45px] inline-flex">
                  <div className="grow shrink basis-0 p-[0px] flex-col justify-start items-start gap-[4px] inline-flex">
                      <div className="self-stretch text-zinc-700 text-[16px] font-medium leading-normal">Home Type</div>
                      <div className="self-stretch text-zinc-500 text-[16px] font-normal leading-normal">Condo</div>
                  </div>
                  <div className="grow shrink basis-0 p-[0px] flex-col justify-start items-start gap-[4px] inline-flex">
                      <div className="self-stretch text-zinc-700 text-[16px] font-medium leading-normal">Total Parking</div>
                      <div className="self-stretch text-zinc-500 text-[16px] font-normal leading-normal">0</div>
                  </div>
                  <div className="grow shrink basis-0 p-[0px] flex-col justify-start items-start gap-[4px] inline-flex">
                      <div className="self-stretch text-zinc-700 text-[16px] font-medium leading-normal">Maintenance</div>
                      <div className="self-stretch text-zinc-500 text-[16px] font-normal leading-normal">$0.69</div>
                  </div>
              </div>
              <div className="self-stretch p-[0px] justify-start items-start gap-[45px] inline-flex">
                  <div className="grow shrink basis-0 p-[0px] flex-col justify-start items-start gap-[4px] inline-flex">
                      <div className="self-stretch text-zinc-700 text-[16px] font-medium leading-normal">Estimated Completion</div>
                      <div className="self-stretch text-zinc-500 text-[16px] font-normal leading-normal">2025</div>
                  </div>
                  <div className="grow shrink basis-0 p-[0px] flex-col justify-start items-start gap-[4px] inline-flex">
                      <div className="self-stretch text-zinc-700 text-[16px] font-medium leading-normal">Other Option</div>
                      <div className="self-stretch text-zinc-500 text-[16px] font-normal leading-normal">Add here</div>
                  </div>
                  <div className="grow shrink basis-0 p-[0px] flex-col justify-start items-start gap-[4px] inline-flex">
                      <div className="self-stretch text-zinc-700 text-[16px] font-medium leading-normal">Other Option</div>
                      <div className="self-stretch text-zinc-500 text-[16px] font-normal leading-normal">Add here</div>
                  </div>
              </div>
              <div className="self-stretch p-[0px] justify-start items-start gap-[45px] inline-flex">
                  <div className="grow shrink basis-0 p-[0px] flex-col justify-start items-start gap-[4px] inline-flex">
                      <div className="self-stretch text-zinc-700 text-[16px] font-medium leading-normal">Property Taxes</div>
                      <div className="self-stretch text-zinc-500 text-[16px] font-normal leading-normal">1%</div>
                  </div>
                  <div className="grow shrink basis-0 p-[0px] opacity-0 flex-col justify-start items-start gap-[4px] inline-flex">
                      <div className="self-stretch text-zinc-700 text-[16px] font-medium leading-normal">Home Type</div>
                      <div className="self-stretch text-zinc-500 text-[16px] font-normal leading-normal">Condo</div>
                  </div>
                  <div className="grow shrink basis-0 p-[0px] opacity-0 flex-col justify-start items-start gap-[4px] inline-flex">
                      <div className="self-stretch text-zinc-700 text-[16px] font-medium leading-normal">Home Type</div>
                      <div className="self-stretch text-zinc-500 text-[16px] font-normal leading-normal">Condo</div>
                  </div>
              </div>
          </div>
      </div>
      <div className="self-stretch h-[296px] p-8 border border-gray-200 flex-col justify-start items-start gap-[20px] flex">
          <div className="self-stretch text-gray-800 text-[20px] font-medium leading-normal">Amenities</div>
          <div className="self-stretch p-[0px] justify-start items-start gap-6 inline-flex">
              <div className="grow shrink basis-0 p-[0px] flex-col justify-start items-start gap-4 inline-flex">
                  <div className="self-stretch p-[0px] justify-start items-center gap-[12px] inline-flex">
                      <div className="w-[20px] h-[20px] relative">
                          <div className="w-[20px] h-[20px] left-[0px] top-[0px] absolute">
                          </div>
                      </div>
                      <div className="w-[294px] text-zinc-500 text-[16px] font-normal leading-normal">Free street parking</div>
                  </div>
                  <div className="self-stretch p-[0px] justify-start items-center gap-[12px] inline-flex">
                      <div className="w-[20px] h-[20px] relative">
                          <div className="w-[20px] h-[20px] left-[0px] top-[0px] absolute">
                          </div>
                      </div>
                      <div className="w-[294px] text-zinc-500 text-[16px] font-normal leading-normal">24h electricity </div>
                  </div>
                  <div className="self-stretch p-[0px] justify-start items-center gap-[12px] inline-flex">
                      <div className="w-[20px] h-[20px] relative">
                          <div className="w-[20px] h-[20px] left-[0px] top-[0px] absolute">
                          </div>
                      </div>
                      <div className="w-[294px] text-zinc-500 text-[16px] font-normal leading-normal">Fire extinguisher </div>
                  </div>
                  <div className="self-stretch p-[0px] justify-start items-center gap-[12px] inline-flex">
                      <div className="w-[20px] h-[20px] relative">
                          <div className="w-[20px] h-[20px] left-[0px] top-[0px] absolute">
                          </div>
                      </div>
                      <div className="w-[294px] text-zinc-500 text-[16px] font-normal leading-normal">Home security</div>
                  </div>
              </div>
              <div className="grow shrink basis-0 p-[0px] flex-col justify-start items-start gap-4 inline-flex">
                  <div className="self-stretch p-[0px] justify-start items-center gap-[12px] inline-flex">
                      <div className="w-[20px] h-[20px] relative">
                          <div className="w-[20px] h-[20px] left-[0px] top-[0px] absolute">
                          </div>
                      </div>
                      <div className="w-[294px] text-zinc-500 text-[16px] font-normal leading-normal">Quiet surrounding</div>
                  </div>
                  <div className="self-stretch p-[0px] justify-start items-center gap-[12px] inline-flex">
                      <div className="w-[20px] h-[20px] relative">
                          <div className="w-[20px] h-[20px] left-[0px] top-[0px] absolute">
                          </div>
                      </div>
                      <div className="w-[294px] text-zinc-500 text-[16px] font-normal leading-normal">24h electricity </div>
                  </div>
                  <div className="self-stretch p-[0px] justify-start items-center gap-[12px] inline-flex">
                      <div className="w-[20px] h-[20px] relative">
                          <div className="w-[20px] h-[20px] left-[0px] top-[0px] absolute">
                          </div>
                      </div>
                      <div className="w-[294px] text-zinc-500 text-[16px] font-normal leading-normal">Fire extinguisher </div>
                  </div>
                  <div className="self-stretch p-[0px] justify-start items-center gap-[12px] inline-flex">
                      <div className="w-[20px] h-[20px] relative">
                          <div className="w-[20px] h-[20px] left-[0px] top-[0px] absolute">
                          </div>
                      </div>
                      <div className="w-[294px] text-zinc-500 text-[16px] font-normal leading-normal">Home security</div>
                  </div>
              </div>
          </div>
          <div className="p-[0px] rounded-lg justify-start items-center gap-2 inline-flex">
              <div className="text-blue-600 text-[16px] font-medium leading-normal">See More</div>
          </div>
      </div>
      <div className="self-stretch h-[284px] p-8 border border-gray-200 flex-col justify-start items-center gap-[20px] flex">
          <div className="self-stretch text-gray-800 text-[20px] font-medium leading-normal">Additional Information</div>
          <div className="self-stretch p-[0px] justify-center items-start gap-6 inline-flex">
              <div className="grow shrink basis-0 p-[0px] flex-col justify-start items-start gap-2 inline-flex">
                  <div className="self-stretch text-zinc-700 text-[16px] font-medium leading-normal">Extended Deposit Structure</div>
                  <div className="self-stretch text-zinc-500 text-[16px] font-normal leading-normal">$10,000 Bank Draft (with worksheet submission)<br/>Balance of 5% in 30 days<br/>5% on April 14, 2023<br/>5% on April 15, 2024<br/>5% on occupancy</div>
              </div>
              <div className="grow shrink basis-0 p-[0px] flex-col justify-start items-start gap-2 inline-flex">
                  <div className="self-stretch text-zinc-700 text-[16px] font-medium leading-normal">Free Assignment (Legal fee +HST applies)</div>
                  <div className="self-stretch">
                    <span style={{ color: 'zinc-700', fontSize: '16px', fontWeight: 'normal', lineHeight: 'normal' }}>Parking: </span>
                    <span style={{ color: 'zinc-500', fontSize: '16px', fontWeight: 'normal', lineHeight: 'normal' }}>$68,000 60,000*Currently available for suites 600 sf and larger. Other suites will be waitlisted<br/></span>
                    <span style={{ color: 'zinc-700', fontSize: '16px', fontWeight: 'normal', lineHeight: 'normal' }}>Locker: </span>
                    <span style={{ color: 'zinc-500', fontSize: '16px', fontWeight: 'normal', lineHeight: 'normal' }}>$6,000</span>
                  </div>
              </div>
          </div>
      </div>
      <div className="self-stretch h-[592px] p-8 border border-gray-200 flex-col justify-start items-start gap-[20px] flex">
          <div className="self-stretch text-gray-800 text-[20px] font-medium leading-normal">Floor Plans</div>
          <div className="self-stretch h-[440px] p-[0px] flex-col justify-start items-start flex">
              <div className="self-stretch pb-2 justify-between items-center gap-[346px] inline-flex">
                  <div className="p-[0px] border border-gray-200 justify-start items-start flex">
                      <div className="px-6 py-[12px] border border-blue-600 justify-start items-start gap-[10px] flex">
                          <div className="text-zinc-700 text-[14px] font-bold leading-tight">For Sale (4)</div>
                      </div>
                      <div className="px-6 py-[12px] border justify-start items-start gap-[10px] flex">
                          <div className="text-zinc-500 text-[14px] font-medium leading-tight">Already Sold</div>
                      </div>
                  </div>
                  <div className="p-[0px] justify-start items-start gap-4 flex">
                      <div className="p-[0px] justify-start items-center gap-2 flex">
                          <div className="px-4 py-[10px] rounded-lg border border border border border-gray-200 justify-start items-center gap-[12px] flex">
                              <div className="text-zinc-700 text-[14px] font-medium leading-tight">3 Bed (4)</div>
                              <div className="w-4 h-4 relative">
                                  <div className="w-4 h-4 left-[0px] top-[0px] absolute">
                                  </div>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
              <div className="h-[136px] p-2 bg-white rounded-lg shadow border border border border border-neutral-100 flex-col justify-start items-start flex">
                  <div className="self-stretch h-10 px-2 py-[12px] rounded-lg justify-start items-center gap-2 inline-flex">
                      <div className="text-zinc-500 text-[14px] font-normal leading-tight">All (8)</div>
                  </div>
                  <div className="self-stretch h-10 px-2 py-[12px] bg-neutral-100 rounded-lg justify-start items-center gap-2 inline-flex">
                      <div className="text-zinc-500 text-[14px] font-normal leading-tight">2 Bed (6)</div>
                  </div>
                  <div className="self-stretch h-10 px-2 py-[12px] rounded-lg justify-start items-center gap-2 inline-flex">
                      <div className="text-zinc-500 text-[14px] font-normal leading-tight">3 Bed (4)</div>
                  </div>
              </div>
              <div className="self-stretch py-[20px] border border-gray-200 justify-start items-center gap-6 inline-flex">
                  <div className="w-24 h-24 bg-black bg-opacity-5 rounded-lg" />
                  <div className="grow shrink basis-0 p-[0px] flex-col justify-start items-start gap-4 inline-flex">
                      <div className="self-stretch h-12 p-[0px] flex-col justify-start items-start gap-[4px] flex">
                          <div className="self-stretch text-zinc-700 text-[16px] font-medium leading-normal">Add Unit Name Here</div>
                          <div className="self-stretch p-[0px] justify-start items-center gap-6 inline-flex">
                              <div className="p-[0px] justify-start items-center gap-2 flex">
                                  <div className="w-4 h-4 relative">
                                      <div className="w-[13.33px] h-[13.33px] left-[1.33px] top-[1.33px] absolute">
                                      </div>
                                  </div>
                                  <div className="text-zinc-500 text-[14px] font-normal leading-tight">2 bath</div>
                              </div>
                              <div className="p-[0px] justify-start items-center gap-2 flex">
                                  <div className="w-4 h-4 relative" />
                                  <div className="text-zinc-500 text-[14px] font-normal leading-tight">2 beds</div>
                              </div>
                              <div className="p-[0px] justify-start items-center gap-2 flex">
                                  <div className="w-4 h-4 relative" />
                                  <div className="text-zinc-500 text-[14px] font-normal leading-tight">2,200 sq.ft.</div>
                              </div>
                          </div>
                      </div>
                      <div className="w-[488px] text-zinc-700 text-[16px] font-medium leading-normal">$350,000</div>
                  </div>
                  <div className="w-6 h-6 relative">
                      <div className="w-6 h-6 left-[0px] top-[0px] absolute">
                      </div>
                  </div>
              </div>
              <div className="w-[676px] h-[396px] bg-white bg-opacity-30 backdrop-blur-[10px]" />
              <div className="self-stretch py-[20px] border border-gray-200 justify-start items-center gap-6 inline-flex">
                  <div className="w-24 h-24 bg-black bg-opacity-5 rounded-lg" />
                  <div className="grow shrink basis-0 p-[0px] flex-col justify-start items-start gap-4 inline-flex">
                      <div className="self-stretch h-12 p-[0px] flex-col justify-start items-start gap-[4px] flex">
                          <div className="self-stretch text-zinc-700 text-[16px] font-medium leading-normal">Add Unit Name Here</div>
                          <div className="self-stretch p-[0px] justify-start items-center gap-6 inline-flex">
                              <div className="p-[0px] justify-start items-center gap-2 flex">
                                  <div className="w-4 h-4 relative">
                                      <div className="w-[13.33px] h-[13.33px] left-[1.33px] top-[1.33px] absolute">
                                      </div>
                                  </div>
                                  <div className="text-zinc-500 text-[14px] font-normal leading-tight">2 bath</div>
                              </div>
                              <div className="p-[0px] justify-start items-center gap-2 flex">
                                  <div className="w-4 h-4 relative" />
                                  <div className="text-zinc-500 text-[14px] font-normal leading-tight">2 beds</div>
                              </div>
                              <div className="p-[0px] justify-start items-center gap-2 flex">
                                  <div className="w-4 h-4 relative" />
                                  <div className="text-zinc-500 text-[14px] font-normal leading-tight">2,200 sq.ft.</div>
                              </div>
                          </div>
                      </div>
                      <div className="w-[488px] text-zinc-700 text-[16px] font-medium leading-normal">$350,000</div>
                  </div>
                  <div className="w-6 h-6 relative">
                      <div className="w-6 h-6 left-[0px] top-[0px] absolute">
                      </div>
                  </div>
              </div>
              <div className="h-12 px-6 py-[12px] bg-blue-600 rounded-lg justify-start items-center gap-[12px] inline-flex">
                  <div className="text-white text-[14px] font-medium leading-tight">Register to View</div>
              </div>
              <div className="self-stretch pt-[20px] justify-start items-center gap-6 inline-flex">
                  <div className="w-24 h-24 bg-black bg-opacity-5 rounded-lg" />
                  <div className="grow shrink basis-0 p-[0px] flex-col justify-start items-start gap-4 inline-flex">
                      <div className="self-stretch h-12 p-[0px] flex-col justify-start items-start gap-[4px] flex">
                          <div className="self-stretch text-zinc-700 text-[16px] font-medium leading-normal">Add Unit Name Here</div>
                          <div className="self-stretch p-[0px] justify-start items-center gap-6 inline-flex">
                              <div className="p-[0px] justify-start items-center gap-2 flex">
                                  <div className="w-4 h-4 relative">
                                      <div className="w-[13.33px] h-[13.33px] left-[1.33px] top-[1.33px] absolute">
                                      </div>
                                  </div>
                                  <div className="text-zinc-500 text-[14px] font-normal leading-tight">2 bath</div>
                              </div>
                              <div className="p-[0px] justify-start items-center gap-2 flex">
                                  <div className="w-4 h-4 relative" />
                                  <div className="text-zinc-500 text-[14px] font-normal leading-tight">2 beds</div>
                              </div>
                              <div className="p-[0px] justify-start items-center gap-2 flex">
                                  <div className="w-4 h-4 relative" />
                                  <div className="text-zinc-500 text-[14px] font-normal leading-tight">2,200 sq.ft.</div>
                              </div>
                          </div>
                      </div>
                      <div className="w-[488px] text-zinc-700 text-[16px] font-medium leading-normal">$350,000</div>
                  </div>
                  <div className="w-6 h-6 relative">
                      <div className="w-6 h-6 left-[0px] top-[0px] absolute">
                      </div>
                  </div>
              </div>
          </div>
          <div className="p-[0px] rounded-lg justify-start items-center gap-2 inline-flex">
              <div className="text-blue-600 text-[16px] font-medium leading-normal">See More</div>
          </div>
      </div>
      <div className="self-stretch h-[280px] p-8 border border-gray-200 flex-col justify-start items-start flex">
          <div className="self-stretch h-[216px] p-6 bg-blue-600 bg-opacity-10 rounded-lg flex-col justify-start items-start gap-8 flex">
              <div className="h-[88px] p-[0px] flex-col justify-start items-start gap-2 flex">
                  <div className="self-stretch text-gray-800 text-[24px] font-medium leading-loose">Register for information on new projects</div>
                  <div className="self-stretch text-zinc-600 text-[16px] font-normal leading-normal">Get priority access to receive the best available floorplans and lowest pricing ahead of the general public</div>
              </div>
              <div className="w-[411px] p-[0px] justify-start items-start gap-4 inline-flex">
                  <div className="grow shrink basis-0 h-12 px-4 py-[10px] bg-white rounded-lg border border border border border-gray-200 justify-start items-center gap-[12px] flex">
                      <div className="grow shrink basis-0 text-zinc-500 text-[14px] font-normal leading-tight">Enter email address</div>
                  </div>
                  <div className="w-[91px] px-6 py-[12px] bg-blue-600 rounded-lg justify-start items-center gap-[12px] flex">
                      <div className="text-white text-[14px] font-medium leading-tight">Sign in</div>
                  </div>
              </div>
          </div>
      </div>
      <div className="self-stretch h-112 p-8 border border-gray-200 flex-col justify-start items-start gap-[20px] flex">
          <div className="self-stretch text-gray-800 text-[20px] font-medium leading-normal">Where it’ll be</div>
          <div className="w-[676px] h-[340px] relative">
              <img className="w-[676px] h-[340px] left-[0px] top-[0px] absolute rounded-lg" src="https://via.placeholder.com/676x340" />
              <div className="w-[173px] h-[151px] p-[0px] left-[252px] top-[95px] absolute flex-col justify-start items-center gap-2 inline-flex">
                  <div className="px-4 py-[12px] bg-white rounded-lg shadow flex-col justify-start items-center gap-[4px] flex">
                      <div className="text-center text-gray-800 text-[16px] font-normal leading-normal">1245 E Ave Oakland</div>
                  </div>
                  <div className="w-[92.19px] h-[95px] relative">
                      <div className="w-[92.19px] h-[95px] left-[0px] top-[0px] absolute bg-blue-600 bg-opacity-10 rounded-full" />
                      <div className="w-[52.64px] h-[54.25px] left-[20.68px] top-[21.31px] absolute">
                          <div className="w-[52.64px] h-[54.25px] left-[-0px] top-[0px] absolute">
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </div>
      <div className="w-[732px] p-8 bg-blue-600 bg-opacity-10 justify-start items-center gap-[161px] inline-flex">
          <div className="grow shrink basis-0 p-8 bg-white rounded-xl shadow flex-col justify-start items-start gap-6 inline-flex">
              <div className="self-stretch pb-6 border border-gray-200 justify-start items-start inline-flex">
                  <div className="text-gray-800 text-[18px] font-medium leading-7">Download Floor Plans & Prices</div>
              </div>
              <div className="self-stretch p-[0px] justify-start items-center gap-4 inline-flex">
                  <div className="w-12 h-12 relative">
                      <img className="w-12 h-12 left-[0px] top-[0px] absolute rounded-[80px]" src="https://via.placeholder.com/48x48" />
                  </div>
                  <div className="grow shrink basis-0 p-[0px] flex-col justify-start items-start gap-[1px] inline-flex">
                      <div className="self-stretch text-gray-800 text-[16px] font-medium leading-normal">Sallie Jonhson</div>
                      <div className="self-stretch text-zinc-500 text-[14px] font-normal leading-tight">Home Owner/Agent</div>
                  </div>
              </div>
              <div className="self-stretch h-[340px] p-[0px] flex-col justify-start items-start gap-4 flex">
                  <div className="self-stretch h-12 px-4 py-[12px] bg-neutral-100 rounded-lg border border border border border-blue-600 justify-start items-center gap-[12px] inline-flex">
                      <div className="grow shrink basis-0 text-gray-800 text-[14px] font-normal leading-tight">First Name |*</div>
                  </div>
                  <div className="self-stretch h-12 px-4 py-[12px] bg-neutral-100 rounded-lg justify-start items-center gap-[12px] inline-flex">
                      <div className="grow shrink basis-0 text-zinc-700 text-[14px] font-normal leading-tight">Last Name*</div>
                  </div>
                  <div className="self-stretch h-12 px-4 py-[12px] bg-neutral-100 rounded-lg justify-start items-center gap-[12px] inline-flex">
                      <div className="grow shrink basis-0 text-zinc-700 text-[14px] font-normal leading-tight">Email*</div>
                  </div>
                  <div className="self-stretch h-12 px-4 py-[12px] bg-neutral-100 rounded-lg justify-start items-center gap-[12px] inline-flex">
                      <div className="p-[0px] justify-start items-center gap-[4px] flex">
                          <div className="w-[20px] h-[20px] relative" />
                          <div className="w-4 h-4 relative">
                              <div className="w-4 h-4 left-[0px] top-[0px] absolute">
                              </div>
                          </div>
                      </div>
                      <div className="grow shrink basis-0 text-zinc-700 text-[14px] font-normal leading-tight">Phone*</div>
                  </div>
                  <div className="self-stretch h-12 px-4 py-[12px] rounded-lg border border border border border-gray-200 justify-start items-center gap-[12px] inline-flex">
                      <div className="grow shrink basis-0 text-zinc-700 text-[14px] font-normal leading-tight">Are you a realtor?*</div>
                      <div className="w-4 h-4 relative">
                          <div className="w-4 h-4 left-[0px] top-[0px] absolute">
                          </div>
                      </div>
                  </div>
                  <div className="self-stretch p-[0px] justify-start items-center gap-2 inline-flex">
                      <div className="w-[20px] h-[20px] relative">
                          <div className="w-[20px] h-[20px] left-[0px] top-[0px] absolute">
                          </div>
                      </div>
                      <div className="grow shrink basis-0 text-zinc-700 text-[14px] font-normal leading-tight">I consent to receive electronic communication</div>
                  </div>
              </div>
              <div className="self-stretch h-12 px-6 py-[12px] bg-blue-600 rounded-lg justify-center items-center gap-[12px] inline-flex">
                  <div className="text-white text-[16px] font-medium leading-normal">Register Now</div>
              </div>
          </div>
      </div>
      <div className="self-stretch h-[492px] px-8 pt-8 pb-[60px] border flex-col justify-start items-center gap-[20px] flex">
          <div className="self-stretch text-gray-800 text-[20px] font-medium leading-normal">Featured Listings</div>
          <div className="self-stretch p-[0px] justify-center items-start gap-6 inline-flex">
              <div className="grow shrink basis-0 p-[0px] flex-col justify-start items-center gap-[12px] inline-flex">
                  <div className="self-stretch h-[272px] p-[0px] flex-col justify-start items-start flex">
                      <img className="self-stretch h-[272px] rounded-lg" src="https://via.placeholder.com/322x272" />
                      <div className="px-2 py-[4px] bg-black bg-opacity-40 rounded justify-center items-center gap-2 inline-flex">
                          <div className="text-white text-[12px] font-medium leading-none">Tag Here</div>
                      </div>
                  </div>
                  <div className="self-stretch h-[72px] p-[0px] flex-col justify-start items-start gap-[4px] flex">
                      <div className="self-stretch text-gray-800 text-[16px] font-medium leading-normal">Hose Name Will Add Here</div>
                      <div className="self-stretch text-zinc-500 text-[14px] font-normal leading-tight">1245 E Ave Oakland</div>
                      <div className="self-stretch">
                        <span style={{ color: 'zinc-500', fontSize: '14px', fontWeight: 'normal', lineHeight: 'tight' }}>Start From:</span>
                        <span style={{ color: 'gray-800', fontSize: '14px', fontWeight: 'normal', lineHeight: 'tight' }}> </span>
                        <span style={{ color: 'gray-800', fontSize: '14px', fontWeight: 'medium', lineHeight: 'tight' }}>$1,500,000</span>
                      </div>
                  </div>
              </div>
              <div className="grow shrink basis-0 p-[0px] flex-col justify-start items-center gap-[12px] inline-flex">
                  <div className="self-stretch h-[272px] p-[0px] flex-col justify-start items-start flex">
                      <img className="self-stretch h-[272px] rounded-lg" src="https://via.placeholder.com/322x272" />
                      <div className="px-2 py-[4px] bg-black bg-opacity-40 rounded justify-center items-center gap-2 inline-flex">
                          <div className="text-white text-[12px] font-medium leading-none">Tag Here</div>
                      </div>
                      <div className="p-[4px] bg-black bg-opacity-30 rounded-[200px] justify-center items-center inline-flex">
                          <div className="w-[12px] h-[12px] relative">
                              <div className="w-[12px] h-[12px] left-[0px] top-[0px] absolute">
                              </div>
                          </div>
                      </div>
                      <div className="p-[4px] bg-black bg-opacity-30 rounded-[200px] justify-center items-center inline-flex">
                          <div className="w-[12px] h-[12px] relative">
                              <div className="w-[12px] h-[12px] left-[0px] top-[0px] absolute">
                              </div>
                          </div>
                      </div>
                  </div>
                  <div className="self-stretch h-[72px] p-[0px] flex-col justify-start items-start gap-[4px] flex">
                      <div className="self-stretch text-gray-800 text-[16px] font-medium leading-normal">Hose Name Will Add Here</div>
                      <div className="self-stretch text-zinc-500 text-[14px] font-normal leading-tight">1245 E Ave Oakland</div>
                      <div className="self-stretch">
                        <span style={{ color: 'zinc-500', fontSize: '14px', fontWeight: 'normal', lineHeight: 'tight' }}>Start From:</span>
                        <span style={{ color: 'gray-800', fontSize: '14px', fontWeight: 'normal', lineHeight: 'tight' }}> </span>
                        <span style={{ color: 'gray-800', fontSize: '14px', fontWeight: 'medium', lineHeight: 'tight' }}>$1,500,000</span>
                      </div>
                  </div>
              </div>
          </div>
      </div>
      <div className="h-[403px] p-[0px] bg-blue-600 flex-col justify-start items-start flex">
          <div className="self-stretch p-8 border border-zinc-400 justify-start items-start gap-6 inline-flex">
              <div className="w-[442px] p-[0px] flex-col justify-start items-start gap-[12px] inline-flex">
                  <div className="w-[136px] p-[0px] justify-start items-center gap-2 inline-flex">
                      <div className="w-8 h-8 relative">
                          <div className="w-8 h-8 left-[-0px] top-[-0.80px] absolute">
                              <div className="w-[17.45px] h-4 left-[7.27px] top-[8.80px] absolute">
                              </div>
                          </div>
                      </div>
                      <div className="text-center text-white text-[20px] font-semibold leading-tight">Buildify</div>
                  </div>
                  <div className="self-stretch text-gray-200 text-[14px] font-normal leading-tight">A Division of Century 21 Empire Realty Inc.#205 - 1460 The Queensway, Toronto</div>
              </div>
              <div className="grow shrink basis-0 p-[0px] flex-col justify-start items-start gap-2 inline-flex">
                  <div className="self-stretch text-white text-[18px] font-medium leading-7">Contact</div>
                  <div className="self-stretch h-[44px] p-[0px] flex-col justify-start items-start gap-[4px] flex">
                      <div className="self-stretch text-gray-200 text-[14px] font-normal leading-tight">sales@agencyemail.com</div>
                      <div className="self-stretch text-gray-200 text-[14px] font-normal leading-tight">(647) 370-3600</div>
                  </div>
              </div>
          </div>
          <div className="self-stretch h-[255px] p-8 flex-col justify-start items-start gap-[20px] flex">
              <div className="p-[0px] flex-col justify-start items-center gap-[7px] flex">
                  <div className="p-[0px] justify-start items-center gap-[12px] inline-flex">
                      <div className="text-center text-white text-[18px] font-medium leading-7">Powered by </div>
                      <div className="w-[98.97px] h-6 relative">
                      </div>
                  </div>
                  <div className="text-center text-gray-200 text-[12px] font-normal leading-none">marketing for new homes and condos</div>
              </div>
              <div className="text-gray-200 text-[14px] font-normal leading-tight">Terms of Use & Privacy</div>
              <div className="self-stretch text-gray-200 text-[14px] font-normal leading-tight">* Prices, specifications, sizes, floorplan, keyplate & occupancy are subject to change without notice. Maintenance & taxes are estimations only and are finalized on condominium registration. All dimensions are approximate and subject to normal construction variances. Dimensions may exceed the useable floor area. Actual usable floor space may vary from the stated floor area.</div>
          </div>
      </div>
    </div>
  )
}

export default ListingDetails