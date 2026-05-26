
import { Badge } from "@/components/ui/badge";

const WateringTolerance = () => {
  return (
    <div className="space-y-2">
      <div className="text-sm font-medium">Watering Tolerance</div>
      <div className="space-y-3 sm:grid sm:grid-cols-2 sm:gap-4 sm:space-y-0">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Under-watering</span>
          <Badge variant="outline" className="text-xs ml-2">
            Medium tolerance
          </Badge>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Over-watering</span>
          <Badge variant="outline" className="text-xs ml-2">
            Low tolerance
          </Badge>
        </div>
      </div>
    </div>
  );
};

export default WateringTolerance;
