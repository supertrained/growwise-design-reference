import { ScrollableInfoModal } from "@/components/ui/scrollable-info-modal";
import { Circle } from "lucide-react";

interface SoilTypeInfoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SoilTypeInfoModal = ({ open, onOpenChange }: SoilTypeInfoModalProps) => {
  const soilTypes = [
    {
      name: "Clay",
      description: "Heavy soil that holds water well but drains slowly. Rich in nutrients but can become compacted.",
      color: "text-amber-700"
    },
    {
      name: "Silt",
      description: "Fine particles that feel smooth. Fertile and holds moisture moderately. Prone to compaction when wet.",
      color: "text-stone-500"
    },
    {
      name: "Loam",
      description: "Ideal balance of sand, silt, and clay. Rich, well-draining, and easy to work with. Best for most plants.",
      color: "text-amber-600"
    },
    {
      name: "Sandy",
      description: "Light and drains quickly. Warms up fast in spring but may need more frequent watering and fertilizing.",
      color: "text-yellow-600"
    },
    {
      name: "Rocky",
      description: "Thin soil layer over rock. Limited root depth and water retention. Best for alpine or drought-tolerant plants.",
      color: "text-gray-500"
    },
    {
      name: "Raised Bed Mix",
      description: "Enriched blend designed for raised beds. Usually a mix of topsoil, compost, and amendments.",
      color: "text-emerald-600"
    },
    {
      name: "Potting Mix",
      description: "Container-specific blend with excellent drainage. Lightweight with added perlite or vermiculite.",
      color: "text-emerald-700"
    }
  ];

  return (
    <ScrollableInfoModal
      open={open}
      onOpenChange={onOpenChange}
      title="Soil Type"
      description="Different soil types have unique properties that affect water retention, drainage, and nutrient availability."
    >
      <div className="space-y-3">
        {soilTypes.map((soil) => (
          <div key={soil.name} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
            <Circle className={`h-4 w-4 ${soil.color} mt-0.5 shrink-0 fill-current`} />
            <div>
              <p className="font-medium">{soil.name}</p>
              <p className="text-sm text-muted-foreground">{soil.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
        <p className="text-sm">
          <strong>Tip:</strong> Not sure what soil type you have? Grab a handful of moist soil and squeeze it. Clay holds its shape, sandy soil falls apart, and loam crumbles gently.
        </p>
      </div>
    </ScrollableInfoModal>
  );
};

export default SoilTypeInfoModal;
