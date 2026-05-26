
import { Skeleton } from "@/components/ui/skeleton";

const PlantsLoadingSkeleton = () => {
  return (
    <div className="space-y-4">
      {/* Header skeleton */}
      <div className="flex items-center justify-between">
        <div className="h-8 w-48 bg-emerald-100 rounded animate-pulse" />
        <div className="h-8 w-24 bg-emerald-50 rounded animate-pulse" />
      </div>
      
      {/* Grid of plant card skeletons */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="bg-white rounded-lg border border-emerald-100 p-6 space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-xl bg-emerald-100 animate-pulse" />
              <div className="flex-1 space-y-2">
                <div className="h-6 w-32 bg-emerald-100 rounded animate-pulse" />
                <div className="h-4 w-24 bg-emerald-50 rounded animate-pulse" />
                <div className="h-4 w-20 bg-emerald-50 rounded animate-pulse" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlantsLoadingSkeleton;
