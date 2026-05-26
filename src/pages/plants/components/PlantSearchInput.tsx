
import { useState, useEffect, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Loader2 } from "lucide-react";
import { debounce } from "@/components/profile/address-autocomplete/utils";

interface PlantSearchInputProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isLoading: boolean;
  onSearch: (directQuery?: string) => void;
  hasSearched: boolean;
  setHasSearched: (searched: boolean) => void;
  filters: any; // PlantFilters
  hasActiveFilters: boolean;
}

const PlantSearchInput = ({
  searchQuery,
  setSearchQuery,
  isLoading,
  onSearch,
  hasSearched,
  setHasSearched,
  filters,
  hasActiveFilters
}: PlantSearchInputProps) => {
  const [isClicked, setIsClicked] = useState(false);
  const [isAutoSearching, setIsAutoSearching] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);
  const debouncedSearchRef = useRef<ReturnType<typeof debounce> | null>(null);
  
  // Search is valid if we have 3+ characters OR if we have active filters (even with empty text)
  const isSearchValid = searchQuery.trim().length >= 3 || hasActiveFilters;
  const showHelperText = searchQuery.trim().length > 0 && searchQuery.trim().length < 3 && !hasActiveFilters && !hasSearched;

  // Initialize debounced search function once
  useEffect(() => {
    debouncedSearchRef.current = debounce((query: string) => {
      if (query.trim().length >= 3) {
        setIsAutoSearching(true);
        setHasSearched(true);
        onSearch(query);
        // Brief visual feedback then reset
        setTimeout(() => setIsAutoSearching(false), 200);
      } else if (query.trim().length === 0) {
        setHasSearched(false);
      }
    }, 500);
  }, [onSearch, setHasSearched]);

  // Auto-search effect - only depends on searchQuery
  useEffect(() => {
    if (debouncedSearchRef.current) {
      debouncedSearchRef.current(searchQuery);
    }
  }, [searchQuery]);

  const handleSearch = () => {
    if (isSearchValid && !isLoading) {
      setIsClicked(true);
      setHasSearched(true);
      onSearch();
      // Reset click animation after a short delay
      setTimeout(() => setIsClicked(false), 150);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && isSearchValid && !isLoading) {
      handleSearch();
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Input
            placeholder="Search plant library..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (e.target.value.trim().length === 0) {
                setHasSearched(false);
              }
            }}
            onKeyPress={handleKeyPress}
            className="h-12 text-base pr-4"
          />
        </div>
        <Button 
          size="lg"
          onClick={handleSearch}
          disabled={!isSearchValid || isLoading}
          className={`
            h-12 w-12 p-0 relative overflow-hidden
            ${isLoading || isAutoSearching
              ? 'bg-emerald-500 hover:bg-emerald-500 shadow-lg shadow-emerald-200/50 scale-105' 
              : 'bg-emerald-600 hover:bg-emerald-700'
            }
            ${isClicked ? 'scale-95' : ''}
            text-white disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed 
            transition-all duration-200 ease-out
            ${!isSearchValid || isLoading ? '' : 'hover:scale-105 hover:shadow-lg hover:shadow-emerald-200/30'}
          `}
          aria-label={isLoading ? "Searching..." : "Search for plants"}
        >
          <div className={`transition-all duration-300 ${isLoading || isAutoSearching ? 'opacity-0 scale-75' : 'opacity-100 scale-100'}`}>
            <Search className="h-5 w-5" />
          </div>
          <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${isLoading || isAutoSearching ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}>
            <Loader2 className="h-5 w-5 animate-spin" />
          </div>
          {(isLoading || isAutoSearching) && (
            <div className="absolute inset-0 bg-emerald-400/20 animate-pulse rounded-md" />
          )}
        </Button>
      </div>
      
      {/* Helper Text */}
      <div className={`transition-all duration-300 ease-in-out ${showHelperText ? 'opacity-100 max-h-6' : 'opacity-0 max-h-0'} overflow-hidden`}>
        <p className="text-sm text-muted-foreground">
          {hasActiveFilters 
            ? "You can search with filters only, or add text for more specific results."
            : isAutoSearching 
              ? "Searching as you type..."
              : "Start typing to search live, or press Enter to search manually."
          }
        </p>
      </div>
    </div>
  );
};

export default PlantSearchInput;
