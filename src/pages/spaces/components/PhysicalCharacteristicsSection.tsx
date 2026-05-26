
import { Ruler, Mountain, Container } from "lucide-react";
import { PlantingSpace } from "@/types";
import { formatSliderValue, formatGroundType, formatSize } from "../utils/spaceFormatters";
import { useMeasurements } from "@/hooks/useMeasurements";

interface PhysicalCharacteristicsSectionProps {
  space: PlantingSpace;
}

const PhysicalCharacteristicsSection = ({ space }: PhysicalCharacteristicsSectionProps) => {
  const { formatDistance } = useMeasurements();
  const items = [];

  const formatDimensions = (dimensions: any) => {
    if (!dimensions) return null;
    
    if (space.is_indoor) {
      if (dimensions.width && dimensions.depth) {
        return `${formatDistance(Math.round(dimensions.width))} × ${formatDistance(Math.round(dimensions.depth))}`;
      }
    } else {
      if (dimensions.width && dimensions.depth) {
        return `${formatDistance(Math.round(dimensions.width))} × ${formatDistance(Math.round(dimensions.depth))}`;
      }
    }
    return null;
  };

  // Size
  if (space.size) {
    items.push(
      <div key="size" className="flex items-center justify-between py-2">
        <div className="flex items-center space-x-2">
          <Ruler className="h-4 w-4 text-purple-500" />
          <span className="text-sm font-medium">Size</span>
        </div>
        <span className="text-sm text-gray-600">{formatSize(space.size)}</span>
      </div>
    );
  }

  // Dimensions
  const dimensionText = formatDimensions(space.size_dimensions);
  if (dimensionText) {
    items.push(
      <div key="dimensions" className="flex items-center justify-between py-2">
        <div className="flex items-center space-x-2">
          <Ruler className="h-4 w-4 text-purple-500" />
          <span className="text-sm font-medium">Dimensions</span>
        </div>
        <span className="text-sm text-gray-600">{dimensionText}</span>
      </div>
    );
  }

  // Ground type (outdoor only)
  if (!space.is_indoor && space.ground_type) {
    items.push(
      <div key="ground" className="flex items-center justify-between py-2">
        <div className="flex items-center space-x-2">
          <Mountain className="h-4 w-4 text-green-600" />
          <span className="text-sm font-medium">Ground Type</span>
        </div>
        <span className="text-sm text-gray-600">{formatGroundType(space.ground_type)}</span>
      </div>
    );
  }

  // Slope (outdoor only)
  if (!space.is_indoor && space.slope_grade !== undefined) {
    items.push(
      <div key="slope" className="flex items-center justify-between py-2">
        <div className="flex items-center space-x-2">
          <Mountain className="h-4 w-4 text-green-600" />
          <span className="text-sm font-medium">Slope/Grade</span>
        </div>
        <span className="text-sm text-gray-600">{formatSliderValue('slope_grade', space.slope_grade)}</span>
      </div>
    );
  }

  // Container info for outdoor container spaces
  if (!space.is_indoor && space.ground_type === 'pot_container') {
    if (space.container_material) {
      items.push(
        <div key="container-material" className="flex items-center justify-between py-2">
          <div className="flex items-center space-x-2">
            <Container className="h-4 w-4 text-brown-500" />
            <span className="text-sm font-medium">Container Material</span>
          </div>
          <span className="text-sm text-gray-600">{space.container_material.replace('_', ' ')}</span>
        </div>
      );
    }

    if (space.container_diameter) {
      // Format container dimension with human-readable label or actual measurement
      const formatContainerDimension = (preset: string, customValue?: number, type: 'diameter' | 'depth' = 'diameter') => {
        if (preset === 'custom' && customValue) {
          return formatDistance(customValue);
        }
        const diameterLabels: Record<string, string> = {
          'small': 'Small (15-20 cm)',
          'medium': 'Medium (25-30 cm)',
          'large': 'Large (35-40 cm)',
          'extra_large': 'Extra Large (45+ cm)',
        };
        const depthLabels: Record<string, string> = {
          'shallow': 'Shallow (10-15 cm)',
          'medium': 'Medium (20-25 cm)',
          'deep': 'Deep (30-35 cm)',
          'extra_deep': 'Extra Deep (40+ cm)',
        };
        const labels = type === 'diameter' ? diameterLabels : depthLabels;
        return labels[preset] || preset.replace('_', ' ');
      };

      items.push(
        <div key="container-diameter" className="flex items-center justify-between py-2">
          <div className="flex items-center space-x-2">
            <Container className="h-4 w-4 text-brown-500" />
            <span className="text-sm font-medium">Container Diameter</span>
          </div>
          <span className="text-sm text-gray-600">
            {formatContainerDimension(space.container_diameter, space.size_dimensions?.diameter, 'diameter')}
          </span>
        </div>
      );

      if (space.container_depth) {
        items.push(
          <div key="container-depth" className="flex items-center justify-between py-2">
            <div className="flex items-center space-x-2">
              <Container className="h-4 w-4 text-brown-500" />
              <span className="text-sm font-medium">Container Depth</span>
            </div>
            <span className="text-sm text-gray-600">
              {formatContainerDimension(space.container_depth, space.size_dimensions?.depth, 'depth')}
            </span>
          </div>
        );
      }
    }

    if (space.container_height) {
      items.push(
        <div key="container-height" className="flex items-center justify-between py-2">
          <div className="flex items-center space-x-2">
            <Container className="h-4 w-4 text-brown-500" />
            <span className="text-sm font-medium">Container Height</span>
          </div>
          <span className="text-sm text-gray-600">{formatDistance(Math.round(space.container_height))}</span>
        </div>
      );
    }

    if (space.container_width) {
      items.push(
        <div key="container-width" className="flex items-center justify-between py-2">
          <div className="flex items-center space-x-2">
            <Container className="h-4 w-4 text-brown-500" />
            <span className="text-sm font-medium">Container Width</span>
          </div>
          <span className="text-sm text-gray-600">{formatDistance(Math.round(space.container_width))}</span>
        </div>
      );
    }

    if (space.container_has_drainage !== undefined) {
      items.push(
        <div key="container-drainage" className="flex items-center justify-between py-2">
          <div className="flex items-center space-x-2">
            <Container className="h-4 w-4 text-brown-500" />
            <span className="text-sm font-medium">Has Drainage</span>
          </div>
          <span className="text-sm text-gray-600">{space.container_has_drainage ? 'Yes' : 'No'}</span>
        </div>
      );
    }
  }

  // Container info for indoor spaces
  if (space.is_indoor && space.pot_type) {
    items.push(
      <div key="pot-type" className="flex items-center justify-between py-2">
        <div className="flex items-center space-x-2">
          <Container className="h-4 w-4 text-brown-500" />
          <span className="text-sm font-medium">Container Type</span>
        </div>
        <span className="text-sm text-gray-600">{space.pot_type.replace('_', ' ')}</span>
      </div>
    );
  }

  // Only show drainage for indoor if it was explicitly set (not null)
  if (space.is_indoor && space.has_drainage === true) {
    items.push(
      <div key="drainage" className="flex items-center justify-between py-2">
        <div className="flex items-center space-x-2">
          <Container className="h-4 w-4 text-brown-500" />
          <span className="text-sm font-medium">Has Drainage</span>
        </div>
        <span className="text-sm text-gray-600">Yes</span>
      </div>
    );
  }

  if (items.length === 0) return null;

  return (
    <div className="space-y-1 border-l-2 border-purple-200 pl-3">
      {items}
    </div>
  );
};

export default PhysicalCharacteristicsSection;
