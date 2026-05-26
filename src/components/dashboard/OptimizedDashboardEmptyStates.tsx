
import React, { memo } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Leaf, Pin, Sparkles, Plus, Flower2, Building } from "lucide-react";

interface OptimizedDashboardEmptyStatesProps {
  spaces: any[];
  plants: any[];
  pinnedSpaces: any[];
  pinnedPlants: any[];
  isLoading: boolean;
}

const OptimizedDashboardEmptyStates = memo(({ 
  spaces, 
  plants, 
  pinnedSpaces, 
  pinnedPlants, 
  isLoading 
}: OptimizedDashboardEmptyStatesProps) => {
  const navigate = useNavigate();

  const handleNavigateToSpaces = React.useCallback(() => {
    navigate('/spaces');
  }, [navigate]);

  const handleNavigateToPlants = React.useCallback(() => {
    navigate('/plants');
  }, [navigate]);

  // Empty State - No spaces or plants at all
  if (spaces.length === 0 && plants.length === 0 && !isLoading) {
    return (
      <Card className="p-8 text-center bg-gradient-to-br from-white to-gray-50/50 shadow-lg hover:shadow-xl transition-all duration-300">
          <div className="mb-6">
            <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center mb-4">
              <Leaf className="h-8 w-8 text-emerald-600" />
            </div>
          </div>
          <h3 className="font-bold text-xl mb-6 text-gray-900">Start Your Lilly Journey</h3>
          
          <div className="flex gap-4 justify-center">
            <Button 
              onClick={() => navigate('/plants/add')}
              className="flex-1 flex items-center justify-center gap-2 py-4 px-6 text-base font-semibold transition-all duration-300 text-emerald-700 bg-emerald-100 shadow-inner shadow-emerald-200/80 hover:bg-emerald-200"
            >
              <Flower2 className="h-5 w-5 fill-emerald-200/80" />
              Add Plant
            </Button>
            <Button 
              onClick={() => navigate('/spaces/add')}
              className="flex-1 flex items-center justify-center gap-2 py-4 px-6 text-base font-semibold transition-all duration-300 text-sky-700 bg-sky-100 shadow-inner shadow-sky-200/80 hover:bg-sky-200"
            >
              <Building className="h-5 w-5 fill-sky-200/80" />
              Add Space
            </Button>
          </div>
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
            onClick={handleNavigateToSpaces}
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
            onClick={handleNavigateToPlants}
            className="text-emerald-600 hover:text-emerald-700 font-bold px-6 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 transition-all duration-200 hover:scale-105"
          >
            Browse your plants →
          </button>
        </Card>
      )}
    </>
  );
});

OptimizedDashboardEmptyStates.displayName = 'OptimizedDashboardEmptyStates';

export default OptimizedDashboardEmptyStates;
