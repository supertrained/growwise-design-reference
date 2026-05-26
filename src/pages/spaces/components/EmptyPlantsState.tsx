
import { Card } from "@/components/ui/card";
import { Leaf } from "lucide-react";
import { PlantingSpace } from "@/types";

interface EmptyPlantsStateProps {
  space: PlantingSpace;
  onAddPlant: () => void;
}

const EmptyPlantsState = ({ space, onAddPlant }: EmptyPlantsStateProps) => {
  return (
    <div className="w-full max-w-md mx-auto">
        <Card 
          className="group cursor-pointer border-2 border-dashed border-emerald-300 hover:border-emerald-400 bg-gradient-to-br from-emerald-50/30 to-emerald-100/20 hover:from-emerald-50/50 hover:to-emerald-100/40 transition-all duration-300 hover:shadow-lg backdrop-blur-sm"
          onClick={onAddPlant}
        >
          <div className="flex items-center h-32 p-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-200 to-emerald-300 group-hover:from-emerald-300 group-hover:to-emerald-400 flex items-center justify-center mr-6 transition-all duration-300 flex-shrink-0 group-hover:scale-110">
              <Leaf className="w-8 h-8 text-emerald-700 group-hover:text-emerald-800 transition-colors duration-300" />
            </div>
            <div className="flex-1 min-w-0 text-left">
              <h3 className="font-bold text-gray-800 group-hover:text-emerald-800 transition-colors duration-300 text-lg mb-2">
                Add First Plant
              </h3>
              <p className="text-sm text-gray-600 group-hover:text-emerald-700 transition-colors duration-300">
                Start your {space.name} garden
              </p>
            </div>
          </div>
        </Card>
    </div>
  );
};

export default EmptyPlantsState;
