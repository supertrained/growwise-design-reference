
import { Droplet } from "lucide-react";
import { PlantingSpace } from "@/types";
import { formatSliderValue } from "../utils/spaceFormatters";

interface WaterManagementSectionProps {
  space: PlantingSpace;
}

const WaterManagementSection = ({ space }: WaterManagementSectionProps) => {
  const items = [];

  // Drainage
  if (space.has_drainage !== undefined) {
    items.push(
      <div key="drainage" className="flex items-center justify-between py-2">
        <div className="flex items-center space-x-2">
          <Droplet className={`h-4 w-4 ${space.has_drainage ? 'text-green-500' : 'text-red-500'}`} />
          <span className="text-sm font-medium">Drainage</span>
        </div>
        <span className="text-sm text-gray-600">{space.has_drainage ? 'Has drainage' : 'No drainage'}</span>
      </div>
    );
  }

  // Container drainage (outdoor only)
  if (!space.is_indoor && space.container_has_drainage !== undefined) {
    items.push(
      <div key="container-drainage" className="flex items-center justify-between py-2">
        <div className="flex items-center space-x-2">
          <Droplet className={`h-4 w-4 ${space.container_has_drainage ? 'text-green-500' : 'text-red-500'}`} />
          <span className="text-sm font-medium">Container Drainage</span>
        </div>
        <span className="text-sm text-gray-600">{space.container_has_drainage ? 'Has drainage' : 'No drainage'}</span>
      </div>
    );
  }

  // Water retention (outdoor only)
  if (!space.is_indoor && space.water_retention !== undefined) {
    items.push(
      <div key="water-retention" className="flex items-center justify-between py-2">
        <div className="flex items-center space-x-2">
          <Droplet className="h-4 w-4 text-blue-500" />
          <span className="text-sm font-medium">Water Retention</span>
        </div>
        <span className="text-sm text-gray-600">{formatSliderValue('water_retention', space.water_retention)}</span>
      </div>
    );
  }

  // Irrigation (outdoor only)
  if (!space.is_indoor && space.irrigation) {
    items.push(
      <div key="irrigation" className="flex items-center justify-between py-2">
        <div className="flex items-center space-x-2">
          <Droplet className="h-4 w-4 text-blue-500" />
          <span className="text-sm font-medium">Irrigation</span>
        </div>
        <span className="text-sm text-gray-600">{space.irrigation.replace('_', ' ')}</span>
      </div>
    );
  }

  if (items.length === 0) return null;

  return (
    <div className="space-y-1 border-l-2 border-blue-200 pl-3">
      {items}
    </div>
  );
};

export default WaterManagementSection;
