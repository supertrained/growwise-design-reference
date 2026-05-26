
import DebouncedSearchInput from "@/components/common/DebouncedSearchInput";
import PlantFilterModal from "@/components/plants/PlantFilterModal";
import PlantSortDropdown from "@/components/plants/PlantSortDropdown";
import PlantGroupByDropdown, { GroupByOption } from "@/components/plants/PlantGroupByDropdown";
import { PlantFilterState } from "@/components/plants/PlantSpecificFilters";
import { Plant, PlantingSpace } from "@/types";

interface PlantsSearchAndFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filters: PlantFilterState;
  onFiltersChange: (filters: PlantFilterState) => void;
  spaces: PlantingSpace[];
  plants: Plant[];
  onSort: (key: string) => void;
  onSortDirection: () => void;
  onClearSort: () => void;
  sortConfig: { key: string; direction: 'asc' | 'desc' } | null;
  groupBy: GroupByOption;
  onGroupByChange: (groupBy: GroupByOption) => void;
}

const PlantsSearchAndFilters = ({
  searchQuery,
  onSearchChange,
  filters,
  onFiltersChange,
  spaces,
  plants,
  onSort,
  onSortDirection,
  onClearSort,
  sortConfig,
  groupBy,
  onGroupByChange
}: PlantsSearchAndFiltersProps) => {
  return (
    <div className="space-y-4 px-4 pt-4">
      {/* Search Bar */}
      <div>
        <DebouncedSearchInput 
          value={searchQuery} 
          onChange={onSearchChange} 
          placeholder="Search plants..." 
          className="w-full max-w-md" 
        />
      </div>

      {/* Filter and Sort Controls */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex items-center gap-3 flex-wrap">
          <PlantFilterModal
            filters={filters}
            onFiltersChange={onFiltersChange}
            spaces={spaces}
            plants={plants}
          />
          
          <PlantSortDropdown
            onSort={onSort}
            onSortDirection={onSortDirection}
            onClearSort={onClearSort}
            sortConfig={sortConfig}
          />
          
          <PlantGroupByDropdown
            groupBy={groupBy}
            onGroupByChange={onGroupByChange}
          />
        </div>
      </div>
    </div>
  );
};

export default PlantsSearchAndFilters;
