
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { Trash2 } from "lucide-react";
import { Plant } from "@/types";
import { useEnhancedGardenStore } from "@/store/useEnhancedGardenStore";

interface PlantDeleteDialogProps {
  plant: Plant;
  onActionsMenuClose: () => void;
}

const PlantDeleteDialog = ({ plant, onActionsMenuClose }: PlantDeleteDialogProps) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const { deletePlant } = useEnhancedGardenStore();

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log("Delete plant clicked for:", plant.plant_name);
    setShowDeleteDialog(true);
  };

  const handleDelete = async () => {
    console.log("Confirming delete for plant:", plant.plant_name);
    setIsDeleting(true);
    try {
      await deletePlant(plant.id);
      console.log(`Plant deleted: ${plant.plant_name} has been removed from your garden`);
      setShowDeleteDialog(false);
      onActionsMenuClose();
    } catch (error) {
      console.error("Error deleting plant:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  if (!plant) {
    console.error("PlantDeleteDialog - No plant provided");
    return null;
  }

  return (
    <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-start text-left h-auto p-3 text-red-600 hover:text-red-700 hover:bg-red-50 transition-colors"
          onClick={handleDeleteClick}
        >
          <Trash2 className="h-4 w-4 mr-3" />
          <span className="text-sm">Delete Plant</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-white z-[10000] max-w-md">
        <DialogHeader>
          <DialogTitle>Delete Plant</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete "{plant.plant_name}"? All data associated with this plant will be removed from your garden. This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={handleDelete} disabled={isDeleting}>
            {isDeleting ? "Deleting..." : "Delete Plant"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default PlantDeleteDialog;
