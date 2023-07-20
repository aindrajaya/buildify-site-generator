import React, { useState } from 'react';
import CardSkeletonSingle from "../utils/CardSkeletonSingle";

function PropertyDetailsComponent({ dataFromServer, isLoading }) {
  const [showFullDetails, setShowFullDetails] = useState(false);
  
  const truncateText = (text, limit = 150) => {
    if (!text || typeof text !== 'string') return '';
    if (text.length <= limit) return text;
    
    return text.slice(0, limit) + '...';
  };

  const handleSeeMoreClick = () => {
    setShowFullDetails(!showFullDetails);
  };

  return (
    <div className="self-stretch p-8 border-t border-gray-200 flex-col justify-start items-start gap-4">
      <div className="self-stretch text-gray-800 text-2xl font-medium leading-normal">
        Property Details
      </div>
      <div className="self-stretch">
        <span className="text-zinc-500 text-base font-normal leading-normal">
          {isLoading ? <CardSkeletonSingle /> : 
            showFullDetails ? dataFromServer.summary : truncateText(dataFromServer.summary)
          }
        </span>
        <span className="text-zinc-500 text-base font-normal leading-normal">
          {" "}
        </span>
        <button onClick={handleSeeMoreClick} className="text-blue-600 text-base font-medium leading-normal">
          {showFullDetails ? "See Less" : "See More"}
        </button>
      </div>
    </div>
  );
}

export default PropertyDetailsComponent;
