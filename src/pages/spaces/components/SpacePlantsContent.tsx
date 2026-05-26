import { Plant, PlantingSpace } from "@/types";
import PlantListView from "@/components/plants/PlantListView";
import AddPlantCard from "@/components/plants/AddPlantCard";

interface SortConfig {
  key: string;
  direction: 'asc' | 'desc';
}

interface SpacePlantsContentProps {
  spacePlantsView: 'card' | 'table';
  spacePlants: Plant[];
  spaces: PlantingSpace[];
  visibleColumns: string[];
  sortConfig: SortConfig | null;
  onSort: (key: string) => void;
  space?: PlantingSpace;
}

const SpacePlantsContent = ({
  spacePlants,
  spaces,
  space
}: SpacePlantsContentProps) => {
  // Always render card view (plants are already sorted in parent component)
  return (
    <div className="space-y-4">
      <PlantListView
        plants={spacePlants}
        spaces={spaces}
        showAddCard={false}
      />
      
      {/* Add Plant Card at the bottom of the list */}
      {space && (
        <AddPlantCard 
          spaceId={space.id}
          spaceName={space.name}
          sourcePage={`/spaces/${space.id}`}
        />
      )}
    </div>
  );
};

export default SpacePlantsContent;