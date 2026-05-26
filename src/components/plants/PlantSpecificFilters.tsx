import { useState } from "react";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EnhancedSelect, EnhancedSelectContent, EnhancedSelectItem, EnhancedSelectTrigger, EnhancedSelectValue } from "@/components/ui/enhanced-select";
import { Filter, X } from "lucide-react";
import { Plant, PlantingSpace } from "@/types";

interface PlantSpecificFiltersProps {
  spaces: PlantingSpace[];
  plants: Plant[];
  filters?: PlantFilterState;
  onFiltersChange: (filters: PlantFilterState) => void;
  compact?: boolean;
}

export interface PlantFilterState {
  space?: string;
  maturity_stage?: string;
  watering_needs?: string;
  sunlight_requirements?: string;
}

const PlantSpecificFilters = ({ spaces, plants, filters: externalFilters, onFiltersChange, compact = false }: PlantSpecificFiltersProps) => {
  const [filters, setFilters] = useState<PlantFilterState>(externalFilters || {});

  // Get unique values from plant data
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
      if (plant.plant_data?.sunlight) sunlight.add(plant.plant_data.sunlight);
    });
    return Array.from(sunlight).sort();
  };

  const maturityStages = getMaturityStages();
  const wateringNeeds = getWateringNeeds();
  const sunlightRequirements = getSunlightRequirements();

  const updateFilter = (key: keyof PlantFilterState, value: string | undefined) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const clearAllFilters = () => {
    const emptyFilters = {};
    setFilters(emptyFilters);
    onFiltersChange(emptyFilters);
  };

  const hasActiveFilters = Object.values(filters).some(value => value !== undefined && value !== "");

  if (compact) {
    return (
      <div className="space-y-4">
        {/* Space Filter */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Space</label>
          <EnhancedSelect
            value={filters.space || "all-spaces"}
            onValueChange={(value) => updateFilter('space', value === "all-spaces" ? undefined : value)}
          >
            <EnhancedSelectTrigger className="h-10 bg-background border-border hover:bg-accent/50 transition-colors focus-visible:ring-primary">
              <EnhancedSelectValue placeholder="All spaces" />
            </EnhancedSelectTrigger>
            <EnhancedSelectContent className="bg-popover border-border">
              <EnhancedSelectItem value="all-spaces" className="hover:bg-accent">All spaces</EnhancedSelectItem>
              {spaces.map((space) => (
                <EnhancedSelectItem key={space.id} value={space.id} className="hover:bg-accent">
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
            value={filters.maturity_stage || "all-stages"}
            onValueChange={(value) => updateFilter('maturity_stage', value === "all-stages" ? undefined : value)}
          >
            <EnhancedSelectTrigger className="h-10 bg-background border-border hover:bg-accent/50 transition-colors focus-visible:ring-primary">
              <EnhancedSelectValue placeholder="All stages" />
            </EnhancedSelectTrigger>
            <EnhancedSelectContent className="bg-popover border-border">
              <EnhancedSelectItem value="all-stages" className="hover:bg-accent">All stages</EnhancedSelectItem>
              {maturityStages.map((stage) => (
                <EnhancedSelectItem key={stage} value={stage} className="hover:bg-accent">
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
            value={filters.watering_needs || "all-watering"}
            onValueChange={(value) => updateFilter('watering_needs', value === "all-watering" ? undefined : value)}
          >
            <EnhancedSelectTrigger className="h-10 bg-background border-border hover:bg-accent/50 transition-colors focus-visible:ring-primary">
              <EnhancedSelectValue placeholder="All watering" />
            </EnhancedSelectTrigger>
            <EnhancedSelectContent className="bg-popover border-border">
              <EnhancedSelectItem value="all-watering" className="hover:bg-accent">All watering</EnhancedSelectItem>
              {wateringNeeds.map((watering) => (
                <EnhancedSelectItem key={watering} value={watering} className="hover:bg-accent">
                  {watering}
                </EnhancedSelectItem>
              ))}
            </EnhancedSelectContent>
          </EnhancedSelect>
        </div>

        {/* Sunlight Requirements Filter */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Sunlight</label>
          <EnhancedSelect
            value={filters.sunlight_requirements || "all-sunlight"}
            onValueChange={(value) => updateFilter('sunlight_requirements', value === "all-sunlight" ? undefined : value)}
          >
            <EnhancedSelectTrigger className="h-10 bg-background border-border hover:bg-accent/50 transition-colors focus-visible:ring-primary">
              <EnhancedSelectValue placeholder="All sunlight" />
            </EnhancedSelectTrigger>
            <EnhancedSelectContent className="bg-popover border-border">
              <EnhancedSelectItem value="all-sunlight" className="hover:bg-accent">All sunlight</EnhancedSelectItem>
              {sunlightRequirements.map((sunlight) => (
                <EnhancedSelectItem key={sunlight} value={sunlight} className="hover:bg-accent">
                  {sunlight}
                </EnhancedSelectItem>
              ))}
            </EnhancedSelectContent>
          </EnhancedSelect>
        </div>
      </div>
    );
  }

  // Desktop view with form-style layout
  return (
    <div className="space-y-6">
      {/* Filter Title */}
      <div className="flex items-center gap-2">
        <Filter className="w-5 h-5 text-foreground" />
        <h3 className="text-lg font-semibold text-foreground">Filter Plants</h3>
      </div>

      {/* Filter Controls in Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Space Filter */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Space</label>
          <div className="relative">
            <EnhancedSelect
              value={filters.space || "all-spaces"}
              onValueChange={(value) => updateFilter('space', value === "all-spaces" ? undefined : value)}
            >
              <EnhancedSelectTrigger className="h-10 bg-background border-border hover:bg-accent/50 transition-colors focus-visible:ring-primary">
                <EnhancedSelectValue placeholder="All spaces" />
              </EnhancedSelectTrigger>
              <EnhancedSelectContent className="bg-popover border-border">
                <EnhancedSelectItem value="all-spaces" className="hover:bg-accent">All spaces</EnhancedSelectItem>
                {spaces.map((space) => (
                  <EnhancedSelectItem key={space.id} value={space.id} className="hover:bg-accent">
                    {space.name}
                  </EnhancedSelectItem>
                ))}
              </EnhancedSelectContent>
            </EnhancedSelect>
          </div>
        </div>

        {/* Maturity Stage Filter */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Maturity Stage</label>
          <div className="relative">
            <EnhancedSelect
              value={filters.maturity_stage || "all-stages"}
              onValueChange={(value) => updateFilter('maturity_stage', value === "all-stages" ? undefined : value)}
            >
              <EnhancedSelectTrigger className="h-10 bg-background border-border hover:bg-accent/50 transition-colors focus-visible:ring-primary">
                <EnhancedSelectValue placeholder="All stages" />
              </EnhancedSelectTrigger>
              <EnhancedSelectContent className="bg-popover border-border">
                <EnhancedSelectItem value="all-stages" className="hover:bg-accent">All stages</EnhancedSelectItem>
                {maturityStages.map((stage) => (
                  <EnhancedSelectItem key={stage} value={stage} className="hover:bg-accent">
                    {stage}
                  </EnhancedSelectItem>
                ))}
              </EnhancedSelectContent>
            </EnhancedSelect>
          </div>
        </div>

        {/* Watering Needs Filter */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Watering Needs</label>
          <div className="relative">
            <EnhancedSelect
              value={filters.watering_needs || "all-watering"}
              onValueChange={(value) => updateFilter('watering_needs', value === "all-watering" ? undefined : value)}
            >
              <EnhancedSelectTrigger className="h-10 bg-background border-border hover:bg-accent/50 transition-colors focus-visible:ring-primary">
                <EnhancedSelectValue placeholder="All watering needs" />
              </EnhancedSelectTrigger>
              <EnhancedSelectContent className="bg-popover border-border">
                <EnhancedSelectItem value="all-watering" className="hover:bg-accent">All watering</EnhancedSelectItem>
                {wateringNeeds.map((watering) => (
                  <EnhancedSelectItem key={watering} value={watering} className="hover:bg-accent">
                    {watering}
                  </EnhancedSelectItem>
                ))}
              </EnhancedSelectContent>
            </EnhancedSelect>
          </div>
        </div>

        {/* Sunlight Requirements Filter */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Sunlight Requirements</label>
          <div className="relative">
            <EnhancedSelect
              value={filters.sunlight_requirements || "all-sunlight"}
              onValueChange={(value) => updateFilter('sunlight_requirements', value === "all-sunlight" ? undefined : value)}
            >
              <EnhancedSelectTrigger className="h-10 bg-background border-border hover:bg-accent/50 transition-colors focus-visible:ring-primary">
                <EnhancedSelectValue placeholder="All sunlight" />
              </EnhancedSelectTrigger>
              <EnhancedSelectContent className="bg-popover border-border">
                <EnhancedSelectItem value="all-sunlight" className="hover:bg-accent">All sunlight</EnhancedSelectItem>
                {sunlightRequirements.map((sunlight) => (
                  <EnhancedSelectItem key={sunlight} value={sunlight} className="hover:bg-accent">
                    {sunlight}
                  </EnhancedSelectItem>
                ))}
              </EnhancedSelectContent>
            </EnhancedSelect>
          </div>
        </div>
      </div>

      {/* Clear Filters Button */}
      {hasActiveFilters && (
        <div className="flex justify-end">
          <Button
            variant="outline"
            size="sm"
            onClick={clearAllFilters}
            className="bg-background border-border hover:bg-accent text-foreground hover:text-accent-foreground"
          >
            <X className="w-4 h-4 mr-2" />
            Clear All Filters
          </Button>
        </div>
      )}

      {/* Active filters display */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2 p-4 bg-accent/30 border border-border rounded-lg">
          <div className="flex items-center gap-1 text-sm font-medium text-foreground">
            <Filter className="w-4 h-4" />
            Active filters:
          </div>
          
          {filters.space && (
            <Badge 
              variant="secondary" 
              className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20"
            >
              {spaces.find(s => s.id === filters.space)?.name || 'Unknown Space'}
              <button 
                onClick={() => updateFilter('space', undefined)}
                className="ml-1 hover:text-primary/80"
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          )}
          
          {filters.maturity_stage && (
            <Badge 
              variant="secondary"
              className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20"
            >
              {filters.maturity_stage}
              <button 
                onClick={() => updateFilter('maturity_stage', undefined)}
                className="ml-1 hover:text-primary/80"
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          )}
          
          {filters.watering_needs && (
            <Badge 
              variant="secondary"
              className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20"
            >
              {filters.watering_needs}
              <button 
                onClick={() => updateFilter('watering_needs', undefined)}
                className="ml-1 hover:text-primary/80"
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          )}
          
          {filters.sunlight_requirements && (
            <Badge 
              variant="secondary"
              className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20"
            >
              {filters.sunlight_requirements}
              <button 
                onClick={() => updateFilter('sunlight_requirements', undefined)}
                className="ml-1 hover:text-primary/80"
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          )}
        </div>
      )}
    </div>
  );
};

export default PlantSpecificFilters;