import React from "react";
import { ScrollableInfoModal } from "@/components/ui/scrollable-info-modal";
import { Sprout, Leaf, TreeDeciduous } from "lucide-react";

interface GrowthStageInfoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const stages = [
  {
    value: "seed",
    label: "Seed",
    icon: "🌱",
    description: "A plant that hasn't sprouted yet. Just planted or germinating underground.",
    bgClass: "bg-amber-50 dark:bg-amber-900/20",
    borderClass: "border-amber-200 dark:border-amber-800",
  },
  {
    value: "seedling",
    label: "Seedling",
    icon: <Sprout className="h-5 w-5 text-green-500" />,
    description: "A young plant that has just sprouted. Has its first leaves (cotyledons) and is very delicate.",
    bgClass: "bg-green-50 dark:bg-green-900/20",
    borderClass: "border-green-200 dark:border-green-800",
  },
  {
    value: "young",
    label: "Young Plant",
    icon: <Leaf className="h-5 w-5 text-emerald-500" />,
    description: "An established plant that is actively growing but hasn't reached full maturity. May not be producing flowers or fruit yet.",
    bgClass: "bg-emerald-50 dark:bg-emerald-900/20",
    borderClass: "border-emerald-200 dark:border-emerald-800",
  },
  {
    value: "mature",
    label: "Mature Plant",
    icon: <TreeDeciduous className="h-5 w-5 text-teal-600" />,
    description: "A fully grown plant that has reached its adult size. Capable of flowering, fruiting, or producing seeds.",
    bgClass: "bg-teal-50 dark:bg-teal-900/20",
    borderClass: "border-teal-200 dark:border-teal-800",
  },
];

const GrowthStageInfoModal = ({ open, onOpenChange }: GrowthStageInfoModalProps) => {
  return (
    <ScrollableInfoModal
      open={open}
      onOpenChange={onOpenChange}
      title="Understanding Growth Stages"
      description="Select the stage that best describes your plant's current development"
      icon={<Sprout className="h-5 w-5 text-primary" />}
    >
      <div className="space-y-3">
        {stages.map((stage) => (
          <div 
            key={stage.value}
            className={`flex items-start gap-3 p-3 rounded-xl border ${stage.bgClass} ${stage.borderClass}`}
          >
            <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-background border border-border">
              {typeof stage.icon === "string" ? (
                <span className="text-lg">{stage.icon}</span>
              ) : (
                stage.icon
              )}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-foreground">
                {stage.label}
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
                {stage.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </ScrollableInfoModal>
  );
};

export default GrowthStageInfoModal;
