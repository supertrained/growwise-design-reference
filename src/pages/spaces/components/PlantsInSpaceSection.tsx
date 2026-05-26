
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plant, PlantingSpace } from "@/types";
import { useNavigationStore } from "@/store/useNavigationStore";
import { useNavigation } from "@/context/NavigationContext";
import PlantsSectionHeader from "./PlantsSectionHeader";
import GroupedPlantsGrid from "./GroupedPlantsGrid";
import EmptyPlantsState from "./EmptyPlantsState";
import { groupPlantsByType } from "@/types/plantGrouping";

interface PlantsInSpaceSectionProps {
  spacePlants: Plant[];
  space: PlantingSpace;
  spaces: PlantingSpace[];
}

const PlantsInSpaceSection = ({ spacePlants, space, spaces }: PlantsInSpaceSectionProps) => {
  const navigate = useNavigate();
  const { setPlantNavigationContext } = useNavigationStore();
  const { setPreSelectedSpace, setSourcePage } = useNavigation();

  // Set up navigation context for this space when component mounts
  useEffect(() => {
    console.log('PlantsInSpaceSection: Setting up navigation context for space:', space.name, 'with plants:', spacePlants.length);
    if (spacePlants.length > 0) {
      setPlantNavigationContext('space', spacePlants, space.id, space.name);
    }
  }, [spacePlants, space.id, space.name, setPlantNavigationContext]);

  const handleAddPlant = () => {
    setPreSelectedSpace(space.id, space.name);
    setSourcePage(`/spaces/${space.id}`);
    navigate('/plants/add');
  };

  // Group plants by type
  const plantGroups = groupPlantsByType(spacePlants);

  return (
    <div className="relative min-h-full">
      {/* Main content without competing fade effects */}
      <div className="bg-gradient-to-b from-sky-50/90 via-sky-50/95 to-sky-50 backdrop-blur-sm border-0 shadow-none rounded-none min-h-full">
        <PlantsSectionHeader space={space} spacePlants={spacePlants} />
        
        {/* Content area with guaranteed minimum height and generous bottom padding */}
        <div className="px-4 md:px-6 pb-40 md:pb-32 min-h-[80vh]">
          {spacePlants.length > 0 ? (
            <GroupedPlantsGrid 
              plantGroups={plantGroups} 
              space={space} 
              onAddPlant={handleAddPlant} 
              availableSpaces={spaces}
            />
          ) : (
            <EmptyPlantsState 
              space={space} 
              onAddPlant={handleAddPlant} 
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default PlantsInSpaceSection;
