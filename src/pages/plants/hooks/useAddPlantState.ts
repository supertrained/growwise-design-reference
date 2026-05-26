
import { useState } from "react";
import { useNavigation } from "@/context/NavigationContext";
import { useLocation } from "react-router-dom";
import type { TBPlant } from "@/services/hybridPlantService";
import type { PlantFilters } from "@/types/plantFilters";
import type { TempNote } from "@/types/tempNote";

export const useAddPlantState = () => {
  const { getPreSelectedSpace, clearPreSelectedSpace } = useNavigation();
  const location = useLocation();
  const preSelectedSpace = getPreSelectedSpace();
  const preselectedPlant = location.state?.preselectedPlant as TBPlant | undefined;
  
  const [step, setStep] = useState(preselectedPlant ? 3 : 1); // Skip to step 3 (configuration) if plant is preselected
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<TBPlant[]>([]);
  const [selectedPlant, setSelectedPlant] = useState<TBPlant | null>(preselectedPlant || null);
  const [maturityStage, setMaturityStage] = useState<'seed' | 'seedling' | 'young' | 'mature' | undefined>(undefined);
  const [selectedSpaceId, setSelectedSpaceId] = useState(preSelectedSpace?.spaceId || "");
  const [plantingDate, setPlantingDate] = useState<Date | undefined>(undefined);
  const [notes, setNotes] = useState<TempNote[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSpaceLocked, setIsSpaceLocked] = useState(!!preSelectedSpace?.spaceId);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMoreResults, setHasMoreResults] = useState(false);
  // Add pagination state for proper pagination component
  const [lastPage, setLastPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [perPage] = useState(10); // Fixed to match service
  const [createdPlantId, setCreatedPlantId] = useState<string | null>(null);
  const [filters, setFilters] = useState<PlantFilters>({});
  return {
    step,
    setStep,
    searchQuery,
    setSearchQuery,
    searchResults,
    setSearchResults,
    selectedPlant,
    setSelectedPlant,
    maturityStage,
    setMaturityStage,
    selectedSpaceId,
    setSelectedSpaceId,
    plantingDate,
    setPlantingDate,
    notes,
    setNotes,
    isLoading,
    setIsLoading,
    isSpaceLocked,
    setIsSpaceLocked,
    currentPage,
    setCurrentPage,
    hasMoreResults,
    setHasMoreResults,
    lastPage,
    setLastPage,
    total,
    setTotal,
    perPage,
    createdPlantId,
    setCreatedPlantId,
    filters,
    setFilters,
  };
};
