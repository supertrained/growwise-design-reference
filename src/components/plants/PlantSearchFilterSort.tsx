
import { useState } from "react";
import DebouncedSearchInput from "@/components/common/DebouncedSearchInput";
import PlantSpecificFilters, { PlantFilterState } from "@/components/plants/PlantSpecificFilters";
import { Plant, PlantingSpace } from "@/types";
import { Button } from "@/components/ui/button";
import { EnhancedSelect, EnhancedSelectContent, EnhancedSelectItem, EnhancedSelectTrigger, EnhancedSelectValue } from "@/components/ui/enhanced-select";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";

interface PlantSearchFilterSortProps {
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

const PlantSearchFilterSort = ({
  searchQuery,
  onSearchChange,
  filters,
  onFiltersChange,
  spaces,
  plants,
  onSort,
  sortConfig,
  className = ""
}: PlantSearchFilterSortProps) => {
  const sortOptions = [
    { key: 'plant_name', label: 'Plant Name' },
    { key: 'scientific_name', label: 'Scientific Name' },
    { key: 'created_at', label: 'Date Added' },
    { key: 'space_name', label: 'Space' },
    { key: 'maturity_stage', label: 'Maturity Stage' },
    { key: 'watering', label: 'Watering Needs' },
    { key: 'sunlight', label: 'Sunlight' }
  ];

  const handleSortChange = (sortKey: string) => {
    if (onSort) {
      onSort(sortKey);
    }
  };

  const handleSortDirectionToggle = () => {
    if (sortConfig && onSort) {
      onSort(sortConfig.key);
    }
  };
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

      {/* Filters */}
      <div className="px-4">
        <PlantSpecificFilters
          spaces={spaces}
          plants={plants}
          filters={filters}
          onFiltersChange={onFiltersChange}
        />
      </div>

      {/* Sorting Controls */}
      <div className="px-4">
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-muted-foreground">Sort by:</span>
              <EnhancedSelect
                value={sortConfig?.key || "plant_name"}
                onValueChange={handleSortChange}
              >
                <EnhancedSelectTrigger className="w-40 h-9 bg-white border-border">
                  <EnhancedSelectValue placeholder="Sort by..." />
                </EnhancedSelectTrigger>
                <EnhancedSelectContent>
                  {sortOptions.map((option) => (
                    <EnhancedSelectItem key={option.key} value={option.key}>
                      {option.label}
                    </EnhancedSelectItem>
                  ))}
                </EnhancedSelectContent>
              </EnhancedSelect>
            </div>
            
            {sortConfig && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleSortDirectionToggle}
                className="h-9 px-3"
              >
                {sortConfig.direction === 'asc' ? (
                  <ArrowUp className="h-4 w-4" />
                ) : (
                  <ArrowDown className="h-4 w-4" />
                )}
                <span className="ml-1 text-xs">
                  {sortConfig.direction === 'asc' ? 'A-Z' : 'Z-A'}
                </span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlantSearchFilterSort;
