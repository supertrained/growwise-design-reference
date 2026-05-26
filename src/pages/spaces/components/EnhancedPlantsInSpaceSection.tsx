
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plant, PlantingSpace } from "@/types";
import { useNavigationStore } from "@/store/useNavigationStore";
import { useNavigation } from "@/context/NavigationContext";
import { useUIStore } from "@/store/useUIStore";
import { useSpacePlantsSorting } from "../hooks/useSpacePlantsSorting";
import { useSpacePlantsSearchAndFilter } from "../hooks/useSpacePlantsSearchAndFilter";

import DebouncedSearchInput from "@/components/common/DebouncedSearchInput";
import PlantFilterModal from "@/components/plants/PlantFilterModal";
import PlantSortDropdown from "@/components/plants/PlantSortDropdown";
import PlantsSectionHeader from "./PlantsSectionHeader";
import SpacePlantsContent from "./SpacePlantsContent";
import EmptyPlantsState from "./EmptyPlantsState";
import { useIsMobile } from "@/hooks/use-mobile";

interface EnhancedPlantsInSpaceSectionProps {
  spacePlants: Plant[];
  space: PlantingSpace;
  spaces: PlantingSpace[];
}

const EnhancedPlantsInSpaceSection = ({ spacePlants, space, spaces }: EnhancedPlantsInSpaceSectionProps) => {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const { setPlantNavigationContext } = useNavigationStore();
  const { setPreSelectedSpace, setSourcePage } = useNavigation();

  // UI state management
  const {
    spacePlantsView,
    spacePlantsSearchQuery,
    spacePlantsVisibleColumns,
    spacePlantsFilters,
    setSpacePlantsView,
    setSpacePlantsSearchQuery,
    toggleSpacePlantColumn,
    setSpacePlantsFilters
  } = useUIStore();

  // Sorting logic
  const {
    spacePlantsSortConfig,
    handleSort,
    handleSortDirection,
    handleClearSort
  } = useSpacePlantsSorting();

  // Search and filter logic with sorting
  const filteredSpacePlants = useSpacePlantsSearchAndFilter(
    spacePlants,
    spacePlantsSearchQuery,
    spacePlantsFilters,
    spacePlantsSortConfig
  );

  // Set up navigation context for this space when component mounts
  useEffect(() => {
    console.log('EnhancedPlantsInSpaceSection: Setting up navigation context for space:', space.name, 'with plants:', spacePlants.length);
    if (spacePlants.length > 0) {
      setPlantNavigationContext('space', spacePlants, space.id, space.name);
    }
  }, [spacePlants, space.id, space.name, setPlantNavigationContext]);

  const handleAddPlant = () => {
    setPreSelectedSpace(space.id, space.name);
    setSourcePage(`/spaces/${space.id}`);
    navigate('/plants/add');
  };

  // Force card view on mobile
  useEffect(() => {
    if (isMobile && spacePlantsView === 'table') {
      setSpacePlantsView('card');
    }
  }, [isMobile, spacePlantsView, setSpacePlantsView]);

  return (
    <div className="relative min-h-full">
      <div className="bg-gradient-to-b from-sky-50/90 via-sky-50/95 to-sky-50 backdrop-blur-sm border-0 shadow-none rounded-none min-h-full">
        <PlantsSectionHeader space={space} spacePlants={spacePlants} />
        
        {/* Search, Filter, and Sort Controls */}
        {spacePlants.length > 0 && (
          <div className="px-4 md:px-6 pb-6 space-y-4">
            {/* Search Bar */}
            <div>
              <DebouncedSearchInput 
                value={spacePlantsSearchQuery} 
                onChange={setSpacePlantsSearchQuery} 
                placeholder="Search plants..." 
                className="w-full max-w-md" 
              />
            </div>

            {/* Filter and Sort Controls */}
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
              <div className="flex items-center gap-3 flex-wrap">
                <PlantFilterModal
                  filters={spacePlantsFilters}
                  onFiltersChange={setSpacePlantsFilters}
                  spaces={spaces}
                  plants={spacePlants}
                />
                
                <PlantSortDropdown
                  onSort={handleSort}
                  onSortDirection={handleSortDirection}
                  onClearSort={handleClearSort}
                  sortConfig={spacePlantsSortConfig}
                />
              </div>
            </div>
          </div>
        )}
        
        {/* Content area with guaranteed minimum height and generous bottom padding */}
        <div className="px-4 md:px-6 pb-40 md:pb-32 min-h-[80vh]">
          {filteredSpacePlants.length > 0 ? (
            <SpacePlantsContent
              spacePlantsView={spacePlantsView}
              spacePlants={filteredSpacePlants}
              spaces={spaces}
              visibleColumns={spacePlantsVisibleColumns}
              sortConfig={spacePlantsSortConfig}
              onSort={handleSort}
              space={space}
            />
          ) : spacePlants.length === 0 ? (
            <EmptyPlantsState 
              space={space} 
              onAddPlant={handleAddPlant} 
            />
          ) : (
            /* Show message when no plants match search/filter */
            <div className="text-center py-12">
              <p className="text-gray-500 mb-4">No plants match your search or filters</p>
              <button
                onClick={() => {
                  setSpacePlantsSearchQuery('');
                  setSpacePlantsFilters({});
                }}
                className="text-primary hover:underline"
              >
                Clear search and filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EnhancedPlantsInSpaceSection;
