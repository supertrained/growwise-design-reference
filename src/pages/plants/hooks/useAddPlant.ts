
import { useEffect, useCallback } from "react";
import { useEnhancedGardenStore } from "@/store/useEnhancedGardenStore";
import { useNavigation } from "@/context/NavigationContext";
import { useAddPlantState } from "./useAddPlantState";
import { useAddPlantSearch } from "./useAddPlantSearch";
import { useAddPlantNavigation } from "./useAddPlantNavigation";
import { useAddPlantActions } from "./useAddPlantActions";
import type { TempNote } from "@/types/tempNote";

export const useAddPlant = () => {
  const { spaces } = useEnhancedGardenStore();
  const { clearPreSelectedSpace, clearSourcePage } = useNavigation();

  const {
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
  } = useAddPlantState();

  const { navigate, handleAddAnother, handleBack } = useAddPlantNavigation({
    setSearchQuery,
    setSearchResults,
    setSelectedPlant,
    setCurrentPage,
    setHasMoreResults,
    setStep,
    setIsSpaceLocked,
    setCreatedPlantId,
  });

  const { handleSearch, handleLoadMore, handleSelectPlant, handlePageChange } = useAddPlantSearch({
    searchQuery,
    currentPage,
    filters,
    setCurrentPage,
    setSearchResults,
    setHasMoreResults,
    setLastPage,
    setTotal,
    setIsLoading,
    setSelectedPlant,
    setStep,
  });

  const { handleCreatePlant, handleProceedToConfiguration } = useAddPlantActions({
    selectedPlant,
    selectedSpaceId,
    maturityStage,
    plantingDate,
    notes,
    setStep,
    setCreatedPlantId,
    navigate,
  });

  // Note handlers for multi-note support
  const handleAddNote = useCallback((content: string) => {
    const newNote: TempNote = {
      id: crypto.randomUUID(),
      content,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setNotes(prev => [newNote, ...prev]);
  }, [setNotes]);

  const handleUpdateNote = useCallback((id: string, content: string) => {
    setNotes(prev => prev.map(note => 
      note.id === id 
        ? { ...note, content, updated_at: new Date().toISOString() }
        : note
    ));
  }, [setNotes]);

  const handleDeleteNote = useCallback((id: string) => {
    setNotes(prev => prev.filter(note => note.id !== id));
  }, [setNotes]);

  // Cleanup navigation state when component unmounts (user navigates away)
  useEffect(() => {
    return () => {
      // Only clear if not completing the flow successfully
      const sourcePage = new URLSearchParams(window.location.search).get('source');
      if (!sourcePage || !sourcePage.includes('/spaces/')) {
        clearPreSelectedSpace();
        clearSourcePage();
      }
    };
  }, [clearPreSelectedSpace, clearSourcePage]);

  return {
    step,
    setStep,
    searchQuery,
    setSearchQuery,
    searchResults,
    selectedPlant,
    maturityStage,
    setMaturityStage,
    selectedSpaceId,
    setSelectedSpaceId,
    plantingDate,
    setPlantingDate,
    notes,
    handleAddNote,
    handleUpdateNote,
    handleDeleteNote,
    isLoading,
    isSpaceLocked,
    hasMoreResults,
    currentPage,
    lastPage,
    total,
    perPage,
    spaces,
    createdPlantId,
    filters,
    setFilters,
    navigate,
    handleSearch,
    handleLoadMore,
    handleSelectPlant,
    handlePageChange,
    handleCreatePlant,
    handleAddAnother,
    handleBack: (currentStep?: number) => handleBack(currentStep || step, selectedPlant),
    handleProceedToConfiguration,
  };
};

