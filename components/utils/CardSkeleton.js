export const CardSkeleton = () => {
  return (
    <div className="p-4 bg-gray-200 rounded-md animate-pulse">
      <div className="h-6 bg-gray-300 mb-4"></div>
      <div className="h-4 bg-gray-300 mb-4"></div>
      <div className="h-4 bg-gray-300 w-1/3"></div>
    </div>
  );
};

export const CardSkeletonSingle = () => {
  return (
    <div className="p-1 bg-gray-200 rounded-md animate-pulse">
      
    </div>
  );
};