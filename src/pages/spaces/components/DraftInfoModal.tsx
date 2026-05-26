import { ScrollableInfoModal } from "@/components/ui/scrollable-info-modal";
import { Wind, CircleOff, Waves, CloudRain } from "lucide-react";

interface DraftInfoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const draftLevels = [
  { level: 0, label: "None", icon: CircleOff, description: "Still air with no noticeable drafts. May need occasional fan for circulation.", bg: "bg-slate-100 dark:bg-slate-800/50", border: "border-slate-200 dark:border-slate-700", color: "text-slate-500" },
  { level: 1, label: "Low", icon: Waves, description: "Minimal air movement. Distant vents or occasional door openings. Most plants do well.", bg: "bg-sky-50 dark:bg-sky-900/20", border: "border-sky-200 dark:border-sky-800", color: "text-sky-500" },
  { level: 2, label: "Medium", icon: Wind, description: "Noticeable airflow. Near vents, frequently opened windows, or high traffic areas.", bg: "bg-blue-50 dark:bg-blue-900/20", border: "border-blue-200 dark:border-blue-800", color: "text-blue-500" },
  { level: 3, label: "High", icon: CloudRain, description: "Strong or frequent drafts. Directly by HVAC vents, entryway doors, or open windows.", bg: "bg-indigo-50 dark:bg-indigo-900/20", border: "border-indigo-200 dark:border-indigo-800", color: "text-indigo-500" },
];

const DraftInfoModal = ({ open, onOpenChange }: DraftInfoModalProps) => {
  return (
    <ScrollableInfoModal open={open} onOpenChange={onOpenChange} title="Draft & Airflow Guide" description="Air movement affects plant health and watering needs" icon={<Wind className="h-5 w-5 text-primary" />}>
      <div className="space-y-2.5">
        {draftLevels.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.level} className={`flex gap-3 p-3 rounded-xl border ${item.bg} ${item.border}`}>
              <Icon className={`h-5 w-5 ${item.color} mt-0.5 shrink-0`} />
              <div className="min-w-0">
                <p className="font-medium text-sm">{item.level}. {item.label}</p>
                <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">{item.description}</p>
              </div>
            </div>
          );
        })}
        <div className="p-3 bg-amber-50 dark:bg-amber-950/30 rounded-xl border border-amber-200 dark:border-amber-800 mt-3">
          <p className="text-xs text-amber-800 dark:text-amber-200 leading-relaxed">
            <strong>Why it matters:</strong> Drafty spots dry out soil faster. Cold drafts can shock tropical plants like Calatheas and Ficus.
          </p>
        </div>
      </div>
    </ScrollableInfoModal>
  );
};

export default DraftInfoModal;
