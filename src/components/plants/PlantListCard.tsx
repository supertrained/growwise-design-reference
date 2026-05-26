
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Plant, PlantingSpace } from "@/types";
import { useNavigate } from "react-router-dom";
import { useNavigation } from "@/context/NavigationContext";
import { useNavigationStore } from "@/store/useNavigationStore";
import { Calendar, Droplets } from "lucide-react";
import GardenCompanionModal from "@/components/GardenCompanionModal";
import PlantCardImage from "../spaces/PlantCardImage";
import PlantActionsMenu from "../spaces/PlantActionsMenu";

interface PlantListCardProps {
  plant: Plant;
  availableSpaces: PlantingSpace[];
  allPlants: Plant[];
}

const PlantListCard = ({ plant, availableSpaces, allPlants }: PlantListCardProps) => {
  const navigate = useNavigate();
  const { setSourcePage } = useNavigation();
  const { setPlantNavigationContext } = useNavigationStore();
  const [showAIModal, setShowAIModal] = useState(false);

  const handleLearnMore = () => {
    setShowAIModal(true);
  };

  const handleNavigateToPlant = () => {
    setPlantNavigationContext('plants', allPlants);
    setSourcePage('/plants');
    navigate(`/plants/${plant.id}`);
  };

  const handleEdit = () => {
    setSourcePage('/plants');
    navigate(`/plants/edit/${plant.id}`);
  };

  const currentSpace = availableSpaces.find(space => space.id === plant.space_id);

  const calculatePlantAge = (plantingDate: string) => {
    const planted = new Date(plantingDate);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - planted.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const plantAge = calculatePlantAge(plant.planting_date);

  return (
    <>
      <Card className="group relative border border-emerald-200 hover:shadow-xl active:scale-[0.98] active:shadow-md transition-all duration-200 overflow-hidden w-full shadow-md">
        <div className="flex h-36">
          {/* Enhanced Image section with proper plant images */}
          <div className="w-36 h-full flex-shrink-0 relative overflow-hidden">
            <PlantCardImage plant={plant} onClick={handleNavigateToPlant}>
              {/* Days since planted badge */}
              <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-sm text-white text-sm px-2 py-1 rounded-full font-medium">
                {plantAge}d
              </div>
              <PlantActionsMenu
                plant={plant}
                availableSpaces={availableSpaces}
                currentSpaceId={plant.space_id}
                onLearnMore={handleLearnMore}
                onEdit={handleEdit}
              />
            </PlantCardImage>
          </div>
          
          {/* Enhanced Content section */}
          <div className="flex-1 min-w-0 p-5 bg-background">
            <div className="h-full flex flex-col justify-between cursor-pointer" onClick={handleNavigateToPlant}>
              <div>
                <h3 className="font-bold text-lg text-gray-900 truncate mb-1">
                  {plant.plant_name}
                </h3>
                <p className="text-sm text-gray-500 italic truncate mb-3">
                  {plant.scientific_name}
                </p>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-emerald-500" />
                    <span className="text-sm text-gray-600 font-medium">
                      {new Date(plant.planting_date).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Droplets className="h-4 w-4 text-blue-500" />
                    <span className="text-sm text-gray-600 font-medium">
                      {plant.maturity_stage || 'Growing'}
                    </span>
                  </div>
                </div>
                
                {currentSpace && (
                  <div className="text-sm text-emerald-600 truncate font-medium">
                    In {currentSpace.name}
                  </div>
                )}
                
                {/* Progress bar for plant maturity */}
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min((plantAge / 90) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <GardenCompanionModal 
        trigger={null}
        open={showAIModal}
        onOpenChange={setShowAIModal}
      />
    </>
  );
};

export default PlantListCard;
