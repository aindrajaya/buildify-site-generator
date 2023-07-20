import React from 'react';
import COLLECTION_PROFILES from '../../utils/constants';
import CardSkeletonSingle from '../utils/CardSkeletonSingle';
import { LoadingSpinner } from '../utils/LoadingSpinner';
import { formatToUSD } from "../../utils/converter";

function TimelineComponent({ dataFromServer, isMobileView, isLoading }) {
    return <>
    <div className="self-stretch p-8 border-t border-gray-200 flex overflow-x-auto gap-4">
        <div className="flex-col justify-start items-start gap-4">
            <div className="text-gray-800 text-2xl font-medium leading-normal">
            Timeline
            </div>
            <br />
            <div className="h-6 flex-col justify-start items-start gap-2 mb-2">
                <span className="text-zinc-500 text-base font-normal leading-tight">
                    Selling Status: {" "}
                </span>
                {isLoading ? (<div className="inline-block"><LoadingSpinner /></div>)
                    : (
                    <span className="text-blue-600 text-base font-medium leading-tight">
                        { dataFromServer.sellingStatus }
                    </span>
                )}
            </div>
            <div className="h-6 flex-col justify-start items-start gap-2 mb-2">
                <span className="text-zinc-500 text-base font-normal leading-tight">
                    Estimated completion Date: {" "}
                </span>
                {isLoading ? (<div className="inline-block"><LoadingSpinner /></div>)
                    : (
                    <span className="text-blue-600 text-base font-medium leading-tight">
                        { dataFromServer.estimatedCompletionDate }
                    </span>
                )}
            </div>
            <div className="h-6 flex-col justify-start items-start gap-2 mb-2">
                <span className="text-zinc-500 text-base font-normal leading-tight">
                    Construction Status: {" "}
                </span>
                {isLoading ? (<div className="inline-block"><LoadingSpinner /></div>)
                    : (
                    <span className="text-blue-600 text-base font-medium leading-tight">
                        { dataFromServer.constructionStatus }
                    </span>
                )}
            </div>
        </div>
    </div>
    </>
}

export default TimelineComponent;