import React, { useState, useEffect  } from 'react';
import Image from "next/image";
import { BASE_URL } from '@/utils/constants';

function PartnersComponent({ id, isMobileView }) {
  const [partnerData, setPartnerData] = useState([]);
  const [numItemToShow, setNumItemToShow] = useState(2);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(
          `${BASE_URL}/api/buildings/multiple_profiles?id=${id}`
        );
        const data = await response.json();
        setPartnerData(data.results);
        console.error("multiple_profiles data:", data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }
    fetchData();
  }, [id]);

  const handleClickSeeMore = () => {
    setNumItemToShow(prevNum =>
      prevNum === 2 ? partnerData.length : 2
    )
  }

  return (
    <>
    {partnerData && partnerData?.slice(0, isMobileView ? numItemToShow : partnerData.length).map((item, idx) => (
        <div key={idx} className="p-0 flex-col justify-start items-start gap-2">
          <div className="relative pb-1" style={{
              height: '60px',
              width: "112px"
            }}>
              {item?.logo ?
                <Image src={item?.logo} alt="designer partner" layout='fill' objectFit='contain' />
                : ''
              }
          </div>
          <div className="text-zinc-700 flex justify-start items-center gap-4 text-base font-medium leading-normal">
            {item?.path?.split('/')[0]}
          </div>
          <div className="text-zinc-500 flex justify-start items-center gap-4 text-base font-normal leading-normal">
            {item?.name}
          </div>
        </div>
      ))}
      {isMobileView && partnerData.length > 2 && (
        <button className="text-blue-500 mt-2" onClick={handleClickSeeMore}>
          {numItemToShow === 2 ? "See More" : "See Less"}
        </button>
      )}
    </>
  );
}

export default PartnersComponent;