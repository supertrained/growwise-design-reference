import { useState } from "react";
import DebouncedSearchInput from "@/components/common/DebouncedSearchInput";
import { PlantFilterState } from "@/components/plants/PlantSpecificFilters";
import { Plant, PlantingSpace } from "@/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EnhancedSelect, EnhancedSelectContent, EnhancedSelectItem, EnhancedSelectTrigger, EnhancedSelectValue } from "@/components/ui/enhanced-select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Filter, ArrowUpDown, ArrowUp, ArrowDown, X, Settings2 } from "lucide-react";

interface UnifiedPlantControlsProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filters: PlantFilterState;
  onFiltersChange: (filters: PlantFilterState) => void;
  spaces: PlantingSpace[];
  plants: Plant[];
  onSort: (key: string) => void;
  sortConfig?: { key: string; direction: 'asc' | 'desc' } | null;
  className?: string;
}

const UnifiedPlantControls = ({
  searchQuery,
  onSearchChange,
  filters,
  onFiltersChange,
  spaces,
  plants,
  onSort,
  sortConfig,
  className = ""
}: UnifiedPlantControlsProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tempFilters, setTempFilters] = useState<PlantFilterState>(filters);
  const [tempSortConfig, setTempSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(sortConfig || null);

  const sortOptions = [
    { key: 'plant_name', label: 'Plant Name' },
    { key: 'scientific_name', label: 'Scientific Name' },
    { key: 'created_at', label: 'Date Added' },
    { key: 'space_name', label: 'Space' },
    { key: 'maturity_stage', label: 'Maturity Stage' },
    { key: 'watering', label: 'Watering Needs' },
    { key: 'sunlight', label: 'Sunlight' }
  ];

  // Get unique values from plant data for filters
  const getMaturityStages = () => {
    const stages = new Set<string>();
    plants.forEach(plant => {
      if (plant.maturity_stage) stages.add(plant.maturity_stage);
    });
    return Array.from(stages).sort();
  };

  const getWateringNeeds = () => {
    const watering = new Set<string>();
    plants.forEach(plant => {
      if (plant.plant_data?.watering) watering.add(plant.plant_data.watering);
    });
    return Array.from(watering).sort();
  };

  const getSunlightRequirements = () => {
    const sunlight = new Set<string>();
    plants.forEach(plant => {
      if (plant.plant_data?.sunlight && Array.isArray(plant.plant_data.sunlight)) {
        plant.plant_data.sunlight.forEach((s: string) => sunlight.add(s));
      }
    });
    return Array.from(sunlight).sort();
  };

  const updateTempFilter = (key: keyof PlantFilterState, value: string | undefined) => {
    const newFilters = { ...tempFilters, [key]: value };
    if (!value || value.startsWith('all-')) {
      delete newFilters[key];
    }
    setTempFilters(newFilters);
  };

  const clearAllTempFilters = () => {
    setTempFilters({});
    setTempSortConfig(null);
  };

  const handleTempSortChange = (sortKey: string) => {
    console.log('🔄 Temp sort change:', sortKey);
    // If same key, toggle direction; if different key, start with asc
    if (tempSortConfig?.key === sortKey) {
      const newDirection = tempSortConfig.direction === 'asc' ? 'desc' : 'asc';
      setTempSortConfig({ key: sortKey, direction: newDirection });
    } else {
      setTempSortConfig({ key: sortKey, direction: 'asc' });
    }
  };

  const handleTempSortDirectionToggle = () => {
    if (tempSortConfig) {
      setTempSortConfig({
        ...tempSortConfig,
        direction: tempSortConfig.direction === 'asc' ? 'desc' : 'asc'
      });
    }
  };

  const applyChanges = () => {
    console.log('🚀 Applying changes:', { tempFilters, tempSortConfig });
    // Apply filters
    onFiltersChange(tempFilters);
    
    // Apply sorting - we need to properly sync with the current sort config
    if (tempSortConfig) {
      console.log('🚀 Applying sort config:', tempSortConfig);
      // Set the sort config in the store first
      if (!sortConfig || sortConfig.key !== tempSortConfig.key || sortConfig.direction !== tempSortConfig.direction) {
        onSort(tempSortConfig.key);
      }
    } else if (sortConfig) {
      // Clear sorting if tempSortConfig is null but we have an active sort
      console.log('🚀 Clearing sort config');
      onSort(sortConfig.key); // This should toggle it off
    }
    
    setIsModalOpen(false);
  };

  const handleModalOpen = () => {
    // Sync temp state with current state when opening
    setTempFilters(filters);
    setTempSortConfig(sortConfig || null);
    setIsModalOpen(true);
  };

  const activeFilterCount = Object.keys(filters).length;
  const hasActiveSort = !!sortConfig;
  const hasActiveControls = activeFilterCount > 0 || hasActiveSort;

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Search Bar */}
      <div className="px-4">
        <DebouncedSearchInput 
          value={searchQuery} 
          onChange={onSearchChange} 
          placeholder="Search plants..." 
          className="w-full max-w-md" 
        />
      </div>

      {/* Unified Filter & Sort Controls */}
      <div className="px-4">
        <div className="flex items-center gap-3">
          {/* Main Controls Trigger */}
          <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogTrigger asChild>
              <Button 
                variant="outline" 
                className={`flex items-center gap-2 ${hasActiveControls ? 'border-primary bg-primary/5' : ''}`}
                onClick={handleModalOpen}
              >
                <Settings2 className="h-4 w-4" />
                <span>Filter & Sort</span>
                {hasActiveControls && (
                  <Badge variant="secondary" className="ml-1 h-5 min-w-5 text-xs">
                    {activeFilterCount + (hasActiveSort ? 1 : 0)}
                  </Badge>
                )}
              </Button>
            </DialogTrigger>
            
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Settings2 className="h-5 w-5" />
                  Filter & Sort Plants
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-6 py-4">
                {/* Sorting Section */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <ArrowUpDown className="h-4 w-4" />
                    Sort Plants
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <EnhancedSelect
                        value={tempSortConfig?.key || "plant_name"}
                        onValueChange={handleTempSortChange}
                      >
                        <EnhancedSelectTrigger className="bg-background">
                          <EnhancedSelectValue placeholder="Choose sorting field..." />
                        </EnhancedSelectTrigger>
                        <EnhancedSelectContent className="bg-background border shadow-lg z-[60]">
                          {sortOptions.map((option) => (
                            <EnhancedSelectItem key={option.key} value={option.key}>
                              {option.label}
                            </EnhancedSelectItem>
                          ))}
                        </EnhancedSelectContent>
                      </EnhancedSelect>
                    </div>
                    
                    <Button
                      variant="outline"
                      onClick={handleTempSortDirectionToggle}
                      className="px-4"
                      disabled={!tempSortConfig}
                    >
                      {tempSortConfig?.direction === 'asc' ? (
                        <>
                          <ArrowUp className="h-4 w-4 mr-2" />
                          A-Z
                        </>
                      ) : (
                        <>
                          <ArrowDown className="h-4 w-4 mr-2" />
                          Z-A
                        </>
                      )}
                    </Button>
                  </div>
                </div>

                <Separator />

                {/* Filtering Section */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      <Filter className="h-4 w-4" />
                      Filter Plants
                    </div>
                    {Object.keys(tempFilters).length > 0 && (
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => setTempFilters({})}
                        className="h-7 px-2 text-xs"
                      >
                        Clear Filters
                      </Button>
                    )}
                  </div>

                  {/* Active Filters Display */}
                  {Object.keys(tempFilters).length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(tempFilters).map(([key, value]) => {
                        if (!value) return null;
                        
                        let displayValue = value;
                        if (key === 'space') {
                          const space = spaces.find(s => s.id === value);
                          displayValue = space?.name || value;
                        }
                        
                        return (
                          <Badge
                            key={key}
                            variant="secondary"
                            className="flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary border-primary/20"
                          >
                            <span className="text-sm">{displayValue}</span>
                            <button
                              onClick={() => updateTempFilter(key as keyof PlantFilterState, undefined)}
                              className="hover:bg-primary/20 rounded-full p-0.5 transition-colors"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </Badge>
                        );
                      })}
                    </div>
                  )}

                  {/* Filter Options Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    {/* Space Filter */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Space</label>
                      <EnhancedSelect
                        value={tempFilters.space || "all-spaces"}
                        onValueChange={(value) => updateTempFilter('space', value === "all-spaces" ? undefined : value)}
                      >
                        <EnhancedSelectTrigger className="bg-background">
                          <EnhancedSelectValue placeholder="All spaces" />
                        </EnhancedSelectTrigger>
                        <EnhancedSelectContent className="bg-background border shadow-lg z-[60]">
                          <EnhancedSelectItem value="all-spaces">All spaces</EnhancedSelectItem>
                          {spaces.map((space) => (
                            <EnhancedSelectItem key={space.id} value={space.id}>
                              {space.name}
                            </EnhancedSelectItem>
                          ))}
                        </EnhancedSelectContent>
                      </EnhancedSelect>
                    </div>

                    {/* Maturity Stage Filter */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Maturity Stage</label>
                      <EnhancedSelect
                        value={tempFilters.maturity_stage || "all-stages"}
                        onValueChange={(value) => updateTempFilter('maturity_stage', value === "all-stages" ? undefined : value)}
                      >
                        <EnhancedSelectTrigger className="bg-background">
                          <EnhancedSelectValue placeholder="All stages" />
                        </EnhancedSelectTrigger>
                        <EnhancedSelectContent className="bg-background border shadow-lg z-[60]">
                          <EnhancedSelectItem value="all-stages">All stages</EnhancedSelectItem>
                          {getMaturityStages().map((stage) => (
                            <EnhancedSelectItem key={stage} value={stage}>
                              {stage}
                            </EnhancedSelectItem>
                          ))}
                        </EnhancedSelectContent>
                      </EnhancedSelect>
                    </div>

                    {/* Watering Needs Filter */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Watering Needs</label>
                      <EnhancedSelect
                        value={tempFilters.watering_needs || "all-watering"}
                        onValueChange={(value) => updateTempFilter('watering_needs', value === "all-watering" ? undefined : value)}
                      >
                        <EnhancedSelectTrigger className="bg-background">
                          <EnhancedSelectValue placeholder="All watering needs" />
                        </EnhancedSelectTrigger>
                        <EnhancedSelectContent className="bg-background border shadow-lg z-[60]">
                          <EnhancedSelectItem value="all-watering">All watering needs</EnhancedSelectItem>
                          {getWateringNeeds().map((watering) => (
                            <EnhancedSelectItem key={watering} value={watering}>
                              {watering}
                            </EnhancedSelectItem>
                          ))}
                        </EnhancedSelectContent>
                      </EnhancedSelect>
                    </div>

                    {/* Sunlight Requirements Filter */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Sunlight Requirements</label>
                      <EnhancedSelect
                        value={tempFilters.sunlight_requirements || "all-sunlight"}
                        onValueChange={(value) => updateTempFilter('sunlight_requirements', value === "all-sunlight" ? undefined : value)}
                      >
                        <EnhancedSelectTrigger className="bg-background">
                          <EnhancedSelectValue placeholder="All sunlight requirements" />
                        </EnhancedSelectTrigger>
                        <EnhancedSelectContent className="bg-background border shadow-lg z-[60]">
                          <EnhancedSelectItem value="all-sunlight">All sunlight requirements</EnhancedSelectItem>
                          {getSunlightRequirements().map((sunlight) => (
                            <EnhancedSelectItem key={sunlight} value={sunlight}>
                              {sunlight}
                            </EnhancedSelectItem>
                          ))}
                        </EnhancedSelectContent>
                      </EnhancedSelect>
                    </div>
                  </div>
                </div>
              </div>

              <DialogFooter className="flex gap-3">
                <Button 
                  variant="outline" 
                  onClick={clearAllTempFilters}
                  className="flex-1"
                >
                  Clear All
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={applyChanges}
                  className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Apply Changes
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Quick Sort Direction Toggle (when sort is active) */}
          {sortConfig && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onSort(sortConfig.key)}
              className="flex items-center gap-2"
            >
              {sortConfig.direction === 'asc' ? (
                <ArrowUp className="h-4 w-4" />
              ) : (
                <ArrowDown className="h-4 w-4" />
              )}
              <span className="text-xs">
                {sortOptions.find(opt => opt.key === sortConfig.key)?.label}
              </span>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default UnifiedPlantControls;