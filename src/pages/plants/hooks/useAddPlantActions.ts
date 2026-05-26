import { useGarden } from "@/context/GardenContext";
import { useNavigation } from "@/context/NavigationContext";
import { useAuth } from "@/context/AuthContext";
import { useEnhancedGardenStore } from "@/store/useEnhancedGardenStore";
import { plantNotesService } from "@/services/plantNotesService";
import type { TempNote } from "@/types/tempNote";

interface UseAddPlantActionsProps {
  selectedPlant: any;
  selectedSpaceId: string;
  maturityStage: 'seed' | 'seedling' | 'young' | 'mature' | undefined;
  plantingDate: Date | undefined;
  notes: TempNote[];
  setStep: (step: number) => void;
  setCreatedPlantId: (id: string | null) => void;
  navigate: () => void;
}

export const useAddPlantActions = ({
  selectedPlant,
  selectedSpaceId,
  maturityStage,
  plantingDate,
  notes,
  setStep,
  setCreatedPlantId,
  navigate,
}: UseAddPlantActionsProps) => {
  const { addPlant } = useGarden();
  const { clearPreSelectedSpace, clearSourcePage } = useNavigation();
  const { user } = useAuth();
  const { removeFromWishlist } = useEnhancedGardenStore();

  const handleCreatePlant = async () => {
    if (!selectedPlant || !selectedSpaceId || !maturityStage || !plantingDate) {
      console.log("Missing information: Please fill in all required fields before continuing.");
      return;
    }

    if (!selectedPlant.common_name) {
      console.log("Invalid plant data: Plant name is missing. Please try selecting the plant again.");
      return;
    }

    if (!selectedPlant.plant_id) {
      console.log("Invalid plant data: Plant species reference is missing.");
      return;
    }

    try {

      const plantData = {
        plant_name: selectedPlant.common_name,
        scientific_name: selectedPlant.scientific_name,
        space_id: selectedSpaceId,
        api_plant_id: String(selectedPlant.plant_id),
        planting_date: plantingDate.toISOString().split('T')[0],
        maturity_stage: maturityStage,
        planting_stage: maturityStage,
        plant_data: null,
        notes: null, // Notes are now saved to plant_notes table
        is_pinned: false,
      };

      const createdPlant = await addPlant(plantData);
      setCreatedPlantId(createdPlant.id);

      // Save all notes to plant_notes table
      if (user?.id && notes.length > 0) {
        for (const note of notes) {
          try {
            await plantNotesService.addNote(user.id, createdPlant.id, note.content);
          } catch (error) {
            console.error('Error saving plant note:', error);
            // Don't fail plant creation if note fails
          }
        }
      }

      // Remove from wishlist if plant was added successfully
      if (user?.id && selectedPlant.plant_id) {
        try {
          await removeFromWishlist(user.id, selectedPlant.plant_id);
        } catch (error) {
          console.error('Error removing from wishlist:', error);
        }
      }
      
      console.log(`Plant added successfully! ${selectedPlant.common_name} has been added to your garden.`);

      clearPreSelectedSpace();
      clearSourcePage();
      
      setStep(4);
    } catch (error) {
      // Error handling
      
      let errorMessage = "There was an error adding your plant. Please try again.";
      if (error instanceof Error) {
        errorMessage = error.message;
      }
      
      console.error("Failed to add plant:", errorMessage);
    }
  };

  const handleProceedToConfiguration = () => {
    setStep(3);
  };

  return { handleCreatePlant, handleProceedToConfiguration };
};
