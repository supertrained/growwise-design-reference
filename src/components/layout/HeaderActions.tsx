
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Building, Flower2, Sparkles } from "lucide-react";
import GardenCompanionModal from "../GardenCompanionModal";
import FeedbackModal from "../feedback/FeedbackModal";
import { useNavigation } from "@/context/NavigationContext";

const HeaderActions = () => {
  const { clearPreSelectedSpace, clearSourcePage } = useNavigation();

  const handleAddPlantClick = () => {
    // Clear any existing pre-selected space when using header navigation
    clearPreSelectedSpace();
    clearSourcePage();
  };

  return (
    <div className="flex items-center space-x-4">
      {/* Feedback Button */}
      <FeedbackModal />
      
      {/* Desktop Add Buttons - Only show on desktop with larger sizing */}
      <div className="hidden md:flex items-center space-x-3">
        <Link to="/spaces/add">
          <Button
            variant="outline"
            size="default"
            className="border-emerald-500 text-emerald-600 hover:bg-emerald-50 px-4 py-2"
          >
            <Building className="h-5 w-5 mr-2" />
            Add Space
          </Button>
        </Link>
        <Link to="/plants/add" onClick={handleAddPlantClick}>
          <Button
            variant="outline"
            size="default"
            className="border-emerald-500 text-emerald-600 hover:bg-emerald-50 px-4 py-2"
          >
            <Flower2 className="h-5 w-5 mr-2" />
            Add Plant
          </Button>
        </Link>
      </div>
      
      {/* Garden Companion - Hide on mobile, show on desktop with larger sizing */}
      <div className="hidden md:block">
        <GardenCompanionModal 
          trigger={
            <Button
              variant="outline"
              size="default"
              className="bg-gradient-to-br from-violet-500 via-purple-500 to-indigo-600 text-white border-0 hover:from-violet-600 hover:via-purple-600 hover:to-indigo-700 shadow-lg hover:shadow-xl transition-all duration-300 px-4 py-2"
            >
              <Sparkles className="h-5 w-5 mr-2" />
              Garden Companion
            </Button>
          }
        />
      </div>
    </div>
  );
};

export default HeaderActions;
