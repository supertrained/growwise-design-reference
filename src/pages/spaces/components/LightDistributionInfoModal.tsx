import { ScrollableInfoModal } from "@/components/ui/scrollable-info-modal";
import { Sun, CloudSun, Snowflake, Lightbulb } from "lucide-react";

interface LightDistributionInfoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const LightDistributionInfoModal = ({ open, onOpenChange }: LightDistributionInfoModalProps) => {
  return (
    <ScrollableInfoModal
      open={open}
      onOpenChange={onOpenChange}
      title="Light Distribution"
      description="Light is the most important factor for plant success. Configure how many hours of different light types your space receives."
    >
      <div className="space-y-3">
        <p className="font-medium text-sm">Light Types:</p>
        
        <div className="flex items-start gap-3 p-3 rounded-lg bg-amber-50 border border-amber-100 dark:bg-amber-950/30 dark:border-amber-900/50">
          <Sun className="h-5 w-5 text-amber-500 mt-0.5 shrink-0" />
          <div>
            <p className="font-medium text-amber-700 dark:text-amber-400">Full Sun Hours</p>
            <p className="text-sm text-amber-600 dark:text-amber-300/80">
              Direct, unobstructed sunlight hitting the area. Essential for vegetables, flowering plants, and most fruits.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 rounded-lg bg-emerald-50 border border-emerald-100 dark:bg-emerald-950/30 dark:border-emerald-900/50">
          <CloudSun className="h-5 w-5 text-emerald-500 mt-0.5 shrink-0" />
          <div>
            <p className="font-medium text-emerald-700 dark:text-emerald-400">Filtered Light Hours</p>
            <p className="text-sm text-emerald-600 dark:text-emerald-300/80">
              Bright but indirect light filtered through tree canopy, shade cloth, or nearby structures. Great for ferns, hostas, and shade-loving plants.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <p className="font-medium text-sm">Seasonal Variation:</p>
        
        <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
          <Sun className="h-5 w-5 text-orange-500 mt-0.5 shrink-0" />
          <div>
            <p className="font-medium">Summer</p>
            <p className="text-sm text-muted-foreground">
              Longer days with the sun higher in the sky. Trees in full leaf may create more shade. Track light on the longest days.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
          <Snowflake className="h-5 w-5 text-blue-500 mt-0.5 shrink-0" />
          <div>
            <p className="font-medium">Winter</p>
            <p className="text-sm text-muted-foreground">
              Shorter days with the sun lower in the sky. Deciduous trees lose leaves, potentially allowing more light through. Shadows are longer.
            </p>
          </div>
        </div>
      </div>

      <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
        <div className="flex items-start gap-2">
          <Lightbulb className="h-4 w-4 text-primary mt-0.5 shrink-0" />
          <div className="text-sm">
            <p><strong>How to measure:</strong></p>
            <ul className="mt-1 space-y-1 list-disc list-inside">
              <li>Check your space every 2-3 hours during the day</li>
              <li>Note when it's in full sun vs. filtered shade</li>
              <li>Do this for both a summer and winter day if possible</li>
            </ul>
          </div>
        </div>
      </div>
    </ScrollableInfoModal>
  );
};

export default LightDistributionInfoModal;
