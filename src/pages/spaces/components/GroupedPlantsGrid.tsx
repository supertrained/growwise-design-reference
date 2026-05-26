
import { Card } from "@/components/ui/card";
import { Leaf } from "lucide-react";
import { PlantGroup } from "@/types/plantGrouping";
import { PlantingSpace } from "@/types";
import GroupedPlantCard from "./GroupedPlantCard";
import AddPlantCard from "@/components/plants/AddPlantCard";

interface GroupedPlantsGridProps {
  plantGroups: PlantGroup[];
  space: PlantingSpace;
  onAddPlant: () => void;
  availableSpaces?: PlantingSpace[];
}

const GroupedPlantsGrid = ({ plantGroups, space, onAddPlant, availableSpaces = [] }: GroupedPlantsGridProps) => {
  return (
    <div className="space-y-4 w-full">
      {plantGroups.map((plantGroup, index) => (
        <GroupedPlantCard
          key={`${plantGroup.plantName}-${plantGroup.scientificName}-${index}`}
          plantGroup={plantGroup}
          space={space}
          onAddPlant={onAddPlant}
          availableSpaces={availableSpaces}
        />
      ))}
      
      <div className="w-full mt-6">
        <AddPlantCard 
          spaceId={space.id}
          spaceName={space.name}
          sourcePage={`/spaces/${space.id}`}
        />
      </div>
    </div>
  );
};

export default GroupedPlantsGrid;
