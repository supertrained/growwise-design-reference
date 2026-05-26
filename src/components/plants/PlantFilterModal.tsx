
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Filter } from "lucide-react";
import PlantSpecificFilters, { PlantFilterState } from "@/components/plants/PlantSpecificFilters";
import { Plant, PlantingSpace } from "@/types";

interface PlantFilterModalProps {
  filters: PlantFilterState;
  onFiltersChange: (filters: PlantFilterState) => void;
  spaces: PlantingSpace[];
  plants: Plant[];
  className?: string;
}

const PlantFilterModal = ({
  filters,
  onFiltersChange,
  spaces,
  plants,
  className = ""
}: PlantFilterModalProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [tempFilters, setTempFilters] = useState<PlantFilterState>(filters);

  const handleApplyFilters = () => {
    onFiltersChange(tempFilters);
    setIsOpen(false);
  };

  const handleClearFilters = () => {
    setTempFilters({});
    onFiltersChange({});
    setIsOpen(false);
  };

  const handleCancel = () => {
    setTempFilters(filters);
    setIsOpen(false);
  };

  const hasActiveFilters = Object.keys(filters).length > 0;
  const activeFilterCount = Object.keys(filters).length;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button 
          variant="outline" 
          className={`h-9 px-3 ${hasActiveFilters ? 'border-primary text-primary' : ''} ${className}`}
        >
          <Filter className="h-4 w-4" />
          <span className="ml-1">
            Filter
            {hasActiveFilters && (
              <span className="ml-1 bg-primary text-primary-foreground rounded-full px-1.5 py-0.5 text-xs">
                {activeFilterCount}
              </span>
            )}
          </span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg w-[95vw] max-h-[85vh] bg-white border-border flex flex-col">
        <DialogHeader className="flex-shrink-0">
          <DialogTitle>Filter Plants</DialogTitle>
        </DialogHeader>
        
        <div className="flex-1 overflow-y-auto overscroll-contain">
          <PlantSpecificFilters
            spaces={spaces}
            plants={plants}
            filters={tempFilters}
            onFiltersChange={setTempFilters}
            compact={true}
          />
        </div>
        
        <div className="flex-shrink-0 flex justify-between gap-3 pt-4 border-t bg-white">
          <Button
            variant="outline"
            onClick={handleClearFilters}
            disabled={Object.keys(tempFilters).length === 0}
          >
            Clear All
          </Button>
          <div className="flex gap-2">
            <Button variant="ghost" onClick={handleCancel}>
              Cancel
            </Button>
            <Button onClick={handleApplyFilters}>
              Apply Changes
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PlantFilterModal;
