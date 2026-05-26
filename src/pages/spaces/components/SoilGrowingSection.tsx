
import { Sprout, Beaker } from "lucide-react";
import { PlantingSpace } from "@/types";
import { formatSliderValue, formatSoilType } from "../utils/spaceFormatters";

interface SoilGrowingSectionProps {
  space: PlantingSpace;
}

const SoilGrowingSection = ({ space }: SoilGrowingSectionProps) => {
  const items = [];

  // Soil type (outdoor only)
  if (!space.is_indoor && space.soil_type) {
    items.push(
      <div key="soil-type" className="flex items-center justify-between py-2">
        <div className="flex items-center space-x-2">
          <Sprout className="h-4 w-4 text-brown-500" />
          <span className="text-sm font-medium">Soil Type</span>
        </div>
        <span className="text-sm text-gray-600">{formatSoilType(space.soil_type)}</span>
      </div>
    );
  }

  // Soil pH (outdoor only)
  if (!space.is_indoor && space.soil_ph) {
    items.push(
      <div key="soil-ph" className="flex items-center justify-between py-2">
        <div className="flex items-center space-x-2">
          <Beaker className="h-4 w-4 text-blue-500" />
          <span className="text-sm font-medium">Soil pH</span>
        </div>
        <span className="text-sm text-gray-600">{space.soil_ph}</span>
      </div>
    );
  }

  // Soil depth (outdoor only)
  if (!space.is_indoor && space.soil_depth !== undefined) {
    items.push(
      <div key="soil-depth" className="flex items-center justify-between py-2">
        <div className="flex items-center space-x-2">
          <Sprout className="h-4 w-4 text-brown-500" />
          <span className="text-sm font-medium">Soil Depth</span>
        </div>
        <span className="text-sm text-gray-600">{formatSliderValue('soil_depth', space.soil_depth)}</span>
      </div>
    );
  }

  if (items.length === 0) return null;

  return (
    <div className="space-y-1 border-l-2 border-brown-200 pl-3">
      {items}
    </div>
  );
};

export default SoilGrowingSection;
