import { ScrollableInfoModal } from "@/components/ui/scrollable-info-modal";
import { Minus, TrendingUp, TrendingDown } from "lucide-react";

interface SlopeGradeInfoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SlopeGradeInfoModal = ({ open, onOpenChange }: SlopeGradeInfoModalProps) => {
  return (
    <ScrollableInfoModal
      open={open}
      onOpenChange={onOpenChange}
      title="Slope/Grade"
      description="The slope of your planting area affects water drainage and erosion. This helps us recommend appropriate plants and watering strategies."
    >
      <div className="space-y-3">
        <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
          <Minus className="h-5 w-5 text-primary mt-0.5 shrink-0" />
          <div>
            <p className="font-medium">Flat</p>
            <p className="text-sm text-muted-foreground">
              Level ground with even water distribution. Easiest to manage and suitable for most plants. Water soaks in evenly.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
          <TrendingUp className="h-5 w-5 text-amber-500 mt-0.5 shrink-0" />
          <div>
            <p className="font-medium">Gentle Slope</p>
            <p className="text-sm text-muted-foreground">
              Slight incline. Water runs off slowly, providing natural drainage. Good for most plants but may need mulching to prevent erosion.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
          <TrendingDown className="h-5 w-5 text-orange-500 mt-0.5 shrink-0" />
          <div>
            <p className="font-medium">Steep</p>
            <p className="text-sm text-muted-foreground">
              Significant incline. Water runs off quickly which may require terracing, retaining walls, or ground cover plants to prevent erosion.
            </p>
          </div>
        </div>
      </div>

      <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
        <p className="text-sm">
          <strong>Tip:</strong> Steep slopes benefit from deep-rooted plants that help stabilize the soil and prevent runoff.
        </p>
      </div>
    </ScrollableInfoModal>
  );
};

export default SlopeGradeInfoModal;
