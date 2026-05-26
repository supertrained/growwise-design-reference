
import { useNavigate } from "react-router-dom";
import { useNavigation } from "@/context/NavigationContext";
import type { TBPlant } from "@/services/hybridPlantService";

interface UseAddPlantNavigationProps {
  setSearchQuery: (query: string) => void;
  setSearchResults: (results: TBPlant[]) => void;
  setSelectedPlant: (plant: TBPlant | null) => void;
  setCurrentPage: (page: number) => void;
  setHasMoreResults: (hasMore: boolean) => void;
  setStep: (step: number) => void;
  setIsSpaceLocked: (locked: boolean) => void;
  setCreatedPlantId: (id: string | null) => void;
}

export const useAddPlantNavigation = ({
  setSearchQuery,
  setSearchResults,
  setSelectedPlant,
  setCurrentPage,
  setHasMoreResults,
  setStep,
  setIsSpaceLocked,
  setCreatedPlantId,
}: UseAddPlantNavigationProps) => {
  const navigate = useNavigate();
  const { clearPreSelectedSpace, clearSourcePage, getSourcePage } = useNavigation();

  const handleNavigate = () => {
    navigate('/plants');
  };

  const handleAddAnother = () => {
    setSearchQuery("");
    setSearchResults([]);
    setSelectedPlant(null);
    setCurrentPage(1);
    setHasMoreResults(false);
    setCreatedPlantId(null);
    setStep(1);
    const sourcePage = getSourcePage();
    if (!sourcePage || !sourcePage.includes('/spaces/')) {
      clearPreSelectedSpace();
      clearSourcePage();
      setIsSpaceLocked(false);
    }
  };

  const handleBack = (currentStep: number, selectedPlant: TBPlant | null) => {
    if (currentStep === 3) {
      // From Configuration, navigate back to library detail page
      const plantId = selectedPlant?.plant_id;
      if (plantId) {
        navigate(`/plants/library/${plantId}`);
      } else {
        // Fallback to search if no plant ID
        setStep(1);
        setSelectedPlant(null);
      }
    } else {
      // Default: back to search
      setStep(1);
      setSelectedPlant(null);
    }
  };

  return {
    navigate: handleNavigate,
    handleAddAnother,
    handleBack,
  };
};
