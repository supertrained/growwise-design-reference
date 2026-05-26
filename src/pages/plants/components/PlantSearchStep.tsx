import { useState } from "react";
import PlantSearchInput from "./PlantSearchInput";
import SearchResultsSection from "./SearchResultsSection";
import type { TBPlant } from "@/services/hybridPlantService";
import type { PlantFilters } from "@/types/plantFilters";

interface PlantSearchStepProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  searchResults: TBPlant[];
  isLoading: boolean;
  filters: PlantFilters;
  setFilters: (filters: PlantFilters) => void;
  onSearch: (directQuery?: string, newFilters?: PlantFilters) => void;
  onSelectPlant: (plant: TBPlant) => void;
  // Pagination props
  currentPage: number;
  lastPage: number;
  total: number;
  perPage: number;
  onPageChange: (page: number) => void;
}
const PlantSearchStep = ({
  searchQuery,
  setSearchQuery,
  searchResults,
  isLoading,
  filters,
  setFilters,
  onSearch,
  onSelectPlant,
  currentPage,
  lastPage,
  total,
  perPage,
  onPageChange
}: PlantSearchStepProps) => {
  const [hasSearched, setHasSearched] = useState(false);

  return <div className="space-y-6">
      {/* Search Section */}
      <div className="space-y-4">
        <div className="text-center space-y-2">
          <h3 className="text-xl font-semibold">Have a specific plant in mind?</h3>
          
        </div>
        <PlantSearchInput 
          searchQuery={searchQuery} 
          setSearchQuery={setSearchQuery} 
          isLoading={isLoading} 
          onSearch={onSearch} 
          hasSearched={hasSearched} 
          setHasSearched={setHasSearched} 
          filters={filters}
          hasActiveFilters={false}
        />
      </div>
      
      {/* Search Results Section */}
      {hasSearched && <div className="border-t pt-6">
          <SearchResultsSection 
            searchResults={searchResults}
            isLoading={isLoading}
            onSelectPlant={onSelectPlant}
            hasSearched={hasSearched}
            searchQuery={searchQuery}
            currentPage={currentPage}
            lastPage={lastPage}
            total={total}
            perPage={perPage}
            onPageChange={onPageChange}
          />
        </div>}
    </div>;
};
export default PlantSearchStep;