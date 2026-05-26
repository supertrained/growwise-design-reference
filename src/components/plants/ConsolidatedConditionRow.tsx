
import { LucideIcon } from "lucide-react";
import CompatibilityIcon from "./CompatibilityIcon";
import { CompatibilityResult } from "./utils/compatibilityUtils";

interface ConsolidatedConditionRowProps {
  icon: LucideIcon;
  iconColor: string;
  label: string;
  idealValue: string;
  actualValue: string;
  compatibility: CompatibilityResult;
}

const ConsolidatedConditionRow = ({ 
  icon: Icon, 
  iconColor, 
  label, 
  idealValue, 
  actualValue, 
  compatibility 
}: ConsolidatedConditionRowProps) => {
  return (
    <div className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg shadow-sm">
      {/* Left side: Icon and label */}
      <div className="flex items-center space-x-3 min-w-0 flex-1">
        <Icon className={`h-5 w-5 ${iconColor} flex-shrink-0`} />
        <div className="min-w-0 flex-1">
          <div className="font-medium text-gray-900 mb-1">{label}</div>
          {/* Ideal vs Actual values with clear visual distinction */}
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full flex-shrink-0"></div>
              <span className="text-sm text-emerald-700 font-medium">Need: {idealValue}</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
              <span className="text-sm text-blue-700">Have: {actualValue}</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Right side: Compatibility icon */}
      <div className="flex-shrink-0 ml-4">
        <CompatibilityIcon isGood={compatibility.good} isOk={compatibility.ok} />
      </div>
    </div>
  );
};

export default ConsolidatedConditionRow;
