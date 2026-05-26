import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Flower2, RefreshCw, X, Sparkles } from 'lucide-react';
import { PlantFilters } from '@/types/plantFilters';

interface FilterSuggestion {
  filters: PlantFilters;
  count: number;
  description: string;
}

interface EmptyPlantStateProps {
  title?: string;
  description?: string;
  onClearFilters?: () => void;
  onRefresh?: () => void;
  showActions?: boolean;
  suggestions?: FilterSuggestion[];
  onApplySuggestion?: (filters: PlantFilters) => void;
}

const EmptyPlantState = ({
  title = 'No plants found',
  description = 'Try adjusting your filters or search criteria to find more plants.',
  onClearFilters,
  onRefresh,
  showActions = true,
  suggestions = [],
  onApplySuggestion
}: EmptyPlantStateProps) => {
  return (
    <Card className="border-2 border-dashed bg-muted/20">
      <CardContent className="flex flex-col items-center justify-center py-12 px-6 text-center">
        <div className="w-20 h-20 rounded-full bg-muted/50 flex items-center justify-center mb-4">
          <Flower2 className="h-10 w-10 text-muted-foreground" />
        </div>
        
        <h3 className="text-xl md:text-2xl font-semibold leading-snug mb-2">
          {title}
        </h3>
        
        <p className="text-base leading-6 text-muted-foreground max-w-md mb-6">
          {description}
        </p>
        
        {/* Smart Filter Suggestions */}
        {suggestions && suggestions.length > 0 && onApplySuggestion && (
          <div className="w-full max-w-md mb-6 space-y-3">
            <div className="flex items-center gap-2 justify-center">
              <Sparkles className="h-4 w-4 text-primary" />
              <p className="text-sm font-medium">Try these filter combinations:</p>
            </div>
            <div className="space-y-2">
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => onApplySuggestion(suggestion.filters)}
                  className="w-full p-3 rounded-lg border border-border bg-card hover:bg-accent hover:border-primary transition-colors text-left"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm leading-5">{suggestion.description}</span>
                    <Badge variant="secondary" className="ml-2">
                      {suggestion.count} plant{suggestion.count !== 1 ? 's' : ''}
                    </Badge>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
        
        {showActions && (
          <div className="flex flex-col sm:flex-row gap-3">
            {onClearFilters && (
              <Button
                onClick={onClearFilters}
                variant="outline"
                size="lg"
                className="min-w-[140px]"
              >
                <X className="h-4 w-4 mr-2" />
                Clear Filters
              </Button>
            )}
            
            {onRefresh && (
              <Button
                onClick={onRefresh}
                variant="default"
                size="lg"
                className="min-w-[140px]"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Try Again
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default EmptyPlantState;
