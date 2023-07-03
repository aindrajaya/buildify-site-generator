import React, { useState } from 'react';
import InputRange from 'react-input-range';
import 'react-input-range/lib/css/index.css';

const UnitSliderFilter = () => {
  const [beds, setBeds] = useState({ min: 1, max: 10 });
  const [baths, setBaths] = useState({ min: 1, max: 6 });

  const handleBedsChange = (value) => {
    setBeds(value);
  };

  const handleBathsChange = (value) => {
    setBaths(value);
  };

  return (
    <div className="p-4 flex flex-col space-y-4">
      <div className="flex flex-col space-y-2">
        <label htmlFor="beds" className="text-sm font-medium text-gray-700">
          Beds Range: {beds.min} - {beds.max}
        </label>
        <div className="p-4">
          <InputRange
            formatLabel={value => `${value} Units`}
            minValue={1}
            maxValue={10}
            value={beds}
            onChange={handleBedsChange}
          />
        </div>
      </div>
      <div className="flex flex-col space-y-2">
        <label htmlFor="baths" className="text-sm font-medium text-gray-700">
          Baths Range: {baths.min} - {baths.max}
        </label>
        <div className="p-4">
          <InputRange
            formatLabel={value => `${value} Units`}
            minValue={1}
            maxValue={6}
            value={baths}
            onChange={handleBathsChange}
          />
        </div>
      </div>
    </div>
  );
};

export default UnitSliderFilter;
