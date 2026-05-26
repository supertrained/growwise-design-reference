
import { Plant, PlantingSpace } from "@/types";
import { groupPlantsByType } from "@/types/plantGrouping";
import GroupedPlantListCard from "./GroupedPlantListCard";
import AddPlantCard from "./AddPlantCard";

interface PlantListViewProps {
  plants: Plant[];
  spaces: PlantingSpace[];
  showAddCard?: boolean;
  sortConfig?: { key: string; direction: 'asc' | 'desc' } | null;
}

const PlantListView = ({ plants, spaces, showAddCard = false, sortConfig }: PlantListViewProps) => {
  const plantGroups = groupPlantsByType(plants, !!sortConfig);

  
  return (
    <div className="space-y-4">
      {plantGroups.map((group, index) => (
        <GroupedPlantListCard 
          key={`${group.plantName}-${group.scientificName}-${index}`}
          plantGroup={group}
          availableSpaces={spaces}
          allPlants={plants}
        />
      ))}
      
      {/* Only show add card when explicitly requested */}
      {showAddCard && <AddPlantCard />}
    </div>
  );
};

export default PlantListView;
