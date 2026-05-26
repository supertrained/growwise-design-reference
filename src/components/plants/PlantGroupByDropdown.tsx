import { Button } from "@/components/ui/button";
import { EnhancedSelect, EnhancedSelectContent, EnhancedSelectItem, EnhancedSelectTrigger, EnhancedSelectValue } from "@/components/ui/enhanced-select";
import { Group } from "lucide-react";

export type GroupByOption = 'none' | 'space' | 'maturity_stage' | 'planting_date';

interface PlantGroupByDropdownProps {
  groupBy: GroupByOption;
  onGroupByChange: (groupBy: GroupByOption) => void;
  className?: string;
}

const PlantGroupByDropdown = ({
  groupBy,
  onGroupByChange,
  className = ""
}: PlantGroupByDropdownProps) => {
  const groupByOptions = [
    { value: 'none' as const, label: 'No grouping' },
    { value: 'space' as const, label: 'By space' },
    { value: 'maturity_stage' as const, label: 'By maturity stage' },
    { value: 'planting_date' as const, label: 'By planting date' },
  ];

  return (
    <EnhancedSelect value={groupBy} onValueChange={onGroupByChange}>
      <EnhancedSelectTrigger className={`h-9 px-3 min-w-[140px] ${className}`}>
        <div className="flex items-center gap-2">
          <Group className="h-4 w-4" />
          <span>Group By</span>
        </div>
        <EnhancedSelectValue />
      </EnhancedSelectTrigger>
      <EnhancedSelectContent>
        {groupByOptions.map((option) => (
          <EnhancedSelectItem key={option.value} value={option.value}>
            {option.label}
          </EnhancedSelectItem>
        ))}
      </EnhancedSelectContent>
    </EnhancedSelect>
  );
};

export default PlantGroupByDropdown;