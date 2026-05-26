import { ScrollableInfoModal } from "@/components/ui/scrollable-info-modal";
import { FlaskConical, Gauge, Building2, Beaker, Lightbulb } from "lucide-react";

interface SoilPHInfoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SoilPHInfoModal = ({ open, onOpenChange }: SoilPHInfoModalProps) => {
  return (
    <ScrollableInfoModal
      open={open}
      onOpenChange={onOpenChange}
      title="Soil pH Level"
      description="Soil pH affects how well plants can absorb nutrients. Most plants prefer slightly acidic to neutral soil (6.0-7.0)."
    >
      {/* pH Ranges */}
      <div className="space-y-3">
        <p className="font-medium text-sm">pH Ranges:</p>
        
        <div className="flex items-start gap-3 p-3 rounded-lg bg-red-50 border border-red-100 dark:bg-red-950/30 dark:border-red-900/50">
          <div className="text-red-600 dark:text-red-400 font-bold text-sm mt-0.5">{'<6.0'}</div>
          <div>
            <p className="font-medium text-red-700 dark:text-red-400">Acidic</p>
            <p className="text-sm text-red-600 dark:text-red-300/80">
              Preferred by blueberries, azaleas, rhododendrons, hydrangeas (blue flowers), and camellias.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 rounded-lg bg-green-50 border border-green-100 dark:bg-green-950/30 dark:border-green-900/50">
          <div className="text-green-600 dark:text-green-400 font-bold text-sm mt-0.5">6.0-7.0</div>
          <div>
            <p className="font-medium text-green-700 dark:text-green-400">Neutral</p>
            <p className="text-sm text-green-600 dark:text-green-300/80">
              Ideal for most vegetables, flowers, and lawn grasses. Nutrients are most available in this range.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 rounded-lg bg-blue-50 border border-blue-100 dark:bg-blue-950/30 dark:border-blue-900/50">
          <div className="text-blue-600 dark:text-blue-400 font-bold text-sm mt-0.5">{'>7.0'}</div>
          <div>
            <p className="font-medium text-blue-700 dark:text-blue-400">Alkaline</p>
            <p className="text-sm text-blue-600 dark:text-blue-300/80">
              Suitable for lavender, clematis, lilacs, and some herbs like thyme and oregano.
            </p>
          </div>
        </div>
      </div>

      {/* Testing Methods */}
      <div className="space-y-3">
        <p className="font-medium text-sm">How to Test Your Soil pH:</p>
        
        <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
          <FlaskConical className="h-5 w-5 text-primary mt-0.5 shrink-0" />
          <div>
            <p className="font-medium">Home Test Kit</p>
            <p className="text-sm text-muted-foreground">
              Affordable and quick (under $15). Mix soil with water and compare color to a chart. Available at garden centers.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
          <Gauge className="h-5 w-5 text-primary mt-0.5 shrink-0" />
          <div>
            <p className="font-medium">Digital pH Meter</p>
            <p className="text-sm text-muted-foreground">
              More accurate and reusable ($15-40). Insert probe into moist soil for a digital reading. Calibrate regularly.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
          <Building2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
          <div>
            <p className="font-medium">Lab Testing</p>
            <p className="text-sm text-muted-foreground">
              Most accurate option. Send a sample to your local extension office or soil lab. Also tests nutrients and organic matter.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
          <Beaker className="h-5 w-5 text-primary mt-0.5 shrink-0" />
          <div>
            <p className="font-medium">DIY Vinegar/Baking Soda Test</p>
            <p className="text-sm text-muted-foreground">
              Quick estimate: Add vinegar to soil—fizzing means alkaline. Add baking soda mixed with water—fizzing means acidic. No reaction suggests neutral.
            </p>
          </div>
        </div>
      </div>

      <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
        <div className="flex items-start gap-2">
          <Lightbulb className="h-4 w-4 text-primary mt-0.5 shrink-0" />
          <p className="text-sm">
            <strong>Testing Tips:</strong> Test multiple spots in your garden as pH can vary. Test annually, especially if you've been amending your soil.
          </p>
        </div>
      </div>
    </ScrollableInfoModal>
  );
};

export default SoilPHInfoModal;
