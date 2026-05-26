
import { Plant, PlantingSpace } from "@/types";
import PlantListView from "@/components/plants/PlantListView";
import GroupedPlantListView from "@/components/plants/GroupedPlantListView";
import AddPlantCard from "@/components/plants/AddPlantCard";
import PlantsLoadingSkeleton from "./PlantsLoadingSkeleton";
import { usePlantsGrouping, GroupByOption } from "../hooks/usePlantsGrouping";

interface SortConfig {
  key: string;
  direction: 'asc' | 'desc';
}

interface PlantsContentProps {
  showLoadingSkeleton: boolean;
  plantsView: 'card' | 'table';
  filteredPlants: Plant[];
  totalPlants: Plant[];
  spaces: PlantingSpace[];
  visibleColumns: string[];
  sortConfig: SortConfig | null;
  onSort: (key: string) => void;
  isLoading: boolean;
  groupBy: GroupByOption;
}

const PlantsContent = ({
  showLoadingSkeleton,
  filteredPlants,
  spaces,
  sortConfig,
  groupBy
}: PlantsContentProps) => {
  const { groups, isGrouped } = usePlantsGrouping(filteredPlants, spaces, groupBy);

  // Show loading skeleton
  if (showLoadingSkeleton) {
    return <PlantsLoadingSkeleton />;
  }

  // Show custom grouped view for grouping options
  if (isGrouped && groups.length > 0) {
    return (
      <div className="space-y-8">
        {groups.map((group) => (
          <div key={group.key} className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground border-b border-border pb-2">
              {group.label} ({group.plants.length})
            </h3>
            <PlantListView
              plants={group.plants}
              spaces={spaces}
              sortConfig={sortConfig}
              showAddCard={false}
            />
          </div>
        ))}
        {/* Single Add Plant card at the bottom when grouping is active */}
        <div className="pt-4">
          <AddPlantCard />
        </div>
      </div>
    );
  }

  // Default ungrouped view - show add card
  return (
    <PlantListView
      plants={filteredPlants}
      spaces={spaces}
      sortConfig={sortConfig}
      showAddCard={true}
    />
  );
};

export default PlantsContent;
