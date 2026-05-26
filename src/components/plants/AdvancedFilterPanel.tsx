
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { EnhancedSelect, EnhancedSelectContent, EnhancedSelectItem, EnhancedSelectTrigger, EnhancedSelectValue } from '@/components/ui/enhanced-select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FilterConfig } from '@/types/ui';
import { Filter, X, Plus } from 'lucide-react';
import ColumnSelector from './ColumnSelector';

interface AdvancedFilterPanelProps {
  activeFilters: FilterConfig[];
  onFiltersChange: (filters: FilterConfig[]) => void;
  availableFields: { value: string; label: string }[];
  // Column selector props
  showColumnSelector?: boolean;
  availableColumns?: { key: string; label: string }[];
  visibleColumns?: string[];
  onColumnToggle?: (columnKey: string) => void;
}

const OPERATORS: { value: FilterConfig['operator']; label: string }[] = [
  { value: 'contains', label: 'Contains' },
  { value: 'equals', label: 'Equals' },
  { value: 'not_equals', label: 'Does not equal' },
  { value: 'is_true', label: 'Is true' },
  { value: 'is_false', label: 'Is false' },
];

const AdvancedFilterPanel: React.FC<AdvancedFilterPanelProps> = ({
  activeFilters,
  onFiltersChange,
  availableFields,
  showColumnSelector = false,
  availableColumns = [],
  visibleColumns = [],
  onColumnToggle,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [newFilter, setNewFilter] = useState<{
    field: string;
    operator: FilterConfig['operator'];
    value: string;
    label: string;
  }>({
    field: '',
    operator: 'contains',
    value: '',
    label: '',
  });

  const addFilter = () => {
    if (newFilter.field && newFilter.operator && (newFilter.value || ['is_true', 'is_false'].includes(newFilter.operator))) {
      const fieldLabel = availableFields.find(f => f.value === newFilter.field)?.label || newFilter.field;
      const operatorLabel = OPERATORS.find(o => o.value === newFilter.operator)?.label || newFilter.operator;
      
      const filter: FilterConfig = {
        field: newFilter.field,
        operator: newFilter.operator,
        value: newFilter.value || '',
        label: `${fieldLabel} ${operatorLabel.toLowerCase()} ${newFilter.value || ''}`.trim(),
      };

      onFiltersChange([...activeFilters, filter]);
      setNewFilter({ field: '', operator: 'contains', value: '', label: '' });
    }
  };

  const removeFilter = (index: number) => {
    const updated = activeFilters.filter((_, i) => i !== index);
    onFiltersChange(updated);
  };

  const clearAllFilters = () => {
    onFiltersChange([]);
  };

  return (
    <div className="space-y-3">
      {/* Filter Controls Row */}
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        {/* Filter Actions */}
        <div className="flex flex-wrap gap-2 items-center">
          <Popover open={isOpen} onOpenChange={setIsOpen}>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Add Filter
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-4">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="field">Field</Label>
                    <EnhancedSelect
                      value={newFilter.field}
                      onValueChange={(value) => setNewFilter(prev => ({ ...prev, field: value }))}
                    >
                      <EnhancedSelectTrigger>
                        <EnhancedSelectValue placeholder="Select field" />
                      </EnhancedSelectTrigger>
                      <EnhancedSelectContent>
                        {availableFields.map((field) => (
                          <EnhancedSelectItem key={field.value} value={field.value}>
                            {field.label}
                          </EnhancedSelectItem>
                        ))}
                      </EnhancedSelectContent>
                    </EnhancedSelect>
                  </div>

                  <div>
                    <Label htmlFor="operator">Operator</Label>
                    <EnhancedSelect
                      value={newFilter.operator}
                      onValueChange={(value: FilterConfig['operator']) => setNewFilter(prev => ({ ...prev, operator: value }))}
                    >
                      <EnhancedSelectTrigger>
                        <EnhancedSelectValue />
                      </EnhancedSelectTrigger>
                      <EnhancedSelectContent>
                        {OPERATORS.map((op) => (
                          <EnhancedSelectItem key={op.value} value={op.value}>
                            {op.label}
                          </EnhancedSelectItem>
                        ))}
                      </EnhancedSelectContent>
                    </EnhancedSelect>
                  </div>
                </div>

                {!['is_true', 'is_false'].includes(newFilter.operator) && (
                  <div>
                    <Label htmlFor="value">Value</Label>
                    <Input
                      value={newFilter.value}
                      onChange={(e) => setNewFilter(prev => ({ ...prev, value: e.target.value }))}
                      placeholder="Enter value"
                    />
                  </div>
                )}

                <div className="flex gap-2">
                  <Button onClick={addFilter} size="sm" className="flex-1">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Filter
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setIsOpen(false)}
                    size="sm"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>

          {/* Column Selector - positioned next to Add Filter */}
          {showColumnSelector && availableColumns.length > 0 && onColumnToggle && (
            <ColumnSelector
              availableColumns={availableColumns}
              visibleColumns={visibleColumns}
              onColumnToggle={onColumnToggle}
            />
          )}

          {activeFilters.length > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={clearAllFilters}
              className="text-xs"
            >
              Clear all
            </Button>
          )}
        </div>
      </div>

      {/* Active Filters */}
      {activeFilters.length > 0 && (
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-sm font-medium text-muted-foreground">Active filters:</span>
          {activeFilters.map((filter, index) => (
            <Badge key={index} variant="secondary" className="flex items-center gap-1">
              {filter.label}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeFilter(index)}
                className="h-4 w-4 p-0 hover:bg-transparent"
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

export default AdvancedFilterPanel;
