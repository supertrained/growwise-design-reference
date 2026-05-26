
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { EnhancedSelect, EnhancedSelectContent, EnhancedSelectItem, EnhancedSelectTrigger, EnhancedSelectValue } from '@/components/ui/enhanced-select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, Edit2, Save, X } from 'lucide-react';
import { format } from 'date-fns';

interface InlineEditFieldProps {
  label: string;
  value: string | Date;
  type: 'text' | 'textarea' | 'select' | 'date';
  options?: { value: string; label: string }[];
  onSave: (value: string) => Promise<void>;
  placeholder?: string;
  className?: string;
}

const InlineEditField = ({
  label,
  value,
  type,
  options,
  onSave,
  placeholder,
  className = ''
}: InlineEditFieldProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(value);
  const [isLoading, setIsLoading] = useState(false);
  const [optimisticValue, setOptimisticValue] = useState(value);

  const handleSave = async () => {
    setIsLoading(true);
    const saveValue = type === 'date' 
      ? (editValue as Date).toISOString().split('T')[0]
      : editValue as string;
    
    // Optimistic update
    setOptimisticValue(editValue);
    setIsEditing(false);
    
    try {
      await onSave(saveValue);
      console.log(`✅ Successfully saved ${label}:`, saveValue);
    } catch (error) {
      console.error(`❌ Failed to save ${label}:`, error);
      // Rollback on error
      setOptimisticValue(value);
      setEditValue(value);
      setIsEditing(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setEditValue(optimisticValue);
    setIsEditing(false);
  };

  const displayValue = (): string => {
    const currentValue = optimisticValue;
    if (type === 'date') {
      if (!currentValue) return 'Not set';
      const date = new Date(currentValue);
      return !isNaN(date.getTime()) ? format(date, 'MMM dd, yyyy') : 'Not set';
    }
    if (type === 'select' && options) {
      const option = options.find(opt => opt.value === currentValue);
      return option ? option.label : (currentValue as string) || 'Not set';
    }
    return (currentValue as string) || 'Not set';
  };

  if (!isEditing) {
    return (
      <div className={`flex items-center justify-between group ${className}`}>
        <div>
          <div className="text-sm text-gray-600 mb-1">{label}</div>
          <div className="text-gray-900">
            {displayValue()}
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsEditing(true)}
          className="opacity-60 hover:opacity-100 transition-opacity"
          disabled={isLoading}
        >
          <Edit2 className="h-4 w-4" />
        </Button>
      </div>
    );
  }

  return (
    <div className={`space-y-2 ${className}`}>
      <div className="text-sm text-gray-600">{label}</div>
      
      {type === 'text' && (
        <Input
          value={editValue as string}
          onChange={(e) => setEditValue(e.target.value)}
          placeholder={placeholder}
          className="w-full"
          disabled={isLoading}
        />
      )}
      
      {type === 'textarea' && (
        <Textarea
          value={editValue as string}
          onChange={(e) => setEditValue(e.target.value)}
          placeholder={placeholder}
          className="w-full min-h-[100px]"
          disabled={isLoading}
        />
      )}
      
      {type === 'select' && options && (
        <EnhancedSelect 
          value={editValue as string} 
          onValueChange={setEditValue}
          disabled={isLoading}
        >
          <EnhancedSelectTrigger>
            <EnhancedSelectValue placeholder="Select..." />
          </EnhancedSelectTrigger>
          <EnhancedSelectContent>
            {options.map(option => (
              <EnhancedSelectItem key={option.value} value={option.value}>
                {option.label}
              </EnhancedSelectItem>
            ))}
          </EnhancedSelectContent>
        </EnhancedSelect>
      )}
      
      {type === 'date' && (
        <Popover>
          <PopoverTrigger asChild>
            <Button 
              variant="outline" 
              className="w-full justify-start text-left font-normal"
              disabled={isLoading}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {editValue ? format(editValue as Date, 'PPP') : 'Pick a date'}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0">
            <Calendar
              mode="single"
              captionLayout="dropdown"
              fromYear={2000}
              toYear={new Date().getFullYear()}
              selected={editValue as Date}
              onSelect={(date) => date && setEditValue(date)}
              initialFocus
              disabled={isLoading}
            />
          </PopoverContent>
        </Popover>
      )}
      
      <div className="flex items-center gap-2">
        <Button
          size="sm"
          onClick={handleSave}
          disabled={isLoading}
        >
          <Save className="h-4 w-4 mr-1" />
          {isLoading ? 'Saving...' : 'Save'}
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleCancel}
          disabled={isLoading}
        >
          <X className="h-4 w-4 mr-1" />
          Cancel
        </Button>
      </div>
    </div>
  );
};

export default InlineEditField;
