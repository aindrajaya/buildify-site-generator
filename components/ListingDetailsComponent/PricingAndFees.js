import React from 'react';
import COLLECTION_PROFILES from '@/utils/constants';
import CardSkeletonSingle from '../utils/CardSkeletonSingle';
import { LoadingSpinner } from '../utils/LoadingSpinner';
import { formatToUSD } from "../../utils/converter";

function PricingAndFeesComponent({ dataFromServer, isMobileView, isLoading }) {
    return <>
    <div className="self-stretch p-8 border-t border-gray-200 flex overflow-x-auto gap-4">
        <div className="flex-col justify-start items-start gap-4">
            <div className="text-gray-800 text-2xl font-medium leading-normal">
            Pricing and fees
            </div>
            <br />
            {/* It must be column view */}
            <div className="self-stretch p-0 flex-col justify-start items-start gap-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 md:mt-0">
                    {/* First column */}
                    <div className="p-0 flex-col justify-start items-start gap-2">
                        <div className="self-stretch text-zinc-700 text-base font-medium leading-normal">
                            Pricing Cost
                        </div>
                        <div className="self-stretch text-zinc-500 text-base font-normal leading-normal">
                            {isLoading ? <CardSkeletonSingle /> : formatToUSD(dataFromServer?.startPricePerSqFeet || 0)}
                        </div>
                    </div>
                    <div className="p-0 flex-col justify-start items-start gap-2">
                        <div className="self-stretch text-zinc-700 text-base font-medium leading-normal">
                            Storage Cost
                        </div>
                        <div className="self-stretch text-zinc-500 text-base font-normal leading-normal">
                            {isLoading ? (<CardSkeletonSingle />) : (
                                dataFromServer?.storageCost ? formatToUSD(dataFromServer?.storageCost || 0) : "Please contact sales representative for details"
                            )}
                        </div>
                    </div>
                    <div className="p-0 flex-col justify-start items-start gap-2">
                        <div className="self-stretch text-zinc-700 text-base font-medium leading-normal">
                            Maintenance Fee
                        </div>
                        <div className="self-stretch text-zinc-500 text-base font-normal leading-normal">
                            {isLoading ? (
                            <CardSkeletonSingle />
                            ) : (
                                dataFromServer?.ccOrMaintFee ? formatToUSD(dataFromServer?.ccOrMaintFee || 0) : "Please contact sales representative for details"
                            )}
                        </div>
                    </div>
                    {/* Second Column */}
                    <div className="p-0 flex-col justify-start items-start gap-2">
                        <div className="self-stretch text-zinc-700 text-base font-medium leading-normal">
                            Assignment Fee
                        </div>
                        <div className="self-stretch text-zinc-500 text-base font-normal leading-normal">
                            {isLoading ? (
                            <CardSkeletonSingle />
                            ) : (
                                dataFromServer?.assignmentFee ? formatToUSD(dataFromServer?.assignmentFee || 0) : "Please contact sales representative for details"
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    </>
}

export default PricingAndFeesComponent;