
import { Plant, PlantingSpace } from "@/types";
import { groupPlantsByType, PlantGroup } from "@/types/plantGrouping";
import GroupedPlantCard from "./GroupedPlantCard";
import AddPlantCard from "./AddPlantCard";

interface GroupedPlantListViewProps {
  plants: Plant[];
  spaces: PlantingSpace[];
  showAddCard?: boolean;
}

const GroupedPlantListView = ({ plants, spaces, showAddCard = false }: GroupedPlantListViewProps) => {
  const plantGroups = groupPlantsByType(plants);

  if (plantGroups.length === 0 && !showAddCard) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-muted-foreground">No plants to display</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {plantGroups.map((group, index) => (
        <GroupedPlantCard 
          key={`${group.plantName}-${group.scientificName}-${index}`}
          plantGroup={group}
          availableSpaces={spaces}
          allPlants={plants}
        />
      ))}
      {showAddCard && (
        <AddPlantCard />
      )}
    </div>
  );
};

export default GroupedPlantListView;
