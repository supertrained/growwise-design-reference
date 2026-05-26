
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Settings } from "lucide-react";

interface ColumnSelectorProps {
  availableColumns: { key: string; label: string }[];
  visibleColumns: string[];
  onColumnToggle: (columnKey: string) => void;
}

const ColumnSelector = ({ availableColumns, visibleColumns, onColumnToggle }: ColumnSelectorProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button 
          variant="ghost" 
          size="sm" 
          className="w-auto h-8 px-2 opacity-60 hover:opacity-100 transition-opacity"
        >
          <Settings className="h-3 w-3 mr-1" />
          <span className="hidden sm:inline text-xs">Columns</span>
          <span className="sm:hidden text-xs">Cols</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-64" align="end" side="bottom">
        <div className="space-y-3">
          <h4 className="font-medium text-sm">Select Columns</h4>
          <div className="space-y-2 max-h-64 overflow-auto">
            {availableColumns.map(column => (
              <div key={column.key} className="flex items-center space-x-2">
                <Checkbox
                  id={column.key}
                  checked={visibleColumns.includes(column.key)}
                  onCheckedChange={() => onColumnToggle(column.key)}
                />
                <Label htmlFor={column.key} className="text-sm cursor-pointer">
                  {column.label}
                </Label>
              </div>
            ))}
          </div>
          <div className="flex gap-2 pt-2 border-t">
            <Button 
              size="sm" 
              variant="outline" 
              onClick={() => availableColumns.forEach(col => {
                if (!visibleColumns.includes(col.key)) onColumnToggle(col.key);
              })}
              className="flex-1"
            >
              Select All
            </Button>
            <Button 
              size="sm" 
              variant="outline" 
              onClick={() => visibleColumns.forEach(col => onColumnToggle(col))}
              className="flex-1"
            >
              Clear All
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default ColumnSelector;
