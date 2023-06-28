export const CardSkeleton = () => {
  return (
    <div className="p-4 bg-gray-200 rounded-md animate-pulse">
      <div className="h-6 bg-gray-300 mb-4"></div>
      <div className="h-4 bg-gray-300 mb-4"></div>
      <div className="h-4 bg-gray-300 w-1/3"></div>
    </div>
  );
};

export const CardSkeletonLine = () => {
  return (
    <div className="p-4 w-full bg-gray-200 rounded-md animate-pulse">
      <div className="h-6 bg-gray-300 mb-4"></div>
      <div className="h-4 bg-gray-300 mb-4"></div>
    </div>
  );
};

export const CardSkeletonCard = () => {
  return (
    <div className="bg-gray-200 p-4 rounded-lg">
      <div className="animate-pulse">
        <div className="bg-gray-300 h-4 w-2/3 mb-2 rounded"></div>
        <div className="bg-gray-300 h-2 w-1/2 rounded"></div>
        <div className="bg-gray-300 h-2 w-3/4 rounded"></div>
      </div>
    </div>
  );
};
