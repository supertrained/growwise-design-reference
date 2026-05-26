
import { Button } from "@/components/ui/button";
import { EnhancedSelect, EnhancedSelectContent, EnhancedSelectItem, EnhancedSelectTrigger, EnhancedSelectValue } from "@/components/ui/enhanced-select";
import { ArrowUpDown, ArrowUp, ArrowDown, X } from "lucide-react";

interface PlantSortDropdownProps {
  onSort: (key: string) => void;
  onSortDirection?: () => void;
  onClearSort?: () => void;
  sortConfig?: { key: string; direction: 'asc' | 'desc' } | null;
  className?: string;
}

const PlantSortDropdown = ({
  onSort,
  onSortDirection,
  onClearSort,
  sortConfig,
  className = ""
}: PlantSortDropdownProps) => {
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
    onSort(sortKey);
  };

  const handleSortDirectionToggle = () => {
    if (onSortDirection) {
      onSortDirection();
    }
  };

  const handleClearSortClick = () => {
    if (onClearSort) {
      onClearSort();
    }
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <EnhancedSelect
        value={sortConfig?.key || ""}
        onValueChange={handleSortChange}
      >
        <EnhancedSelectTrigger className="w-40 h-9 bg-white border-border">
          <div className="flex items-center gap-2">
            <ArrowUpDown className="h-4 w-4" />
            <EnhancedSelectValue placeholder="Sort by..." />
          </div>
        </EnhancedSelectTrigger>
        <EnhancedSelectContent className="bg-white border-border z-50">
          {sortOptions.map((option) => (
            <EnhancedSelectItem key={option.key} value={option.key}>
              {option.label}
            </EnhancedSelectItem>
          ))}
        </EnhancedSelectContent>
      </EnhancedSelect>
      
      {sortConfig && (
        <div className="flex items-center gap-1">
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
          
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClearSortClick}
            className="h-9 px-2"
            title="Clear sort"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
};

export default PlantSortDropdown;
