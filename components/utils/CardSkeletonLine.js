const CardSkeletonLine = () => {
  return (
    <div className="p-4 w-full bg-gray-200 rounded-md animate-pulse">
      <div className="h-6 bg-gray-300 mb-4"></div>
      <div className="h-4 bg-gray-300 mb-4"></div>
    </div>
  );
};

export default CardSkeletonLine;