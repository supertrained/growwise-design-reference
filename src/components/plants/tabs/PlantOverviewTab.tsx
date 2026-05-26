
import { Plant } from "@/types";
import PlantGrowthCard from "../PlantGrowthCard";

import PlantEnvironmentPreferences from "../PlantEnvironmentPreferences";
import PlantNutritionPreferences from "../PlantNutritionPreferences";
import InlineEditField from "../InlineEditField";
import { useOptimizedGardenStore } from "@/store/optimizedGardenStore";
import { FileText, Info, Leaf } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getColoredBadgeProps } from "../utils/tagColors";

interface PlantOverviewTabProps {
  plant: Plant;
  plantDetails: any;
  hasRealData: boolean;
  isLibraryView?: boolean;
}

const PlantOverviewTab = ({ plant, plantDetails, hasRealData, isLibraryView = false }: PlantOverviewTabProps) => {
  const { updatePlant, spaces } = useOptimizedGardenStore();

  console.log("🔍 PlantOverviewTab - Plant:", plant.plant_name, "Spaces available:", spaces.length);

  // Check if this is a user-owned plant (not a library preview)
  const isUserOwnedPlant = () => {
    return Boolean(
      plant.user_id && 
      plant.space_id && 
      plant.planting_date &&
      !plant.id.startsWith('temp-') &&
      !plant.id.startsWith('mock-')
    );
  };

  const handleFieldUpdate = async (field: string, value: string) => {
    try {
      console.log(`🔄 Updating ${field} for plant ${plant.plant_name}:`, value);
      const updatedPlant = { ...plant, [field]: value };
      await updatePlant(updatedPlant);
      console.log(`Plant updated - ${field.charAt(0).toUpperCase() + field.slice(1)} has been updated successfully`);
    } catch (error) {
      console.error('Failed to update plant:', error);
      throw error;
    }
  };

  const maturityOptions = [
    { value: 'seed', label: 'Seed' },
    { value: 'seedling', label: 'Seedling' },
    { value: 'young', label: 'Young Plant' },
    { value: 'mature', label: 'Mature Plant' }
  ];

  const spaceOptions = spaces.map(space => ({
    value: space.id,
    label: `${space.name} (${space.is_indoor ? 'Indoor' : 'Outdoor'})`
  }));

  // Find the current space for the plant
  const currentSpace = spaces.find(space => space.id === plant.space_id);
  console.log("🔍 PlantOverviewTab - Current space found:", currentSpace?.name || "not found");

  // Format dimensions from plant details
  const formatDimensions = () => {
    if (!hasRealData || !plantDetails?.dimensions) return null;
    const { min_value, max_value, unit } = plantDetails.dimensions;
    if (min_value && max_value) {
      return `${min_value} - ${max_value} ${unit}`;
    } else if (min_value) {
      return `${min_value} ${unit}`;
    }
    return null;
  };

  // Format hardiness zones
  const formatHardinessZones = () => {
    if (!plantDetails?.hardiness) return null;
    const { min, max } = plantDetails.hardiness;
    if (min && max && min !== max) {
      return `USDA Zones ${min} - ${max}`;
    } else if (min) {
      return `USDA Zone ${min}`;
    }
    return null;
  };

  // Get lifecycle information
  const getLifecycleInfo = () => {
    const rawData = plantDetails?.raw_data;
    if (!rawData) return null;
    
    const info = [];
    if (rawData.seed_to_germination_weeks) {
      info.push(`Germination: ${rawData.seed_to_germination_weeks} weeks`);
    }
    if (rawData.total_lifecycle_months) {
      info.push(`Total lifecycle: ${rawData.total_lifecycle_months} months`);
    }
    return info.length > 0 ? info : null;
  };

  return (
    <div className="space-y-6">
      {/* Quick Care Guide */}
      <div className="space-y-3">
        <PlantGrowthCard plant={plant} isLibraryView={isLibraryView} />
      </div>

      {/* Plant Information from Real Data */}
      {plantDetails && (
        <div className="space-y-4">
          <h3 className="flex items-center gap-2 text-xl font-semibold">
            <Info className="h-5 w-5 text-blue-600" />
            Plant Information
          </h3>
          
          {/* Description */}
          {plantDetails.description && (
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-gray-700">Description</h4>
              <p className="text-sm text-gray-600">{plantDetails.description}</p>
            </div>
          )}

          {/* Basic Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {plantDetails.type && (
              <div className="flex items-center justify-between py-2">
                <span className="text-sm font-medium text-gray-700">Type:</span>
                <Badge {...getColoredBadgeProps(plantDetails.type, 'type')}>
                  {plantDetails.type}
                </Badge>
              </div>
            )}
            
            {plantDetails.growth_rate && (
              <div className="flex items-center justify-between py-2">
                <span className="text-sm font-medium text-gray-700">Growth Rate:</span>
                <Badge {...getColoredBadgeProps(plantDetails.growth_rate, 'growth_rate')}>
                  {plantDetails.growth_rate}
                </Badge>
              </div>
            )}
            
            {plantDetails.cycle && (
              <div className="flex items-center justify-between py-2">
                <span className="text-sm font-medium text-gray-700">Life Cycle:</span>
                <Badge {...getColoredBadgeProps(plantDetails.cycle, 'life_cycle')}>
                  {plantDetails.cycle}
                </Badge>
              </div>
            )}

            {plantDetails.care_level && (
              <div className="space-y-2 py-2">
                <span className="text-sm font-medium text-gray-700">Care Level:</span>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {plantDetails.care_level}
                </p>
              </div>
            )}

            {plantDetails.family && (
              <div className="flex items-center justify-between py-2">
                <span className="text-sm font-medium text-gray-700">Family:</span>
                <Badge {...getColoredBadgeProps(plantDetails.family, 'generic', 0)}>
                  {plantDetails.family}
                </Badge>
              </div>
            )}

            {/* Expected Size */}
            {formatDimensions() && (
              <div className="flex items-center justify-between py-2">
                <span className="text-sm font-medium text-gray-700">Expected Size:</span>
                <span className="text-sm font-semibold text-gray-900">{formatDimensions()}</span>
              </div>
            )}

            {/* Hardiness Zones */}
            {formatHardinessZones() && (
              <div className="flex items-center justify-between py-2">
                <span className="text-sm font-medium text-gray-700">Climate Zones:</span>
                <span className="text-sm font-semibold text-gray-900">{formatHardinessZones()}</span>
              </div>
            )}

            {/* Growth Habit */}
            {plantDetails.raw_data?.growth_habit && (
              <div className="flex items-center justify-between py-2">
                <span className="text-sm font-medium text-gray-700">Growth Habit:</span>
                <Badge {...getColoredBadgeProps(plantDetails.raw_data.growth_habit, 'generic', 1)}>
                  {plantDetails.raw_data.growth_habit}
                </Badge>
              </div>
            )}

            {/* Root Type */}
            {plantDetails.raw_data?.root_type && (
              <div className="flex items-center justify-between py-2">
                <span className="text-sm font-medium text-gray-700">Root Type:</span>
                <Badge {...getColoredBadgeProps(plantDetails.raw_data.root_type, 'generic', 2)}>
                  {plantDetails.raw_data.root_type}
                </Badge>
              </div>
            )}
          </div>

          {/* Origin */}
          {plantDetails.origin && plantDetails.origin.length > 0 && (
            <div className="space-y-3">
              <span className="text-sm font-semibold text-gray-800">Origin:</span>
              <div className="flex flex-wrap gap-2">
                {plantDetails.origin.map((origin, index) => (
                  <Badge key={index} {...getColoredBadgeProps(origin, 'generic', index + 3)} className="text-xs">
                    {origin}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Alternative Names */}
          {plantDetails.other_name && plantDetails.other_name.length > 0 && (
            <div className="space-y-3">
              <span className="text-sm font-semibold text-gray-800">Alternative Names:</span>
              <div className="flex flex-wrap gap-2">
                {plantDetails.other_name.slice(0, 3).map((name, index) => (
                  <Badge key={index} {...getColoredBadgeProps(name, 'generic', index)} className="text-xs">
                    {name}
                  </Badge>
                ))}
                {plantDetails.other_name.length > 3 && (
                  <Badge variant="outline" className="font-medium text-xs">
                    +{plantDetails.other_name.length - 3} more
                  </Badge>
                )}
              </div>
            </div>
          )}

          {/* Lifecycle Information */}
          {getLifecycleInfo() && (
            <div className="space-y-2">
              <span className="text-sm font-medium text-gray-700">Lifecycle Timeline:</span>
              <div className="space-y-1">
                {getLifecycleInfo()?.map((info, index) => (
                  <p key={index} className="text-sm text-gray-600">{info}</p>
                ))}
              </div>
            </div>
          )}

          {/* Container Suitability */}
          {plantDetails.raw_data?.container_suitable && (
            <div className="space-y-2">
              <span className="text-sm font-medium text-gray-700">Container Growing:</span>
              <Badge variant="secondary" className="text-xs">
                {plantDetails.raw_data.container_suitable}
              </Badge>
            </div>
          )}
        </div>
      )}

      {/* Editable Plant Information - Only show for user-owned plants */}
      {isUserOwnedPlant() && (
        <div className="space-y-4">
          <h3 className="flex items-center gap-2 text-xl font-semibold">
            <Leaf className="h-5 w-5 text-green-600" />
            My Plant Settings
          </h3>
          <div className="space-y-4">
            <InlineEditField
              label="Growth Stage"
              value={plant.maturity_stage || 'seed'}
              type="select"
              options={maturityOptions}
              onSave={(value) => handleFieldUpdate('maturity_stage', value)}
            />
            
            <InlineEditField
              label="Planting Location"
              value={plant.space_id}
              type="select"
              options={spaceOptions}
              onSave={(value) => handleFieldUpdate('space_id', value)}
            />
            
            <InlineEditField
              label="Planting Date"
              value={new Date(plant.planting_date)}
              type="date"
              onSave={(value) => handleFieldUpdate('planting_date', value)}
            />
          </div>
        </div>
      )}

      {/* Personal Notes - Only show for user-owned plants */}
      {isUserOwnedPlant() && (
        <div className="space-y-4">
          <h3 className="flex items-center gap-2 text-xl font-semibold">
            <FileText className="h-5 w-5 text-purple-600" />
            Personal Notes
          </h3>
          <InlineEditField
            label="Notes"
            value={plant.notes || ''}
            type="textarea"
            placeholder="Add your personal notes about this plant..."
            onSave={(value) => handleFieldUpdate('notes', value)}
            className="w-full"
          />
        </div>
      )}

      {/* Complete Plant Guide */}
      {hasRealData && plantDetails?.preferences && (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold">Complete Plant Guide</h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <PlantEnvironmentPreferences 
              preferences={plantDetails.preferences}
            />
            <PlantNutritionPreferences 
              preferences={plantDetails.preferences}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default PlantOverviewTab;
