
import { Sun, Home, Wind, Droplet, Cloud } from "lucide-react";
import { PlantingSpace } from "@/types";
import { formatSliderValue, formatLightType } from "../utils/spaceFormatters";

interface LightEnvironmentSectionProps {
  space: PlantingSpace;
}

const LightEnvironmentSection = ({ space }: LightEnvironmentSectionProps) => {
  const items = [];

  // Light conditions
  if (space.light_type) {
    items.push(
      <div key="light" className="flex items-center justify-between py-2">
        <div className="flex items-center space-x-2">
          <Sun className="h-4 w-4 text-amber-500" />
          <span className="text-sm font-medium">Light Type</span>
        </div>
        <span className="text-sm text-gray-600">{formatLightType(space.light_type)}</span>
      </div>
    );
  }

  // Indoor specific
  if (space.is_indoor) {
    if (space.overall_light_level !== undefined) {
      items.push(
        <div key="light-level" className="flex items-center justify-between py-2">
          <div className="flex items-center space-x-2">
            <Sun className="h-4 w-4 text-amber-500" />
            <span className="text-sm font-medium">Light Level</span>
          </div>
          <span className="text-sm text-gray-600">{formatSliderValue('overall_light_level', space.overall_light_level)}</span>
        </div>
      );
    }

    if (space.window_directions && space.window_directions.length > 0) {
      items.push(
        <div key="windows" className="flex items-center justify-between py-2">
          <div className="flex items-center space-x-2">
            <Home className="h-4 w-4 text-blue-500" />
            <span className="text-sm font-medium">Window Directions</span>
          </div>
          <span className="text-sm text-gray-600">{space.window_directions.join(', ')}</span>
        </div>
      );
    }

    // Only show draft level if explicitly set to something other than 'none'
    if (space.draft_level && space.draft_level !== 'none') {
      items.push(
        <div key="draft" className="flex items-center justify-between py-2">
          <div className="flex items-center space-x-2">
            <Wind className="h-4 w-4 text-sky-500" />
            <span className="text-sm font-medium">Draft Level</span>
          </div>
          <span className="text-sm text-gray-600">{space.draft_level.charAt(0).toUpperCase() + space.draft_level.slice(1)}</span>
        </div>
      );
    }

    if (space.is_humid_room !== undefined) {
      items.push(
        <div key="humidity" className="flex items-center justify-between py-2">
          <div className="flex items-center space-x-2">
            <Droplet className="h-4 w-4 text-blue-500" />
            <span className="text-sm font-medium">Humid Room</span>
          </div>
          <span className="text-sm text-gray-600">{space.is_humid_room ? 'Yes' : 'No'}</span>
        </div>
      );
    }

    if (space.room_type) {
      items.push(
        <div key="room-type" className="flex items-center justify-between py-2">
          <div className="flex items-center space-x-2">
            <Home className="h-4 w-4 text-blue-500" />
            <span className="text-sm font-medium">Room Type</span>
          </div>
          <span className="text-sm text-gray-600">{space.room_type.replace('_', ' ')}</span>
        </div>
      );
    }
  } else {
    // Outdoor specific
    if (space.wind_level !== undefined) {
      const windValue = typeof space.wind_level === 'string' ? 
        ['low', 'medium', 'high'].indexOf(space.wind_level) : space.wind_level;
      items.push(
        <div key="wind" className="flex items-center justify-between py-2">
          <div className="flex items-center space-x-2">
            <Wind className="h-4 w-4 text-sky-500" />
            <span className="text-sm font-medium">Wind Level</span>
          </div>
          <span className="text-sm text-gray-600">{formatSliderValue('wind_level', windValue)}</span>
        </div>
      );
    }

    if (space.rain_exposure !== undefined) {
      const rainValue = typeof space.rain_exposure === 'string' ? 
        (space.rain_exposure === 'protected' ? 0 : space.rain_exposure === 'exposed' ? 2 : 1) : 
        space.rain_exposure;
      items.push(
        <div key="rain" className="flex items-center justify-between py-2">
          <div className="flex items-center space-x-2">
            <Cloud className="h-4 w-4 text-sky-500" />
            <span className="text-sm font-medium">Rain Exposure</span>
          </div>
          <span className="text-sm text-gray-600">{formatSliderValue('rain_exposure', rainValue)}</span>
        </div>
      );
    }

    // Light distribution from the new light_distribution field
    if (space.light_distribution) {
      const summer = space.light_distribution.summer;
      const winter = space.light_distribution.winter;

      if (summer && (summer.full_sun_hours > 0 || summer.filtered_light_hours > 0)) {
        const summerText = [];
        if (summer.full_sun_hours > 0) {
          summerText.push(`${summer.full_sun_hours} hrs Full Sun`);
        }
        if (summer.filtered_light_hours > 0) {
          summerText.push(`${summer.filtered_light_hours} hrs Filtered`);
        }

        items.push(
          <div key="sun-summer" className="flex items-center justify-between py-2">
            <div className="flex items-center space-x-2">
              <Sun className="h-4 w-4 text-amber-500" />
              <span className="text-sm font-medium">Summer Light</span>
            </div>
            <span className="text-sm text-gray-600">{summerText.join(', ')}</span>
          </div>
        );
      }

      if (winter && (winter.full_sun_hours > 0 || winter.filtered_light_hours > 0)) {
        const winterText = [];
        if (winter.full_sun_hours > 0) {
          winterText.push(`${winter.full_sun_hours} hrs Full Sun`);
        }
        if (winter.filtered_light_hours > 0) {
          winterText.push(`${winter.filtered_light_hours} hrs Filtered`);
        }

        items.push(
          <div key="sun-winter" className="flex items-center justify-between py-2">
            <div className="flex items-center space-x-2">
              <Sun className="h-4 w-4 text-orange-400" />
              <span className="text-sm font-medium">Winter Light</span>
            </div>
            <span className="text-sm text-gray-600">{winterText.join(', ')}</span>
          </div>
        );
      }
    }
  }

  if (items.length === 0) return null;

  return (
    <div className="space-y-1 border-l-2 border-emerald-200 pl-3">
      {items}
    </div>
  );
};

export default LightEnvironmentSection;
