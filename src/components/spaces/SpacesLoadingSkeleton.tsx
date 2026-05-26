
const SpacesLoadingSkeleton = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: 3 }, (_, index) => (
        <div key={index} className="bg-white rounded-lg border border-sky-100 p-6 space-y-4">
          <div className="h-6 w-3/4 bg-sky-100 rounded animate-pulse" />
          <div className="h-4 w-full bg-sky-50 rounded animate-pulse" />
          <div className="h-4 w-1/2 bg-sky-50 rounded animate-pulse" />
          <div className="flex gap-2">
            <div className="h-6 w-16 bg-sky-100 rounded-full animate-pulse" />
            <div className="h-6 w-20 bg-sky-100 rounded-full animate-pulse" />
          </div>
          <div className="h-8 w-full bg-sky-100 rounded animate-pulse" />
        </div>
      ))}
    </div>
  );
};

export default SpacesLoadingSkeleton;
