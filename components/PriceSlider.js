import React, { useState } from 'react';
import InputRange from 'react-input-range';
import 'react-input-range/lib/css/index.css';

const PriceSliderFilter = () => {
  const [price, setPrice] = useState({ min: 0, max: 1000 });

  const handlePriceChange = (value) => {
    setPrice(value);
  };

  const formattedMinPrice = price.min * 1000;
  const formattedMaxPrice = price.max * 1000;

  return (
    <div className="p-4 flex flex-col space-y-4">
      <label htmlFor="price" className="text-sm font-medium text-gray-700">
        Price Range: ${formattedMinPrice.toLocaleString()} - ${formattedMaxPrice.toLocaleString()}
      </label>
      <div className='p-4'>
        <InputRange
          formatLabel={value => `$ ${value}K`}
          minValue={0}
          maxValue={1000}
          value={price}
          onChange={handlePriceChange}
        />
      </div>
    </div>
  );
};

export default PriceSliderFilter;
