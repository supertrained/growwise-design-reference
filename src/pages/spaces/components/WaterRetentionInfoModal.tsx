import { ScrollableInfoModal } from "@/components/ui/scrollable-info-modal";
import { ArrowDown, Minus, Waves, Timer, Hand, Lightbulb } from "lucide-react";

interface WaterRetentionInfoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const WaterRetentionInfoModal = ({ open, onOpenChange }: WaterRetentionInfoModalProps) => {
  return (
    <ScrollableInfoModal
      open={open}
      onOpenChange={onOpenChange}
      title="Water Retention"
      description="How long water stays in your soil affects which plants thrive and how often you need to water."
    >
      {/* Retention Levels */}
      <div className="space-y-3">
        <p className="font-medium text-sm">Retention Levels:</p>
        
        <div className="flex items-start gap-3 p-3 rounded-lg bg-amber-50 border border-amber-100 dark:bg-amber-950/30 dark:border-amber-900/50">
          <ArrowDown className="h-5 w-5 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
          <div>
            <p className="font-medium text-amber-700 dark:text-amber-400">Drains Fast</p>
            <p className="text-sm text-amber-600 dark:text-amber-300/80">
              Water flows away quickly. Requires more frequent watering. Good for cacti, succulents, lavender, and Mediterranean herbs.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 rounded-lg bg-green-50 border border-green-100 dark:bg-green-950/30 dark:border-green-900/50">
          <Minus className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5 shrink-0" />
          <div>
            <p className="font-medium text-green-700 dark:text-green-400">Moderate</p>
            <p className="text-sm text-green-600 dark:text-green-300/80">
              Average drainage—water soaks in and drains at a steady rate. Suitable for most vegetables, flowers, and shrubs.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 rounded-lg bg-blue-50 border border-blue-100 dark:bg-blue-950/30 dark:border-blue-900/50">
          <Waves className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
          <div>
            <p className="font-medium text-blue-700 dark:text-blue-400">Stays Wet</p>
            <p className="text-sm text-blue-600 dark:text-blue-300/80">
              Water pools or sits for extended periods. Good for moisture-loving plants (ferns, hostas, willows) but may cause root rot in others.
            </p>
          </div>
        </div>
      </div>

      {/* Testing Methods */}
      <div className="space-y-3">
        <p className="font-medium text-sm">How to Test Your Soil Drainage:</p>
        
        <div className="p-3 rounded-lg bg-muted/50">
          <div className="flex items-start gap-3">
            <Timer className="h-5 w-5 text-primary mt-0.5 shrink-0" />
            <div>
              <p className="font-medium">Percolation Test</p>
              <ol className="text-sm text-muted-foreground mt-2 space-y-1 list-decimal list-inside">
                <li>Dig a hole about 12" wide and 12" deep</li>
                <li>Fill with water and let it drain completely</li>
                <li>Fill with water again and time how long it takes to drain</li>
              </ol>
              <div className="mt-3 text-sm space-y-1">
                <p><strong>Results:</strong></p>
                <p className="text-amber-600 dark:text-amber-400">• {'<'}10 minutes = Fast drainage</p>
                <p className="text-green-600 dark:text-green-400">• 10-30 minutes = Good/moderate drainage</p>
                <p className="text-blue-600 dark:text-blue-400">• 30-60 minutes = Slow drainage</p>
                <p className="text-red-600 dark:text-red-400">• {'>'}60 minutes = Poor drainage</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-3 rounded-lg bg-muted/50">
          <div className="flex items-start gap-3">
            <Hand className="h-5 w-5 text-primary mt-0.5 shrink-0" />
            <div>
              <p className="font-medium">Quick Squeeze Test</p>
              <ol className="text-sm text-muted-foreground mt-2 space-y-1 list-decimal list-inside">
                <li>Grab a handful of moist soil</li>
                <li>Squeeze it firmly in your hand</li>
                <li>Open your hand and observe:</li>
              </ol>
              <div className="mt-2 text-sm space-y-1">
                <p className="text-amber-600 dark:text-amber-400">• Falls apart = Sandy/fast draining</p>
                <p className="text-green-600 dark:text-green-400">• Crumbles gently = Loamy/moderate</p>
                <p className="text-blue-600 dark:text-blue-400">• Holds shape tightly = Clay/slow draining</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
        <div className="flex items-start gap-2">
          <Lightbulb className="h-4 w-4 text-primary mt-0.5 shrink-0" />
          <p className="text-sm">
            <strong>Improving drainage:</strong> Add compost, perlite, or sand to clay soil. Add compost or organic matter to sandy soil to help retain moisture.
          </p>
        </div>
      </div>
    </ScrollableInfoModal>
  );
};

export default WaterRetentionInfoModal;
