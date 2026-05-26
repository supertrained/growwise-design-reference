
import { 
  getGroundTypeLabel, 
  getContainerDimensionLabel, 
  getSizeLabel, 
  formatDimensions, 
  getSliderLabel,
  getSoilTypeLabel,
  getIrrigationLabel,
  getLightDistributionSummary,
  getSoilDepthLabel
} from "./utils/formatters";
import { useMeasurements } from "@/hooks/useMeasurements";

interface OutdoorEnvironmentSectionProps {
  formData: any;
  changes: any;
}

const OutdoorEnvironmentSection = ({ formData, changes }: OutdoorEnvironmentSectionProps) => {
  const { preferences } = useMeasurements();
  const isMetric = preferences.distance === 'metric';
  
  if (formData.is_indoor) return null;

  const isContainer = formData.ground_type === 'pot_container';

  return (
    <>
      {/* Physical Space - Stone/Gray theme */}
      <div className="space-y-4 py-4 px-4 rounded-lg bg-stone-50">
        <h3 className="font-semibold text-stone-700 border-b border-stone-200 pb-2">Physical Space</h3>
        <div className="grid grid-cols-1 gap-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Ground type:</span>
            <span className={`font-medium ${changes.ground_type ? 'text-emerald-700' : ''}`}>{getGroundTypeLabel(formData.ground_type)}</span>
          </div>
          
          {isContainer ? (
            <>
              <div className="flex justify-between">
                <span className="text-gray-500">Pot diameter:</span>
                <span className={`font-medium ${changes.container_diameter ? 'text-emerald-700' : ''}`}>
                  {formData.container_diameter === 'custom' && formData.size_dimensions?.diameter 
                    ? `${formData.size_dimensions.diameter} ${formData.size_dimensions?.units || 'cm'}`
                    : getContainerDimensionLabel(formData.container_diameter)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Pot depth:</span>
                <span className={`font-medium ${changes.container_depth ? 'text-emerald-700' : ''}`}>
                  {formData.container_depth === 'custom' && formData.size_dimensions?.depth 
                    ? `${formData.size_dimensions.depth} ${formData.size_dimensions?.units || 'cm'}`
                    : getContainerDimensionLabel(formData.container_depth)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Has drainage holes:</span>
                <span className={`font-medium ${changes.container_has_drainage ? 'text-emerald-700' : ''}`}>{formData.container_has_drainage ? "Yes" : "No"}</span>
              </div>
              {formData.container_material && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Container material:</span>
                  <span className={`font-medium ${changes.container_material ? 'text-emerald-700' : ''}`}>{formData.container_material}</span>
                </div>
              )}
            </>
          ) : (
            <>
              <div className="flex justify-between">
                <span className="text-gray-500">Size:</span>
                <span className={`font-medium ${changes.size ? 'text-emerald-700' : ''}`}>{getSizeLabel(formData.size)}</span>
              </div>
              {formData.size_dimensions && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Dimensions:</span>
                  <span className={`font-medium ${changes.size_dimensions ? 'text-emerald-700' : ''}`}>{formatDimensions(formData.size_dimensions)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-gray-500">Slope/Grade:</span>
                <span className={`font-medium ${changes.slope_grade ? 'text-emerald-700' : ''}`}>{getSliderLabel('slope_grade', formData.slope_grade)}</span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Soil & Growing Medium - Green theme */}
      <div className="space-y-4 py-4 px-4 rounded-lg bg-green-50">
        <h3 className="font-semibold text-green-700 border-b border-green-200 pb-2">Soil & Growing Medium</h3>
        <div className="grid grid-cols-1 gap-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Soil type:</span>
            <span className={`font-medium ${changes.soil_type ? 'text-emerald-700' : ''}`}>{getSoilTypeLabel(formData.soil_type)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Soil pH:</span>
            <span className={`font-medium ${changes.soil_ph ? 'text-emerald-700' : ''}`}>{formData.soil_ph}</span>
          </div>
          {!isContainer && (
            <div className="flex justify-between">
              <span className="text-gray-500">Soil depth:</span>
              <span className={`font-medium ${changes.soil_depth ? 'text-emerald-700' : ''}`}>{getSoilDepthLabel(formData.soil_depth, isMetric)}</span>
            </div>
          )}
        </div>
      </div>

      {/* Water Management - Blue theme */}
      <div className="space-y-4 py-4 px-4 rounded-lg bg-blue-50">
        <h3 className="font-semibold text-blue-700 border-b border-blue-200 pb-2">Water Management</h3>
        <div className="grid grid-cols-1 gap-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Rain exposure:</span>
            <span className={`font-medium ${changes.rain_exposure ? 'text-emerald-700' : ''}`}>{getSliderLabel('rain_exposure', formData.rain_exposure)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Irrigation system:</span>
            <span className={`font-medium ${changes.irrigation ? 'text-emerald-700' : ''}`}>{getIrrigationLabel(formData.irrigation)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Water retention:</span>
            <span className={`font-medium ${changes.water_retention ? 'text-emerald-700' : ''}`}>{getSliderLabel('water_retention', formData.water_retention)}</span>
          </div>
        </div>
      </div>

      {/* Environmental Conditions - Orange theme */}
      <div className="space-y-4 py-4 px-4 rounded-lg bg-orange-50">
        <h3 className="font-semibold text-orange-700 border-b border-orange-200 pb-2">Environmental Conditions</h3>
        <div className="grid grid-cols-1 gap-3 text-sm">
          {formData.light_distribution && (
            <>
              <div className="flex justify-between">
                <span className="text-gray-500">Summer light:</span>
                <span className={`font-medium text-xs ${changes.light_distribution ? 'text-emerald-700' : ''}`}>
                  {getLightDistributionSummary(formData.light_distribution.summer)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Winter light:</span>
                <span className={`font-medium text-xs ${changes.light_distribution ? 'text-emerald-700' : ''}`}>
                  {getLightDistributionSummary(formData.light_distribution.winter)}
                </span>
              </div>
            </>
          )}
          <div className="flex justify-between">
            <span className="text-gray-500">Wind level:</span>
            <span className={`font-medium ${changes.wind_level ? 'text-emerald-700' : ''}`}>{getSliderLabel('wind_level', formData.wind_level)}</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default OutdoorEnvironmentSection;
