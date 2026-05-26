
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { EnhancedSelect, EnhancedSelectContent, EnhancedSelectItem, EnhancedSelectTrigger, EnhancedSelectValue } from "@/components/ui/enhanced-select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { Filter, X } from "lucide-react";
import { Plant } from "@/types";

interface FilterConfig {
  field: string;
  operator: string;
  value: string;
  label: string;
}

interface PlantFiltersProps {
  onFiltersChange: (filters: FilterConfig[]) => void;
  activeFilters: FilterConfig[];
}

const FILTER_FIELDS = [
  { value: 'plant_name', label: 'Plant Name' },
  { value: 'scientific_name', label: 'Scientific Name' },
  { value: 'maturity_stage', label: 'Maturity Stage' },
  { value: 'watering', label: 'Watering Needs' },
  { value: 'sunlight', label: 'Sunlight Requirements' },
  { value: 'cycle', label: 'Life Cycle' },
  { value: 'difficulty', label: 'Difficulty Level' },
  { value: 'indoor_suitable', label: 'Indoor Suitable' },
  { value: 'outdoor_suitable', label: 'Outdoor Suitable' }
];

const OPERATORS = [
  { value: 'contains', label: 'Contains' },
  { value: 'equals', label: 'Equals' },
  { value: 'not_equals', label: 'Not Equals' },
  { value: 'is_true', label: 'Is True' },
  { value: 'is_false', label: 'Is False' }
];

const PlantFilters = ({ onFiltersChange, activeFilters }: PlantFiltersProps) => {
  const [open, setOpen] = useState(false);
  const [newFilter, setNewFilter] = useState({
    field: '',
    operator: '',
    value: '',
    label: ''
  });

  const addFilter = () => {
    if (!newFilter.field || !newFilter.operator) return;
    
    const fieldLabel = FILTER_FIELDS.find(f => f.value === newFilter.field)?.label || newFilter.field;
    const operatorLabel = OPERATORS.find(o => o.value === newFilter.operator)?.label || newFilter.operator;
    
    const filter: FilterConfig = {
      ...newFilter,
      label: `${fieldLabel} ${operatorLabel} ${newFilter.value || '(any)'}`
    };
    
    onFiltersChange([...activeFilters, filter]);
    setNewFilter({ field: '', operator: '', value: '', label: '' });
    setOpen(false);
  };

  const removeFilter = (index: number) => {
    const newFilters = activeFilters.filter((_, i) => i !== index);
    onFiltersChange(newFilters);
  };

  const clearAllFilters = () => {
    onFiltersChange([]);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 flex-wrap">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Add Filter
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80" align="start">
            <div className="space-y-4">
              <h4 className="font-medium text-sm">Add Filter</h4>
              
              <div className="space-y-2">
                <Label>Field</Label>
                <EnhancedSelect value={newFilter.field} onValueChange={(value) => 
                  setNewFilter(prev => ({ ...prev, field: value }))
                }>
                  <EnhancedSelectTrigger>
                    <EnhancedSelectValue placeholder="Select field" />
                  </EnhancedSelectTrigger>
                  <EnhancedSelectContent>
                    {FILTER_FIELDS.map(field => (
                      <EnhancedSelectItem key={field.value} value={field.value}>
                        {field.label}
                      </EnhancedSelectItem>
                    ))}
                  </EnhancedSelectContent>
                </EnhancedSelect>
              </div>

              <div className="space-y-2">
                <Label>Operator</Label>
                <EnhancedSelect value={newFilter.operator} onValueChange={(value) => 
                  setNewFilter(prev => ({ ...prev, operator: value }))
                }>
                  <EnhancedSelectTrigger>
                    <EnhancedSelectValue placeholder="Select operator" />
                  </EnhancedSelectTrigger>
                  <EnhancedSelectContent>
                    {OPERATORS.map(operator => (
                      <EnhancedSelectItem key={operator.value} value={operator.value}>
                        {operator.label}
                      </EnhancedSelectItem>
                    ))}
                  </EnhancedSelectContent>
                </EnhancedSelect>
              </div>

              {newFilter.operator && !['is_true', 'is_false'].includes(newFilter.operator) && (
                <div className="space-y-2">
                  <Label>Value</Label>
                  <Input
                    value={newFilter.value}
                    onChange={(e) => setNewFilter(prev => ({ ...prev, value: e.target.value }))}
                    placeholder="Enter value"
                  />
                </div>
              )}

              <div className="flex gap-2">
                <Button onClick={addFilter} size="sm">Add</Button>
                <Button onClick={() => setOpen(false)} variant="outline" size="sm">Cancel</Button>
              </div>
            </div>
          </PopoverContent>
        </Popover>

        {activeFilters.length > 0 && (
          <Button onClick={clearAllFilters} variant="outline" size="sm">
            Clear All
          </Button>
        )}
      </div>

      {activeFilters.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {activeFilters.map((filter, index) => (
            <Badge key={index} variant="secondary" className="gap-1">
              {filter.label}
              <Button
                variant="ghost"
                size="sm"
                className="h-auto p-0 hover:bg-transparent"
                onClick={() => removeFilter(index)}
              >
                <X className="h-3 w-3" />
              </Button>
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
};

export default PlantFilters;
