
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { z } from "zod";
import AppLayout from "@/components/layout/AppLayout";
import { useEnhancedGardenStore } from "@/store/useEnhancedGardenStore";
import { Button } from "@/components/ui/button";
import { Plant } from "@/types";
import { ArrowLeft } from "lucide-react";
import PlantImageDisplaySection from "./components/PlantImageDisplaySection";
import PlantDetailsForm from "./components/PlantDetailsForm";
import PlantLocationInfo from "./components/PlantLocationInfo";
import { H1, Muted } from "@/components/ui/typography";

const editPlantSchema = z.object({
  plant_name: z.string().min(1, "Plant name is required"),
  scientific_name: z.string().min(1, "Scientific name is required"),
  maturity_stage: z.enum(["seed", "seedling", "young", "mature"]),
  planting_date: z.string().min(1, "Planting date is required"),
  space_id: z.string().min(1, "Space is required"),
});

type EditPlantFormData = z.infer<typeof editPlantSchema>;

const EditPlant = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { plants, spaces, updatePlant, deletePlant } = useEnhancedGardenStore();
  const [plant, setPlant] = useState<Plant | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (id && plants.length > 0) {
      const foundPlant = plants.find(p => p.id === id);
      if (foundPlant) {
        setPlant(foundPlant);
      } else {
        navigate("/plants");
      }
    }
  }, [id, plants, navigate]);

  const onSubmit = async (data: Partial<Plant>) => {
    if (!plant) return;

    try {
      // Create the updated plant object with proper field mapping
      const updatedPlant: Plant = {
        ...plant,
        ...data,
        // Ensure the display name gets updated if custom name was provided
        plant_name: data.custom_plant_name || plant.plant_name,
        scientific_name: data.custom_scientific_name || plant.scientific_name,
      };
      
      await updatePlant(updatedPlant);
      
      console.log("Plant updated: Your plant has been successfully updated.");
      
      navigate(`/plants/${plant.id}`);
    } catch (error) {
      console.error("Error updating plant:", error);
    }
  };

  const handleDelete = async () => {
    if (!plant) return;

    setIsDeleting(true);
    try {
      await deletePlant(plant.id);
      
      console.log("Plant deleted: Your plant has been successfully deleted.");
      
      navigate("/plants");
    } catch (error) {
      console.error("Error deleting plant:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleQuickMove = (spaceId: string) => {
    if (!plant) return;
    
    const updatedPlant: Plant = {
      ...plant,
      space_id: spaceId,
    };
    
    onSubmit(updatedPlant);
  };

  if (!plant) {
    return (
      <AppLayout title="Edit Plant" backgroundColor="bg-sky-50">
        <div className="max-w-lg mx-auto px-4 space-y-6 animate-pulse">
          {/* Header skeleton */}
          <div className="flex items-center gap-3 pt-2">
            <div className="h-14 w-14 bg-muted rounded-lg" />
            <div className="flex-1 space-y-2">
              <div className="h-6 bg-muted rounded w-3/4" />
              <div className="h-4 bg-muted rounded w-1/2" />
            </div>
          </div>
          {/* Image skeleton */}
          <div className="aspect-square bg-muted rounded-xl" />
          {/* Form skeleton */}
          <div className="space-y-4">
            <div className="h-12 bg-muted rounded" />
            <div className="h-12 bg-muted rounded" />
            <div className="h-12 bg-muted rounded" />
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout title="Edit Plant" backgroundColor="bg-sky-50">
      <div className="max-w-lg mx-auto px-4 space-y-6">
        <div className="flex items-center gap-3 pt-2">
          <Button
            variant="ghost"
            onClick={() => navigate(`/plants/${plant.id}`)}
            className="mr-4 h-14 w-14 rounded-lg bg-white/90 hover:bg-white border border-gray-200 hover:border-gray-300 transition-all duration-200 shadow-sm hover:shadow-md p-0"
          >
            <ArrowLeft className="h-6 w-6 text-gray-700" strokeWidth={2} />
          </Button>
          <div className="flex-1 min-w-0 h-14 flex flex-col justify-center">
            <H1 className="truncate font-semibold">Editing: {plant.plant_name}</H1>
            <Muted className="italic truncate text-sm">{plant.scientific_name}</Muted>
          </div>
        </div>


        <PlantImageDisplaySection plant={plant} />

        <PlantDetailsForm
          plant={plant}
          spaces={spaces}
          onSubmit={onSubmit}
          onCancel={() => navigate(`/plants/${plant.id}`)}
        />

        <PlantLocationInfo
          plant={plant}
          spaces={spaces}
          onQuickMove={handleQuickMove}
        />
      </div>
    </AppLayout>
  );
};

export default EditPlant;
