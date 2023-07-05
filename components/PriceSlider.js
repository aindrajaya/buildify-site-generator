import React, { useState } from 'react';
import InputRange from 'react-input-range';
import 'react-input-range/lib/css/index.css';

const PriceSliderFilter = () => {
  const [price, setPrice] = useState({ min: 0, max: 1000 });

  const handlePriceChange = (event) => {
    const { name, value } = event.target;
    setPrice((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const formattedMinPrice = price.min * 1000;
  const formattedMaxPrice = price.max * 1000;

  return (
    <div className="w-[370px] h-36 p-4 bg-white rounded-lg shadow border border-neutral-100 flex-col justify-start items-start gap-6 inline-flex">
      <div className="self-stretch text-gray-800 text-[14px] font-medium leading-tight">Price Range</div>
      <div className="self-stretch justify-start items-center gap-8 inline-flex">
        <div className="w-[40%] flex flex-col gap-2">
          <div className="text-gray-800 text-[14px] font-medium leading-tight">Minimum</div>
          <div className="flex items-center gap-3">
            <div className="text-zinc-500 text-[14px] font-medium leading-tight">$</div>
            <input
              type="number"
              name="min"
              value={price.min}
              onChange={handlePriceChange}
              className="w-[100%] px-2 py-1.5 rounded-lg border-none bg-gray-100"
            />
          </div>
        </div>
        {/* <div className="w-3 h-[1px] bg-zinc-300"></div> */}
        <div className="w-[40%] flex flex-col gap-2">
          <div className="text-gray-800 text-[14px] font-medium leading-tight">Maximum</div>
          <div className="flex items-center gap-3">
            <div className="text-zinc-500 text-[14px] font-medium leading-tight">$</div>
            <input
              type="number"
              name="max"
              value={price.max}
              onChange={handlePriceChange}
              className="w-[100%] px-2 py-1.5 rounded-lg border-none bg-gray-100"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PriceSliderFilter;
