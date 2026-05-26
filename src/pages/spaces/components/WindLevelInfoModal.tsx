import { ScrollableInfoModal } from "@/components/ui/scrollable-info-modal";
import { Wind, Leaf, AlertTriangle, Shield } from "lucide-react";

interface WindLevelInfoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const WindLevelInfoModal = ({ open, onOpenChange }: WindLevelInfoModalProps) => {
  return (
    <ScrollableInfoModal open={open} onOpenChange={onOpenChange} title="Wind Level" description="Wind affects plant stability and water needs" icon={<Wind className="h-5 w-5 text-primary" />}>
      <div className="space-y-3">
        <div className="flex gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-200 dark:border-green-800">
          <Leaf className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5 shrink-0" />
          <div>
            <p className="font-medium text-sm">Low Wind</p>
            <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">Sheltered areas protected by buildings, fences, or hedges. Ideal for most plants.</p>
          </div>
        </div>
        <div className="flex gap-3 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl border border-amber-200 dark:border-amber-800">
          <Wind className="h-5 w-5 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
          <div>
            <p className="font-medium text-sm">Medium Wind</p>
            <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">Open areas with some protection. Most plants tolerate this. Stake tall plants.</p>
          </div>
        </div>
        <div className="flex gap-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-xl border border-red-200 dark:border-red-800">
          <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400 mt-0.5 shrink-0" />
          <div>
            <p className="font-medium text-sm">High Wind</p>
            <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">Exposed hilltops, coastal areas. Choose wind-resistant plants with flexible stems.</p>
          </div>
        </div>
        <div className="flex gap-3 p-3 bg-primary/10 rounded-xl border border-primary/20 mt-2">
          <Shield className="h-5 w-5 text-primary mt-0.5 shrink-0" />
          <div>
            <p className="font-medium text-sm">Wind Protection Tips</p>
            <ul className="text-xs text-muted-foreground mt-1.5 space-y-1 leading-relaxed">
              <li>• Plant windbreaks: hedges, shrubs, or grasses</li>
              <li>• Use stakes for tall plants</li>
              <li>• Mulch to reduce evaporation</li>
            </ul>
          </div>
        </div>
      </div>
    </ScrollableInfoModal>
  );
};

export default WindLevelInfoModal;
