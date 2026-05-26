
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trash2 } from "lucide-react";
import { PlantingSpace } from "@/types";
import { useState } from "react";
import { useDeleteSpace } from "@/hooks/useDeleteSpace";

interface EditSpaceHeaderProps {
  currentSpace: PlantingSpace | null;
}

const EditSpaceHeader = ({ currentSpace }: EditSpaceHeaderProps) => {
  const [confirmationText, setConfirmationText] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { isDeleting, handleDeleteSpace } = useDeleteSpace();

  if (!currentSpace) return null;

  const handleDialogChange = (open: boolean) => {
    setIsDialogOpen(open);
    if (!open) {
      // Reset confirmation text when dialog closes
      setConfirmationText("");
    }
  };

  const isDeleteEnabled = confirmationText.toLowerCase() === "delete";

  const handleDelete = () => {
    if (isDeleteEnabled && currentSpace) {
      handleDeleteSpace(currentSpace);
      setConfirmationText("");
      setIsDialogOpen(false);
    }
  };

  return (
    <div className="mb-6 flex justify-center">
      <AlertDialog open={isDialogOpen} onOpenChange={handleDialogChange}>
        <AlertDialogTrigger asChild>
          <Button variant="destructive" size="sm" className="gap-2" disabled={isDeleting}>
            <Trash2 className="h-4 w-4" />
            {isDeleting ? "Deleting..." : "Delete Space"}
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Space</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{currentSpace.name}"? This will also delete all plants in this space. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          
          <div className="py-4">
            <Label htmlFor="confirmation-input" className="text-sm font-medium text-red-600">
              Type "delete" to confirm:
            </Label>
            <Input
              id="confirmation-input"
              type="text"
              value={confirmationText}
              onChange={(e) => setConfirmationText(e.target.value)}
              placeholder="delete"
              className="mt-2 border-red-200 focus:border-red-400 focus:ring-red-400"
              disabled={isDeleting}
              autoComplete="off"
            />
          </div>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={isDeleting || !isDeleteEnabled}
              className="bg-red-600 hover:bg-red-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              {isDeleting ? "Deleting..." : "Delete Space"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default EditSpaceHeader;
