
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Leaf, Pin, Sparkles } from "lucide-react";

interface DashboardEmptyStatesProps {
  spaces: any[];
  plants: any[];
  pinnedSpaces: any[];
  pinnedPlants: any[];
  isLoading: boolean;
}

const DashboardEmptyStates = ({ 
  spaces, 
  plants, 
  pinnedSpaces, 
  pinnedPlants, 
  isLoading 
}: DashboardEmptyStatesProps) => {
  const navigate = useNavigate();

  // Empty State - No spaces or plants at all
  if (spaces.length === 0 && plants.length === 0 && !isLoading) {
    return (
      <Card className="p-8 text-center bg-gradient-to-br from-white to-gray-50/50 shadow-lg hover:shadow-xl transition-all duration-300">
        <div className="mb-6">
          <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center mb-4">
            <Leaf className="h-8 w-8 text-emerald-600" />
          </div>
          <Sparkles className="h-5 w-5 mx-auto text-amber-500" />
        </div>
        <h3 className="font-bold text-xl mb-3 text-gray-900">Start Your Garden Journey</h3>
        <p className="text-gray-500 mb-8 leading-relaxed max-w-md mx-auto">
          Create your first space or add your first plant using the plus button below to begin your garden adventure.
        </p>
      </Card>
    );
  }

  return (
    <>
      {/* No Pinned Spaces State */}
      {pinnedSpaces.length === 0 && spaces.length > 0 && !isLoading && (
        <Card className="p-8 text-center bg-gradient-to-br from-white to-gray-50/50 shadow-lg hover:shadow-xl transition-all duration-300">
          <div className="mb-6">
            <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center mb-4">
              <Pin className="h-8 w-8 text-emerald-600" />
            </div>
            <Sparkles className="h-5 w-5 mx-auto text-amber-500" />
          </div>
          <h3 className="font-bold text-xl mb-3 text-gray-900">No Pinned Spaces</h3>
          <p className="text-gray-500 mb-8 leading-relaxed max-w-md mx-auto">
            Pin your favorite spaces to see them here. Visit your spaces page and use the settings menu on any space card to pin it to your dashboard.
          </p>
          <button 
            onClick={() => navigate('/spaces')}
            className="text-emerald-600 hover:text-emerald-700 font-bold px-6 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 transition-all duration-200 hover:scale-105"
          >
            Browse your spaces →
          </button>
        </Card>
      )}

      {/* No Pinned Plants State */}
      {pinnedPlants.length === 0 && plants.length > 0 && !isLoading && (
        <Card className="p-8 text-center bg-gradient-to-br from-white to-gray-50/50 shadow-lg hover:shadow-xl transition-all duration-300">
          <div className="mb-6">
            <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center mb-4">
              <Pin className="h-8 w-8 text-emerald-600" />
            </div>
            <Sparkles className="h-5 w-5 mx-auto text-amber-500" />
          </div>
          <h3 className="font-bold text-xl mb-3 text-gray-900">No Pinned Plants</h3>
          <p className="text-gray-500 mb-8 leading-relaxed max-w-md mx-auto">
            Pin your favorite plants to see them here. Visit your spaces and use the settings menu on any plant card to pin it to your dashboard.
          </p>
          <button 
            onClick={() => navigate('/plants')}
            className="text-emerald-600 hover:text-emerald-700 font-bold px-6 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 transition-all duration-200 hover:scale-105"
          >
            Browse your plants →
          </button>
        </Card>
      )}
    </>
  );
};

export default DashboardEmptyStates;
