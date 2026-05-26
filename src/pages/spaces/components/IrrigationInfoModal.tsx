import { ScrollableInfoModal } from "@/components/ui/scrollable-info-modal";
import { Hand, Sparkles, Droplets, CircleDot } from "lucide-react";

interface IrrigationInfoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const IrrigationInfoModal = ({ open, onOpenChange }: IrrigationInfoModalProps) => {
  return (
    <ScrollableInfoModal
      open={open}
      onOpenChange={onOpenChange}
      title="Irrigation Access"
      description="Your watering method affects plant health, water efficiency, and maintenance requirements."
    >
      <div className="space-y-3">
        <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
          <Hand className="h-5 w-5 text-amber-500 mt-0.5 shrink-0" />
          <div>
            <p className="font-medium">None (Manual)</p>
            <p className="text-sm text-muted-foreground">
              Hand watering with hose or watering can. More control over individual plant needs but requires more time and attention.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
          <Sparkles className="h-5 w-5 text-blue-500 mt-0.5 shrink-0" />
          <div>
            <p className="font-medium">Sprinkler</p>
            <p className="text-sm text-muted-foreground">
              Overhead watering system. Covers large areas efficiently but can wet foliage (may promote fungal diseases). Best for lawns and ground covers.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
          <Droplets className="h-5 w-5 text-emerald-500 mt-0.5 shrink-0" />
          <div>
            <p className="font-medium">Drip</p>
            <p className="text-sm text-muted-foreground">
              Targeted watering directly at soil level. Most water-efficient method, reduces disease, and delivers water right to roots. Ideal for vegetable gardens.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
          <CircleDot className="h-5 w-5 text-purple-500 mt-0.5 shrink-0" />
          <div>
            <p className="font-medium">Other</p>
            <p className="text-sm text-muted-foreground">
              Alternative systems like soaker hoses, self-watering containers, sub-irrigation, or misting systems for specific plant needs.
            </p>
          </div>
        </div>
      </div>

      <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
        <p className="text-sm">
          <strong>Pro tip:</strong> Drip irrigation with a timer saves the most water and time while keeping plants healthy.
        </p>
      </div>
    </ScrollableInfoModal>
  );
};

export default IrrigationInfoModal;
