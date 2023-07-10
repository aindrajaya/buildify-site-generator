import React, { useState } from 'react';
import Spinner from './utils/Spinner';

const PriceInputComponent = ({newFilterQueryCallback }) => {
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [isLoadingApply, setIsLoadingApply] = useState(false);

  const handleMinPriceChange = (event) => {
    setMinPrice(event.target.value);
  };

  const handleMaxPriceChange = (event) => {
    setMaxPrice(event.target.value);
  };

  const handleFilterClick = () => {
    const min = parseFloat(minPrice);
    const max = parseFloat(maxPrice);
    setIsLoadingApply(true);
    newFilterQueryCallback({ minPrice: min, maxPrice: max });
    setTimeout(() => {
      setIsLoadingApply(false);
    }, 4000);
    if (min <= max) {
      // Handle valid price range
      // You can perform any action here
    } else {
      // Handle invalid price range
      // You can show an error message or perform any other action
    }
  };

  return (
    <div className="w-[370px] h-46 p-4 bg-white rounded-lg shadow border border-neutral-100 flex-col justify-start items-start gap-6 inline-flex">
      <div className="self-stretch text-gray-800 text-[14px] font-medium leading-tight">Price Range</div>
      <div className="self-stretch justify-start items-center gap-8 inline-flex">
        <div className="grow shrink basis-0 flex-col justify-start items-start gap-2 inline-flex">
          <div className="self-stretch text-gray-800 text-[14px] font-medium leading-tight">Minimum</div>
          <div className="self-stretch px-3 py-2.5 rounded-lg border border-gray-200 justify-start items-center gap-3 inline-flex">
            <div className="grow shrink basis-0 text-zinc-500 text-[14px] font-medium leading-tight">$</div>
            <input
              type="number"
              value={minPrice}
              onChange={handleMinPriceChange}
              placeholder='Price'
              className="w-[90%] h-[26px] text-zinc-700 text-[14px] font-normal leading-normal bg-transparent border-none focus:outline-none"
            />
          </div>
        </div>
        <div className="w-3 h-[1px] bg-zinc-300" />
        <div className="grow shrink basis-0 flex-col justify-start items-start gap-2 inline-flex">
          <div className="self-stretch text-gray-800 text-[14px] font-medium leading-tight">Maximum</div>
          <div className="self-stretch px-3 py-2.5 rounded-lg border border-gray-200 justify-start items-center gap-3 inline-flex">
            <div className="grow shrink basis-0 text-zinc-500 text-[14px] font-medium leading-tight">$</div>
            <input
              type="number"
              value={maxPrice}
              onChange={handleMaxPriceChange}
              placeholder='Price'
              className="w-[90%] h-[26px] text-zinc-700 text-[14px] font-normal leading-normal bg-transparent border-none focus:outline-none"
            />
          </div>
        </div>
      </div>
      <div className='self-stretch text-gray-800 text-[14px] font-medium leading-tight'>
        <button className='' type='button' onClick={handleFilterClick}>
          {isLoadingApply ? (
            <Spinner /> 
          ) : (
            'Apply'
          )}
        </button>
      </div>
    </div>
  );
};

export default PriceInputComponent;
