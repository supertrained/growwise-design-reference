
import { CheckCircle, AlertTriangle, XCircle } from "lucide-react";

const CompatibilitySummary = () => {
  return (
    <div className="mt-6 p-4">
      <h4 className="font-medium mb-2">Compatibility Summary</h4>
      <div className="flex items-center space-x-4 text-sm">
        <div className="flex items-center space-x-1">
          <CheckCircle className="h-4 w-4 text-green-500" />
          <span>Great match</span>
        </div>
        <div className="flex items-center space-x-1">
          <AlertTriangle className="h-4 w-4 text-yellow-500" />
          <span>Acceptable</span>
        </div>
        <div className="flex items-center space-x-1">
          <XCircle className="h-4 w-4 text-red-500" />
          <span>Needs attention</span>
        </div>
      </div>
    </div>
  );
};

export default CompatibilitySummary;
