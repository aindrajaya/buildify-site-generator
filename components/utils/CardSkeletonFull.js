const CardSkeletonFull = () => {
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

export default CardSkeletonFull;