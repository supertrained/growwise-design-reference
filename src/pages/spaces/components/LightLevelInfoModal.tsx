import { ScrollableInfoModal } from "@/components/ui/scrollable-info-modal";
import { Sun, Moon, CloudSun, Sunrise, Sparkles } from "lucide-react";

interface LightLevelInfoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const lightLevels = [
  { level: 0, label: "Very Dark", icon: Moon, description: "No natural light; artificial light only. Windowless rooms or deep interiors.", examples: "ZZ Plant, Cast Iron Plant", bg: "bg-slate-100 dark:bg-slate-800/50", border: "border-slate-200 dark:border-slate-700", color: "text-slate-500" },
  { level: 1, label: "Dim", icon: CloudSun, description: "Low indirect light. Far from windows or north-facing rooms.", examples: "Pothos, Snake Plant, Peace Lily", bg: "bg-blue-50 dark:bg-blue-900/20", border: "border-blue-200 dark:border-blue-800", color: "text-blue-500" },
  { level: 2, label: "Moderate", icon: Sunrise, description: "Medium indirect light. Near windows but no direct sun.", examples: "Monstera, Philodendron, Spider Plant", bg: "bg-amber-50 dark:bg-amber-900/20", border: "border-amber-200 dark:border-amber-800", color: "text-amber-500" },
  { level: 3, label: "Bright", icon: Sun, description: "Bright indirect light. Close to windows with filtered sunlight.", examples: "Fiddle Leaf Fig, Bird of Paradise", bg: "bg-orange-50 dark:bg-orange-900/20", border: "border-orange-200 dark:border-orange-800", color: "text-orange-500" },
  { level: 4, label: "Very Bright", icon: Sparkles, description: "Direct sunlight for several hours daily. South-facing windows.", examples: "Succulents, Cacti, Herbs", bg: "bg-yellow-50 dark:bg-yellow-900/20", border: "border-yellow-200 dark:border-yellow-800", color: "text-yellow-500" },
];

const LightLevelInfoModal = ({ open, onOpenChange }: LightLevelInfoModalProps) => {
  return (
    <ScrollableInfoModal open={open} onOpenChange={onOpenChange} title="Light Level Guide" description="Estimate the natural light in your space" icon={<Sun className="h-5 w-5 text-primary" />}>
      <div className="space-y-2.5">
        {lightLevels.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.level} className={`flex gap-3 p-3 rounded-xl border ${item.bg} ${item.border}`}>
              <Icon className={`h-5 w-5 ${item.color} mt-0.5 shrink-0`} />
              <div className="min-w-0">
                <p className="font-medium text-sm">{item.level}. {item.label}</p>
                <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">{item.description}</p>
                <p className="text-xs text-muted-foreground/80 mt-1 italic">Examples: {item.examples}</p>
              </div>
            </div>
          );
        })}
      </div>
    </ScrollableInfoModal>
  );
};

export default LightLevelInfoModal;
