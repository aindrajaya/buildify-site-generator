import React, { useState } from 'react';

const BedaAndBaths = ({newFilterQueryCallback}) => {
  const [bedrooms, setBedrooms] = useState('Any');
  const [bathrooms, setBathrooms] = useState('Any');

  const handleBedroomChange = (value) => {
    setBedrooms(value);
    if(value === 'Any') {
      value = "-";
    } else if(value === '4+') {
      value = "4";
    }
    newFilterQueryCallback({bed: value})
  };

  const handleBathroomChange = (value) => {
    setBathrooms(value);
    if(value === 'Any') {
      value = "-";
    } else if(value === '4+') { 
      value = "4";
    }
    newFilterQueryCallback({bath: value})
  };

  const bedroomOptions = ['Any', '1', '2', '3', '4+'];
  const bathroomOptions = ['Any', '1', '2', '3', '4+'];

  return (
    <div className="w-[330px] h-48 p-4 bg-white rounded-lg shadow border border-neutral-100 flex-col justify-start items-start gap-6 inline-flex">
      <div className="flex-col justify-start items-start gap-2 flex">
        <div className="self-stretch text-gray-800 text-[14px] font-medium leading-tight">Bedrooms</div>
        <div className="justify-start items-start gap-3 inline-flex">
          {bedroomOptions.map((option) => (
            <div
              key={option}
              className={`h-10 px-4 py-2 rounded-lg border ${
                bedrooms === option ? 'bg-blue-600' : 'border-gray-200'
              } justify-center items-center gap-2 flex`}
              onClick={() => handleBedroomChange(option)}
            >
              <div
                className={`text-${bedrooms === option ? 'white' : 'zinc-700'} text-[16px] font-${
                  bedrooms === option ? 'medium' : 'normal'
                } leading-normal`}
              >
                {option}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex-col justify-start items-start gap-2 flex">
        <div className="self-stretch text-gray-800 text-[14px] font-medium leading-tight">Bathrooms</div>
        <div className="justify-start items-start gap-3 inline-flex">
          {bathroomOptions.map((option) => (
            <div
              key={option}
              className={`h-10 px-4 py-2 rounded-lg border ${
                bathrooms === option ? 'bg-blue-600' : 'border-gray-200'
              } justify-center items-center gap-2 flex`}
              onClick={() => handleBathroomChange(option)}
            >
              <div
                className={`text-${bathrooms === option ? 'white' : 'zinc-700'} text-[16px] font-${
                  bathrooms === option ? 'medium' : 'normal'
                } leading-normal`}
              >
                {option}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BedaAndBaths;
