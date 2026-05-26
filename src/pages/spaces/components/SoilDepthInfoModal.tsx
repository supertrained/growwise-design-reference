import { ScrollableInfoModal } from "@/components/ui/scrollable-info-modal";
import { Layers } from "lucide-react";

interface SoilDepthInfoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SoilDepthInfoModal = ({ open, onOpenChange }: SoilDepthInfoModalProps) => {
  return (
    <ScrollableInfoModal
      open={open}
      onOpenChange={onOpenChange}
      title="Soil Depth"
      description="Soil depth determines which plants can thrive in your space based on their root requirements."
    >
      <div className="space-y-3">
        <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
          <div className="flex flex-col items-center shrink-0">
            <Layers className="h-5 w-5 text-amber-500" />
            <div className="w-0.5 h-3 bg-amber-500 mt-1"></div>
          </div>
          <div>
            <p className="font-medium">Shallow ({'<'}6" / {'<'}15cm)</p>
            <p className="text-sm text-muted-foreground">
              Suitable for herbs (basil, thyme, cilantro), lettuce, spinach, radishes, and shallow-rooted annuals.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
          <div className="flex flex-col items-center shrink-0">
            <Layers className="h-5 w-5 text-emerald-500" />
            <div className="w-0.5 h-6 bg-emerald-500 mt-1"></div>
          </div>
          <div>
            <p className="font-medium">Medium (6-12" / 15-30cm)</p>
            <p className="text-sm text-muted-foreground">
              Good for most vegetables (peppers, beans, cucumbers), flowers, and small shrubs. The most versatile depth.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
          <div className="flex flex-col items-center shrink-0">
            <Layers className="h-5 w-5 text-blue-500" />
            <div className="w-0.5 h-10 bg-blue-500 mt-1"></div>
          </div>
          <div>
            <p className="font-medium">Deep ({'>'}12" / {'>'}30cm)</p>
            <p className="text-sm text-muted-foreground">
              Required for tomatoes, carrots, parsnips, potatoes, asparagus, and deep-rooted perennials. Essential for fruit trees.
            </p>
          </div>
        </div>
      </div>

      <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
        <p className="text-sm">
          <strong>How to measure:</strong> Use a ruler or stick and push it into the soil until you hit a hard layer (rock, hardpan, or very compacted soil). Measure the depth where roots can grow.
        </p>
      </div>
    </ScrollableInfoModal>
  );
};

export default SoilDepthInfoModal;
