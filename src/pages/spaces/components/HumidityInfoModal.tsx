import { ScrollableInfoModal } from "@/components/ui/scrollable-info-modal";
import { Droplets, Home, Bath } from "lucide-react";

interface HumidityInfoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const HumidityInfoModal = ({ open, onOpenChange }: HumidityInfoModalProps) => {
  return (
    <ScrollableInfoModal
      open={open}
      onOpenChange={onOpenChange}
      title="Understanding Room Humidity"
      description="Humidity affects which plants thrive in a space"
      icon={<Droplets className="h-5 w-5 text-primary" />}
    >
      <div className="space-y-3">
        <div className="flex gap-3 p-3 bg-muted/50 rounded-xl">
          <Home className="h-5 w-5 text-muted-foreground mt-0.5 shrink-0" />
          <div>
            <p className="font-medium text-sm">Regular Rooms</p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Living rooms, bedrooms, offices. Typical indoor humidity (30-50%). Most common houseplants adapt well to these conditions.
            </p>
          </div>
        </div>

        <div className="flex gap-3 p-3 bg-primary/10 rounded-xl border border-primary/20">
          <Bath className="h-5 w-5 text-primary mt-0.5 shrink-0" />
          <div>
            <p className="font-medium text-sm text-primary">High Humidity Rooms</p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Bathrooms, kitchens, laundry rooms. Naturally humid (50-70%+). Perfect for tropical plants, ferns, orchids, and air plants.
            </p>
          </div>
        </div>

        <div className="p-3 bg-amber-50 dark:bg-amber-950/30 rounded-xl border border-amber-200 dark:border-amber-800">
          <p className="text-xs text-amber-800 dark:text-amber-200 leading-relaxed">
            <strong>Why it matters:</strong> Plants evolved for humid rainforests (like Calatheas and Ferns) struggle in dry rooms, while succulents can rot in humid bathrooms. Matching plants to humidity helps them thrive.
          </p>
        </div>
      </div>
    </ScrollableInfoModal>
  );
};

export default HumidityInfoModal;
