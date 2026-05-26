import { useState, useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import { hybridPlantService } from '@/services/hybridPlantService';
import { PlantFilters } from '@/types/plantFilters';
import { Loader2 } from 'lucide-react';

interface PlantFilterCountsProps {
  filterType: 'plant_category' | 'watering' | 'light_tolerable';
  filterValue: string;
  currentFilters: PlantFilters;
}

export const PlantFilterCounts = ({ filterType, filterValue, currentFilters }: PlantFilterCountsProps) => {
  const [count, setCount] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchCount = async () => {
      setIsLoading(true);
      try {
        // Create a filter object with this specific filter applied
        const testFilters: PlantFilters = {
          ...currentFilters,
          [filterType]: filterValue
        };
        
        const plantCount = await hybridPlantService.getFilteredPlantCount(testFilters);
        setCount(plantCount);
      } catch (error) {
        console.error('Failed to fetch filter count:', error);
        setCount(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCount();
  }, [filterType, filterValue, currentFilters]);

  if (isLoading) {
    return (
      <Badge variant="outline" className="ml-auto bg-muted/50">
        <Loader2 className="h-3 w-3 animate-spin" />
      </Badge>
    );
  }

  if (count === null) return null;

  return (
    <Badge 
      variant="secondary" 
      className={`ml-auto ${count === 0 ? 'bg-destructive/10 text-destructive' : 'bg-primary/10 text-primary'}`}
    >
      {count}
    </Badge>
  );
};
