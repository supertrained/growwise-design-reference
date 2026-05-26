import { Plus } from "lucide-react";
import AddModal from "../AddModal";

interface EnhancedAddButtonProps {
  modalOpen: boolean;
  setModalOpen: (open: boolean) => void;
}

const EnhancedAddButton = ({ modalOpen, setModalOpen }: EnhancedAddButtonProps) => {
  return <>
      {/* Add button with icon container - moved up independently */}
      <div className="p-2 rounded-xl -mt-6">
        <AddModal 
          open={modalOpen}
          onOpenChange={setModalOpen}
          trigger={
            <button 
              className="relative w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 hover:scale-105 active:scale-95 transition-all duration-200 before:absolute before:inset-0 before:rounded-full before:bg-gradient-to-br before:from-emerald-400/20 before:to-transparent before:p-[1px] after:absolute after:inset-[1px] after:rounded-full after:bg-gradient-to-br after:from-white/20 after:to-transparent after:opacity-60"
            >
              <Plus className="h-6 w-6 text-white relative z-10 drop-shadow-sm" />
            </button>
          } 
        />
      </div>
      
      {/* Add text positioned normally to align with other nav labels */}
      <span className="text-sm font-semibold text-emerald-600 -mt-2">Add</span>
    </>;
};
export default EnhancedAddButton;