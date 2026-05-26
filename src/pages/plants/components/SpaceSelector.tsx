
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { PlantingSpace } from "@/types";
import { useNavigation } from "@/context/NavigationContext";
import { Lock, Plus } from "lucide-react";

interface PlantSearchResult {
  id: string;
  common_name: string;
  scientific_name: string;
  difficulty: "easy" | "moderate" | "hard";
  image_url?: string;
  perenual_data?: any;
  plant_data?: any;
  preferences?: any;
}

interface SpaceSelectorProps {
  spaces: PlantingSpace[];
  selectedSpaceId: string;
  setSelectedSpaceId: (spaceId: string) => void;
  selectedPlant: PlantSearchResult | null;
  isSpaceLocked?: boolean;
}

const SpaceSelector = ({ 
  spaces, 
  selectedSpaceId, 
  setSelectedSpaceId, 
  selectedPlant,
  isSpaceLocked = false 
}: SpaceSelectorProps) => {
  const navigate = useNavigate();
  const { getPreSelectedSpace } = useNavigation();

  if (spaces.length === 0) {
    return (
      <Card className="border-dashed border-muted bg-muted/20">
        <CardContent className="p-6 text-center">
          <div className="space-y-3">
            <p className="text-muted-foreground">
              You need to create a space first to add plants.
            </p>
            <Button
              variant="outline"
              onClick={() => navigate("/spaces/add?source=add-plant")}
              className="bg-background hover:bg-accent"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create a Space
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // If space is locked, show only the pre-selected space
  if (isSpaceLocked) {
    const preSelectedSpace = getPreSelectedSpace();
    const selectedSpace = spaces.find(space => space.id === selectedSpaceId);
    
    if (selectedSpace && preSelectedSpace) {
      return (
        <Card className="bg-emerald-50 border-emerald-200">
          <CardContent className="p-4">
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Lock className="h-4 w-4 text-emerald-600" />
                <span className="font-medium text-emerald-800">
                  Adding to: {preSelectedSpace.spaceName}
                </span>
              </div>
              <div className="text-xs text-emerald-600">
                {selectedSpace.is_indoor ? "Indoor" : "Outdoor"} • {selectedSpace.light_type?.replace("_", " ")}
              </div>
            </div>
          </CardContent>
        </Card>
      );
    }
  }

  return (
    <div className="space-y-3">
      {spaces.map((space) => {
        const isSelected = selectedSpaceId === space.id;
        
        return (
          <Card
            key={space.id}
            className={`cursor-pointer transition-all duration-200 ${
              isSelected
                ? "border-emerald-500 bg-emerald-50 shadow-sm"
                : "border-border hover:border-muted-foreground/30 bg-background hover:bg-muted/50"
            }`}
            onClick={() => setSelectedSpaceId(space.id)}
          >
            <CardContent className="p-4">
              <div className="min-w-0">
                <div className="font-medium text-foreground">{space.name}</div>
                <div className="text-xs text-muted-foreground mt-1">
                  {space.is_indoor ? "Indoor" : "Outdoor"} • {space.light_type?.replace("_", " ")}
                  {space.soil_type && ` • ${space.soil_type}`}
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default SpaceSelector;
