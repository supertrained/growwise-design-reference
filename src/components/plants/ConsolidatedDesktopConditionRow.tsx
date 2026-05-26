
import { LucideIcon } from "lucide-react";
import CompatibilityIcon from "./CompatibilityIcon";
import { CompatibilityResult } from "./utils/compatibilityUtils";

interface ConsolidatedDesktopConditionRowProps {
  icon: LucideIcon;
  iconColor: string;
  label: string;
  idealValue: string;
  actualValue: string;
  compatibility: CompatibilityResult;
}

const ConsolidatedDesktopConditionRow = ({ 
  icon: Icon, 
  iconColor, 
  label, 
  idealValue, 
  actualValue, 
  compatibility 
}: ConsolidatedDesktopConditionRowProps) => {
  return (
    <div className="grid grid-cols-4 gap-4 items-center p-3 border-b border-gray-100 last:border-b-0">
      {/* Variable name with icon */}
      <div className="flex items-center space-x-2">
        <Icon className={`h-4 w-4 ${iconColor}`} />
        <span className="font-medium">{label}</span>
      </div>
      
      {/* What I Need */}
      <div className="text-sm">
        <div className="text-emerald-700 font-medium">{idealValue}</div>
      </div>
      
      {/* Where I Live */}
      <div className="text-sm">
        <div className="text-blue-700 font-medium">{actualValue}</div>
      </div>
      
      {/* Compatibility */}
      <div className="flex justify-center">
        <CompatibilityIcon isGood={compatibility.good} isOk={compatibility.ok} />
      </div>
    </div>
  );
};

export default ConsolidatedDesktopConditionRow;
