import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Leaf, Building, ArrowRight, Sparkles } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useGardenToggle } from "@/context/GardenToggleContext";
interface AddModalProps {
  trigger?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}
const AddModal = ({
  trigger,
  open: controlledOpen,
  onOpenChange
}: AddModalProps) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startY, setStartY] = useState(0);
  const [isDismissing, setIsDismissing] = useState(false);
  const navigate = useNavigate();
  const sheetRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef(0);
  const dragThreshold = 100; // pixels to drag before closing

  // Use controlled open state if provided, otherwise use internal state
  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setOpen = onOpenChange || setInternalOpen;
  const handleNavigation = (path: string) => {
    setOpen(false);
    navigate(path);
  };
  const handleDragStart = (clientY: number) => {
    if (isDismissing) return; // Prevent dragging during dismissal
    setIsDragging(true);
    setStartY(clientY);
    dragStartRef.current = clientY;
    setDragY(0);
  };
  const handleDragMove = (clientY: number) => {
    if (!isDragging || isDismissing) return;
    const deltaY = clientY - startY;
    // Only allow downward dragging
    if (deltaY > 0) {
      setDragY(deltaY);
    }
  };
  const handleDragEnd = () => {
    if (!isDragging || isDismissing) return;
    setIsDragging(false);

    // Close if dragged more than threshold
    if (dragY > dragThreshold) {
      setIsDismissing(true);

      // Add a delay to ensure smooth dismissal animation
      setTimeout(() => {
        setOpen(false);
        setDragY(0);
        setIsDismissing(false);
      }, 200);
    } else {
      // Reset drag position with animation
      setDragY(0);
    }
  };

  // Touch event handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    e.preventDefault(); // Prevent unwanted behaviors
    const touch = e.touches[0];
    handleDragStart(touch.clientY);
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    e.preventDefault();
    const touch = e.touches[0];
    handleDragMove(touch.clientY);
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    e.preventDefault();
    handleDragEnd();
  };

  // Mouse event handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    handleDragStart(e.clientY);
    const handleMouseMove = (e: MouseEvent) => {
      handleDragMove(e.clientY);
    };
    const handleMouseUp = () => {
      handleDragEnd();
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  // Reset drag state when modal closes
  useEffect(() => {
    if (!open) {
      setDragY(0);
      setIsDragging(false);
      setIsDismissing(false);
    }
  }, [open]);


  // If no trigger is provided, don't render anything
  if (!trigger) {
    return null;
  }
  return <Sheet open={open && !isDismissing} onOpenChange={newOpen => {
    if (!isDismissing) {
      setOpen(newOpen);
    }
  }}>
      <SheetTrigger asChild>
        {trigger}
      </SheetTrigger>
      <SheetContent side="bottom" className="h-auto max-h-[80vh] rounded-t-3xl border-0 bg-white shadow-2xl p-0 z-[145]" style={{
      transform: `translateY(${dragY}px)`,
      transition: isDragging || isDismissing ? 'none' : 'transform 0.3s ease-out',
      opacity: Math.max(0.3, 1 - dragY / (dragThreshold * 2)),
      bottom: 'calc(80px + clamp(8px, calc(var(--safe-area-inset-bottom, 0px) + 8px), 72px))'
    }}>
        <div ref={sheetRef}>
          {/* Draggable header area */}
          <div className="px-6 pt-3 pb-1 cursor-grab active:cursor-grabbing select-none" onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd} onMouseDown={handleMouseDown}>
            {/* Drag handle */}
            <div className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto mb-4"></div>
          </div>
          
          <div className="space-y-6 px-6 pt-1 pb-6">
            {/* Add Plant Option */}
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-50 to-emerald-100 border-2 border-emerald-200 p-6 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg hover:border-emerald-300 active:scale-95" onClick={() => handleNavigation("/plants/add")}>
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ArrowRight className="h-5 w-5 text-emerald-600" />
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                    <Leaf className="h-7 w-7 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-emerald-400 rounded-full flex items-center justify-center shadow-sm">
                    <Sparkles className="h-3 w-3 text-white" />
                  </div>
                </div>
                
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-emerald-800 group-hover:text-emerald-900 transition-colors duration-300">
                    Add Plant
                  </h3>
                  <p className="text-emerald-600 text-sm mt-1 font-medium">
                    Add a new plant to track and care for
                  </p>
                </div>
              </div>
            </div>
            
            {/* Add Space Option */}
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-sky-50 to-sky-100 border-2 border-sky-200 p-6 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg hover:border-sky-300 active:scale-95" onClick={() => handleNavigation("/spaces/add")}>
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ArrowRight className="h-5 w-5 text-sky-600" />
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className="w-14 h-14 bg-gradient-to-br from-sky-500 to-sky-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                    <Building className="h-7 w-7 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-sky-400 rounded-full flex items-center justify-center shadow-sm">
                    <Sparkles className="h-3 w-3 text-white" />
                  </div>
                </div>
                
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-sky-800 group-hover:text-sky-900 transition-colors duration-300">
                    Add Space
                  </h3>
                  <p className="text-sky-600 text-sm mt-1 font-medium">
                    Create a new growing location or area
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          
          {/* Safe area padding for newer phones */}
          <div className="h-[env(safe-area-inset-bottom)]"></div>
        </div>
      </SheetContent>
    </Sheet>;
};
export default AddModal;