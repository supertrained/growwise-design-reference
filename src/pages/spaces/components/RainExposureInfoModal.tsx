import { ScrollableInfoModal } from "@/components/ui/scrollable-info-modal";
import { Umbrella, CloudRain, Cloud } from "lucide-react";

interface RainExposureInfoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const RainExposureInfoModal = ({ open, onOpenChange }: RainExposureInfoModalProps) => {
  return (
    <ScrollableInfoModal
      open={open}
      onOpenChange={onOpenChange}
      title="Rain Exposure"
      description="How much natural rainfall reaches your planting area affects watering needs and plant selection."
    >
      <div className="space-y-3">
        <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
          <Umbrella className="h-5 w-5 text-gray-500 mt-0.5 shrink-0" />
          <div>
            <p className="font-medium">Protected</p>
            <p className="text-sm text-muted-foreground">
              Covered or shielded from rain (under eaves, covered patio, awning). Requires regular manual watering. Useful for rain-sensitive plants.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
          <Cloud className="h-5 w-5 text-blue-400 mt-0.5 shrink-0" />
          <div>
            <p className="font-medium">Partial</p>
            <p className="text-sm text-muted-foreground">
              Some rain reaches the area but not full exposure. Near buildings or under open tree canopy. Supplement with watering as needed.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
          <CloudRain className="h-5 w-5 text-blue-600 mt-0.5 shrink-0" />
          <div>
            <p className="font-medium">Full Exposure</p>
            <p className="text-sm text-muted-foreground">
              Completely open to rainfall. Natural watering is supplemented by rain. Great for most outdoor gardens but watch for overwatering in wet climates.
            </p>
          </div>
        </div>
      </div>

      <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
        <p className="text-sm">
          <strong>Consider:</strong> Even "protected" areas may need drainage if water runs off from roofs or nearby surfaces during heavy rain.
        </p>
      </div>
    </ScrollableInfoModal>
  );
};

export default RainExposureInfoModal;
