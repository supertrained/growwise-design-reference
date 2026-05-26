
import { Button } from "@/components/ui/button";
import { Sprout, Plus } from "lucide-react";

const PlantsEmptyState = () => {
  return (
    <div className="flex flex-col items-center justify-center h-64 space-y-6">
      <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center">
        <Sprout className="h-8 w-8 text-emerald-600" />
      </div>
      
      <div className="text-center space-y-2">
        <h3 className="text-lg font-semibold text-gray-900">No plants yet</h3>
        <p className="text-gray-600 max-w-sm">
          Start your garden journey by adding your first plant. Track growth, care schedules, and more.
        </p>
      </div>
      
      <Button className="flex items-center gap-2">
        <Plus className="h-4 w-4" />
        Add Your First Plant
      </Button>
    </div>
  );
};

export default PlantsEmptyState;
