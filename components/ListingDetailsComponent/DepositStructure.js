import React from 'react';
import COLLECTION_PROFILES from '@/utils/constants';
import CardSkeletonSingle from '../utils/CardSkeletonSingle';
import { LoadingSpinner } from '../utils/LoadingSpinner';
import { formatToUSD } from "../../utils/converter";

function DepositStructureComponent({ dataFromServer, isMobileView, isLoading }) {
    return <>
    <div className="self-stretch p-8 border-t border-gray-200 grid grid-cols-1 gap-4">
        <div className="text-gray-800 text-2xl font-medium leading-normal">
          Deposit Structure
        </div>
        <div className="flex-col justify-start items-start gap-4 w-full">
          <div className="grid grid-cols-2 gap-6 w-full">
            {dataFromServer?.paymentStructures?.slice(0,1).map((item,idx) => (
                <div key={idx} className="flex-col justify-start items-start gap-2">
                    <div className="text-zinc-700 mb-2 text-base font-medium leading-normal">
                        { item.type }
                    </div>
                    <div key={idx} className="text-zinc-500 text-base font-normal leading-normal">
                        {item.milestones.map((list, idx2) => (
                            <div key={idx2}>
                                {list.text}
                                <br />
                            </div>
                        ))}
                    </div>
                </div>
            ))}
          </div>
        </div>
      </div>
    </>
}

export default DepositStructureComponent;