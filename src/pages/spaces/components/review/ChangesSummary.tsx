
import { Edit } from "lucide-react";
import { formatChangeValue } from "./utils/formatters";

interface ChangesSummaryProps {
  changes: any;
  isEditMode: boolean;
}

const ChangesSummary = ({ changes, isEditMode }: ChangesSummaryProps) => {
  const hasChanges = Object.keys(changes).length > 0;

  if (!isEditMode) return null;

  if (!hasChanges) {
    return (
      <div className="space-y-4 py-4 px-4 rounded-lg bg-blue-50 border border-blue-200">
        <div className="text-center">
          <p className="text-blue-700 font-medium">No changes detected</p>
          <p className="text-blue-600 text-sm">All fields match the current space configuration</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 py-4 px-4 rounded-lg bg-amber-50 border border-amber-200">
      <div className="flex items-center gap-2">
        <Edit className="h-5 w-5 text-amber-600" />
        <h3 className="font-semibold text-amber-800">What's changing</h3>
      </div>
      <div className="space-y-3 text-sm">
        {Object.entries(changes).map(([field, change]: [string, any]) => {
          const fieldLabel = field.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
          return (
            <div key={field} className="grid grid-cols-3 gap-2 py-2 border-b border-amber-200 last:border-b-0">
              <span className="font-medium text-amber-700">{fieldLabel}:</span>
              <span className="text-gray-600 line-through">{formatChangeValue(field, change.from)}</span>
              <span className="font-medium text-emerald-700">{formatChangeValue(field, change.to)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ChangesSummary;
