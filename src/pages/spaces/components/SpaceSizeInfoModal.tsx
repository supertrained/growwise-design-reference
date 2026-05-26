import { ScrollableInfoModal } from "@/components/ui/scrollable-info-modal";
import { Maximize, Grid3X3, Droplets, PencilRuler } from "lucide-react";

interface SpaceSizeInfoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SpaceSizeInfoModal = ({ open, onOpenChange }: SpaceSizeInfoModalProps) => {
  return (
    <ScrollableInfoModal
      open={open}
      onOpenChange={onOpenChange}
      title="Space Size"
      description="Knowing your space size helps us provide better plant recommendations and care guidance."
    >
      <div className="space-y-3">
        <p className="font-medium text-sm">Why it matters:</p>
        
        <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
          <Grid3X3 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
          <div>
            <p className="font-medium">Plant Quantities</p>
            <p className="text-sm text-muted-foreground">
              Helps recommend how many plants fit comfortably without overcrowding.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
          <Maximize className="h-5 w-5 text-primary mt-0.5 shrink-0" />
          <div>
            <p className="font-medium">Proper Spacing</p>
            <p className="text-sm text-muted-foreground">
              Ensures plants have room to grow, reducing competition for light and nutrients.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
          <Droplets className="h-5 w-5 text-primary mt-0.5 shrink-0" />
          <div>
            <p className="font-medium">Care Schedules</p>
            <p className="text-sm text-muted-foreground">
              Affects watering amounts and fertilizing schedules for the area.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
          <PencilRuler className="h-5 w-5 text-primary mt-0.5 shrink-0" />
          <div>
            <p className="font-medium">Custom Dimensions</p>
            <p className="text-sm text-muted-foreground">
              Choose "Custom" for precise measurements if your space doesn't match the presets.
            </p>
          </div>
        </div>
      </div>
    </ScrollableInfoModal>
  );
};

export default SpaceSizeInfoModal;
