import { Card, CardContent } from "@/components/ui/card";
import PlantSearchResult from "./PlantSearchResult";
import PlantSearchPagination from "./PlantSearchPagination";
import type { TBPlant } from "@/services/hybridPlantService";

interface SearchResultsSectionProps {
  searchResults: TBPlant[];
  isLoading: boolean;
  onSelectPlant: (plant: TBPlant) => void;
  hasSearched: boolean;
  searchQuery: string;
  // Pagination props
  currentPage: number;
  lastPage: number;
  total: number;
  perPage: number;
  onPageChange: (page: number) => void;
}
const SearchResultsSection = ({
  searchResults,
  isLoading,
  onSelectPlant,
  hasSearched,
  searchQuery,
  currentPage,
  lastPage,
  total,
  perPage,
  onPageChange
}: SearchResultsSectionProps) => {
  console.log('🎨 [DEBUG] SearchResultsSection render:', {
    searchResultsLength: searchResults.length,
    hasSearched,
    searchQuery,
    isLoading,
    firstResult: searchResults[0]
  });

  if (searchResults.length > 0) {
    return <div className="space-y-4">{/* All Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {searchResults.map(plant => 
            <PlantSearchResult key={plant.plant_id} plant={plant} onSelect={onSelectPlant} />
          )}
        </div>
        
        {/* Pagination */}
        <PlantSearchPagination
          currentPage={currentPage}
          lastPage={lastPage}
          total={total}
          perPage={perPage}
          onPageChange={onPageChange}
          isLoading={isLoading}
        />
      </div>;
  }

  // Empty State
  if (hasSearched && searchQuery && !isLoading) {
    return <Card className="bg-muted/20 border-muted">
        <CardContent className="p-6 text-center">
          <div className="text-muted-foreground">
            No plants found for "{searchQuery}". Try searching for something else or use one of the suggested plants above.
          </div>
        </CardContent>
      </Card>;
  }
  return null;
};
export default SearchResultsSection;