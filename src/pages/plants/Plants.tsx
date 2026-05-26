

import AddModal from "@/components/AddModal";
import { ErrorBoundaryWithRetry } from "@/components/common/ErrorBoundaryWithRetry";
import { ConnectionStatus } from "@/components/common/ConnectionStatus";
import PlantsHeader from "./components/PlantsHeader";
import PlantsSearchAndFilters from "./components/PlantsSearchAndFilters";
import PlantsContent from "./components/PlantsContent";
import PlantErrorBoundary from "@/components/plants/PlantErrorBoundary";
import PlantEmptyState from "@/components/plants/PlantEmptyState";
import { usePlantsLogic } from "./hooks/usePlantsLogic";
import { useGardenToggle } from "@/context/GardenToggleContext";
import { useEffect } from "react";
import { AVAILABLE_COLUMNS, FILTERABLE_FIELDS } from "./constants/plantsConstants";

const Plants = () => {
  console.log('Plants page rendering...');
  
  const { activeView, setActiveView } = useGardenToggle();
  
  // Set garden toggle to 'plants' when this standalone page loads
  // Only call if not already on plants to prevent animation retrigger
  useEffect(() => {
    if (activeView !== 'plants') {
      setActiveView('plants');
    }
  }, []);
  
  const {
    plants,
    spaces,
    filteredAndSearchedPlants,
    isLoading,
    error,
    isConnected,
    plantsView,
    plantsSearchQuery,
    plantsVisibleColumns,
    plantsSortConfig,
    plantsFilters,
    plantsGroupBy,
    setPlantsView,
    setPlantsSearchQuery,
    togglePlantColumn,
    setPlantsFilters,
    setPlantsGroupBy,
    handleSort,
    handleSortDirection,
    handleClearSort,
    handleRetry
  } = usePlantsLogic();

  console.log('Plants page state:', { 
    plantsCount: plants.length, 
    isLoading, 
    error: error?.message, 
    filteredCount: filteredAndSearchedPlants.length 
  });

  // Show loading skeleton when loading and no plants yet
  const showLoadingSkeleton = isLoading && plants.length === 0;

  // Handle empty states and errors
  const hasSearchQuery = plantsSearchQuery.trim().length > 0;
  const hasActiveFilters = Object.keys(plantsFilters).length > 0;
  const hasNoPlants = plants.length === 0 && !isLoading;
  const hasNoFilteredResults = plants.length > 0 && filteredAndSearchedPlants.length === 0;
  
  const handleClearFilters = () => {
    setPlantsSearchQuery('');
    setPlantsFilters({});
  };
  
  if (error) {
    return (
      <ErrorBoundaryWithRetry onRetry={handleRetry}>
        <PlantErrorBoundary error={error} onRetry={handleRetry} context="plants" />
      </ErrorBoundaryWithRetry>
    );
  }
  
  return (
    <ErrorBoundaryWithRetry onRetry={handleRetry}>
      {/* No AppLayout wrapper when rendered inside Garden */}
        {/* Scrollable container with normal flow */}
        <div className="space-y-2">
          {/* Filters and Sorting Controls - Hide during initial loading (Search removed) */}
          {!showLoadingSkeleton && (
        <PlantsSearchAndFilters
          searchQuery={plantsSearchQuery}
          onSearchChange={setPlantsSearchQuery}
          filters={plantsFilters}
          onFiltersChange={setPlantsFilters}
          spaces={spaces}
          plants={plants}
          onSort={handleSort}
          onSortDirection={handleSortDirection}
          onClearSort={handleClearSort}
          sortConfig={plantsSortConfig}
          groupBy={plantsGroupBy}
          onGroupByChange={setPlantsGroupBy}
        />
          )}

          {/* Content */}
          <div className="border-0 shadow-none rounded-none">
            <div className="px-4 md:px-6">
              {/* Show empty state for no plants */}
              {hasNoPlants ? (
                <PlantEmptyState context="all" spacesCount={spaces.length} />
              ) : hasNoFilteredResults ? (
                <PlantEmptyState 
                  context={hasSearchQuery ? "search" : "filtered"} 
                  searchQuery={hasSearchQuery ? plantsSearchQuery : undefined} 
                  filterCount={Object.keys(plantsFilters).length} 
                  onClearFilters={handleClearFilters} 
                />
              ) : (
                /* Content */
                <PlantsContent 
                  showLoadingSkeleton={showLoadingSkeleton} 
                  plantsView={plantsView} 
                  filteredPlants={filteredAndSearchedPlants} 
                  totalPlants={plants} 
                  spaces={spaces} 
                  visibleColumns={plantsVisibleColumns} 
                  sortConfig={plantsSortConfig} 
                  onSort={handleSort} 
                  isLoading={isLoading} 
                  groupBy={plantsGroupBy}
                />
              )}
            </div>
          </div>
        </div>

        {/* Floating Action Button */}
        <AddModal />
        
        {/* Connection Status */}
        <ConnectionStatus />
    </ErrorBoundaryWithRetry>
  );
};

export default Plants;
