import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Lightbulb, Sprout } from "lucide-react";

interface PlantSuggestionsSectionProps {
  onPlantClick: (name: string) => void;
}

const PlantSuggestionsSection = ({ onPlantClick }: PlantSuggestionsSectionProps) => {
  const suggestedPlants = [
    { name: "Basil", icon: "🌿" },
    { name: "Tomato", icon: "🍅" },
    { name: "Lavender", icon: "💜" },
    { name: "Mint", icon: "🌱" },
    { name: "Rosemary", icon: "🌿" },
    { name: "Parsley", icon: "🌿" }
  ];

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center gap-2">
        <Lightbulb className="h-5 w-5 text-primary" />
        <h3 className="font-semibold text-lg">Plant Suggestions</h3>
        <Badge variant="secondary" className="text-xs">
          Popular Choices
        </Badge>
      </div>
      
      <div className="bg-background/60 backdrop-blur-sm rounded-lg p-4 border border-border/40 shadow-sm">
        <p className="text-sm text-muted-foreground mb-3 text-center">
          Try searching for these popular garden plants
        </p>
        
        <div className="grid grid-cols-2 gap-2">
          {suggestedPlants.map((plant) => (
            <Button
              key={plant.name}
              variant="outline"
              size="sm"
              onClick={() => onPlantClick(plant.name)}
              className="h-auto p-3 justify-start gap-2 bg-card hover:bg-accent/50 border-border/50 hover:border-border transition-all duration-200 group"
            >
              <span className="text-lg group-hover:scale-110 transition-transform duration-200">
                {plant.icon}
              </span>
              <span className="font-medium text-sm">{plant.name}</span>
            </Button>
          ))}
        </div>
        
        <p className="text-xs text-muted-foreground text-center mt-3">
          Click any plant to search • Perfect for beginners
        </p>
      </div>
    </div>
  );
};

export default PlantSuggestionsSection;