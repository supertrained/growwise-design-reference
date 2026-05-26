
import { Button } from "@/components/ui/button";
import { Edit } from "lucide-react";

interface EditActionProps {
  onEdit: () => void;
  onClose: () => void;
}

const EditAction = ({ onEdit, onClose }: EditActionProps) => {
  const handleEdit = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log("Edit clicked");
    onClose();
    onEdit();
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      className="w-full justify-start text-left h-auto p-3 hover:bg-gray-50 transition-colors"
      onClick={handleEdit}
    >
      <Edit className="h-4 w-4 mr-3" />
      <span className="text-sm">Edit Plant</span>
    </Button>
  );
};

export default EditAction;
