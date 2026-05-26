
import { getLightLevelLabel, getWindowDirectionsLabel, getDraftLevelLabel } from "./utils/formatters";

interface IndoorEnvironmentSectionProps {
  formData: any;
  changes: any;
}

const IndoorEnvironmentSection = ({ formData, changes }: IndoorEnvironmentSectionProps) => {
  if (!formData.is_indoor) return null;

  return (
    <div className="space-y-4 py-4 px-4 rounded-lg bg-blue-50">
      <h3 className="font-semibold text-blue-700 border-b border-blue-200 pb-2">Indoor Environment</h3>
      <div className="grid grid-cols-1 gap-3 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-500">Humid room:</span>
          <span className={`font-medium ${changes.is_humid_room ? 'text-emerald-700' : ''}`}>{formData.is_humid_room ? "Yes" : "No"}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Window directions:</span>
          <span className={`font-medium ${changes.window_directions ? 'text-emerald-700' : ''}`}>{getWindowDirectionsLabel(formData.window_directions)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Overall light level:</span>
          <span className={`font-medium ${changes.overall_light_level ? 'text-emerald-700' : ''}`}>{getLightLevelLabel(formData.overall_light_level)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Draft/Airflow level:</span>
          <span className={`font-medium ${changes.draft_level ? 'text-emerald-700' : ''}`}>{getDraftLevelLabel(formData.draft_level)}</span>
        </div>
      </div>
    </div>
  );
};

export default IndoorEnvironmentSection;
