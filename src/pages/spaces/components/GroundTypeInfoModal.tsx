import { ScrollableInfoModal } from "@/components/ui/scrollable-info-modal";
import { Box, Layers, Mountain } from "lucide-react";

interface GroundTypeInfoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const GroundTypeInfoModal = ({ open, onOpenChange }: GroundTypeInfoModalProps) => {
  return (
    <ScrollableInfoModal
      open={open}
      onOpenChange={onOpenChange}
      title="Ground Type"
      description="The type of growing surface affects drainage, root space, and care requirements."
    >
      <div className="space-y-3">
        <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
          <Box className="h-5 w-5 text-primary mt-0.5 shrink-0" />
          <div>
            <p className="font-medium">Pot/Container</p>
            <p className="text-sm text-muted-foreground">
              A movable vessel for growing plants. Offers flexibility in placement and full control over soil quality. Best for balconies, patios, and indoor spaces.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
          <Layers className="h-5 w-5 text-primary mt-0.5 shrink-0" />
          <div>
            <p className="font-medium">Raised Bed</p>
            <p className="text-sm text-muted-foreground">
              An elevated growing area with defined borders. Provides better drainage, warmer soil, and easier access. Great for vegetables and flowers.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
          <Mountain className="h-5 w-5 text-primary mt-0.5 shrink-0" />
          <div>
            <p className="font-medium">In-Ground</p>
            <p className="text-sm text-muted-foreground">
              Direct planting in your native soil. Best for established gardens with good soil conditions. Requires understanding your soil type.
            </p>
          </div>
        </div>
      </div>
    </ScrollableInfoModal>
  );
};

export default GroundTypeInfoModal;
