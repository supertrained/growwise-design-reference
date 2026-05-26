import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { X } from "lucide-react";
import { PlantFilters, PLANT_FILTER_OPTIONS } from "@/types/plantFilters";

interface PlantFiltersProps {
  filters: PlantFilters;
  onFiltersChange: (filters: PlantFilters) => void;
  onClearFilters?: () => void;
  disabled?: boolean;
  showFilterCounts?: boolean;
}


const PlantFiltersComponent = ({ 
  filters, 
  onFiltersChange,
  onClearFilters,
  disabled = false,
  showFilterCounts = true
}: PlantFiltersProps) => {
  console.log('🔍 PlantFilters render:', filters);
  
  // Local optimistic state for instant UI updates
  const [localFilters, setLocalFilters] = useState<PlantFilters>(filters);
  
  // Track if update came from user interaction
  const userUpdateRef = useRef(false);
  
  // Sync local state when props change (e.g., from clear or external update)
  useEffect(() => {
    // Only sync from props if NOT a user update
    if (!userUpdateRef.current) {
      console.log('🔄 Syncing localFilters from props:', filters);
      setLocalFilters(filters);
    }
  }, [filters]);
  
  const updateFilter = (key: keyof PlantFilters, value: string | undefined) => {
    const newFilters = { ...localFilters };
    if (value) {
      newFilters[key] = value;
    } else {
      delete newFilters[key];
    }
    
    console.log('🧭 updateFilter', key, '->', value, 'local:', newFilters);
    
    // Mark as user update
    userUpdateRef.current = true;
    
    // Update local state IMMEDIATELY for instant UI feedback
    setLocalFilters(newFilters);
    
    // Then notify parent (this will trigger plant fetch)
    onFiltersChange(newFilters);
    
    // Reset flag after a short delay
    setTimeout(() => {
      userUpdateRef.current = false;
    }, 100);
  };

  const clearAllFilters = () => {
    // Update local state IMMEDIATELY for instant UI reset
    setLocalFilters({});
    
    // Then notify parent
    if (onClearFilters) {
      onClearFilters();
    } else {
      onFiltersChange({});
    }
  };

  const hasActiveFilters = Object.keys(localFilters).length > 0;

  return (
    <div className="space-y-3">
      {/* Filters Row */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Category Filter */}
        <div className="flex-1">
          <Select
            value={localFilters.plant_category ?? ''}
            onValueChange={(value) => updateFilter('plant_category', value || undefined)}
            disabled={disabled}
          >
            <SelectTrigger 
              disabled={disabled}
              className={`h-12 text-base bg-white border border-input text-muted-foreground shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-200 rounded-md ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}>
              <div className="flex items-center gap-2 w-full">
                <span className="text-lg">🌱</span>
                <SelectValue placeholder="Category" />
              </div>
            </SelectTrigger>
            <SelectContent 
              className="bg-white border border-border shadow-lg rounded-md z-[70] max-h-[60vh]"
              side="bottom"
              align="start" 
              collisionPadding={100}
              sideOffset={4}
            >
              {PLANT_FILTER_OPTIONS.plantCategories.map((category) => (
                <SelectItem 
                  key={category} 
                  value={category} 
                  className="hover:bg-muted/50 focus:bg-muted cursor-pointer"
                >
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Watering Filter */}
        <div className="flex-1">
          <Select
            value={localFilters.watering ?? ''}
            onValueChange={(value) => updateFilter('watering', value || undefined)}
            disabled={disabled}
          >
            <SelectTrigger 
              disabled={disabled}
              className={`h-12 text-base bg-white border border-input text-muted-foreground shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-200 rounded-md ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}>
              <div className="flex items-center gap-2 w-full">
                <span className="text-lg">💧</span>
                <SelectValue placeholder="Watering" />
              </div>
            </SelectTrigger>
            <SelectContent 
              className="bg-white border border-border shadow-lg rounded-md z-[70] max-h-[60vh]"
              side="bottom"
              align="start"
              collisionPadding={100}
              sideOffset={4}
            >
              {PLANT_FILTER_OPTIONS.wateringOptions.map((option) => (
                <SelectItem 
                  key={option} 
                  value={option} 
                  className="hover:bg-muted/50 focus:bg-muted cursor-pointer"
                >
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Light Tolerance Filter */}
        <div className="flex-1">
          <Select
            value={localFilters.light_tolerable ?? ''}
            onValueChange={(value) => updateFilter('light_tolerable', value || undefined)}
            disabled={disabled}
          >
            <SelectTrigger 
              disabled={disabled}
              className={`h-12 text-base bg-white border border-input text-muted-foreground shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-200 rounded-md ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}>
              <div className="flex items-center gap-2 w-full">
                <span className="text-lg">☀️</span>
                <SelectValue placeholder="Light Tolerance" />
              </div>
            </SelectTrigger>
            <SelectContent 
              className="bg-white border border-border shadow-lg rounded-md z-[70] max-h-[60vh]"
              side="bottom"
              align="start"
              collisionPadding={100}
              sideOffset={4}
            >
              {PLANT_FILTER_OPTIONS.lightTolerableOptions.map((option) => (
                <SelectItem 
                  key={option} 
                  value={option} 
                  className="hover:bg-muted/50 focus:bg-muted cursor-pointer"
                >
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Clear All Button */}
        {hasActiveFilters && (
          <Button
            variant="outline"
            size="lg"
            onClick={clearAllFilters}
            disabled={disabled}
            className="h-12 px-4 border border-input shadow-sm hover:shadow-md transition-all duration-200 text-muted-foreground hover:text-foreground hover:border-destructive/50 hover:text-destructive disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <X className="h-4 w-4 mr-2" />
            Clear
          </Button>
        )}
      </div>

    </div>
  );
};

export default PlantFiltersComponent;
