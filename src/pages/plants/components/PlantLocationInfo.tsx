
import { Plant, PlantingSpace } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Home, TreePine, Move } from "lucide-react";

interface PlantLocationInfoProps {
  plant: Plant;
  spaces: PlantingSpace[];
  onQuickMove: (spaceId: string) => void;
}

const PlantLocationInfo = ({ plant, spaces, onQuickMove }: PlantLocationInfoProps) => {
  const getCurrentSpace = () => {
    return spaces.find(space => space.id === plant.space_id);
  };

  const getOtherSpaces = () => {
    return spaces.filter(space => space.id !== plant.space_id);
  };

  const currentSpace = getCurrentSpace();
  const otherSpaces = getOtherSpaces();

  if (!currentSpace) return null;

  return (
    <Card className="mt-6 overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-emerald-50 to-sky-50 border-b">
        <CardTitle className="text-lg md:text-xl font-semibold leading-snug flex items-center gap-2">
          {currentSpace.is_indoor ? (
            <Home className="h-5 w-5 text-emerald-600" />
          ) : (
            <TreePine className="h-5 w-5 text-sky-600" />
          )}
          Current Location
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <span className="text-sm font-medium text-muted-foreground">Space</span>
            <p className="text-base font-semibold text-foreground">{currentSpace.name}</p>
          </div>
          <div className="space-y-1">
            <span className="text-sm font-medium text-muted-foreground">Environment</span>
            <div className="flex items-center gap-2">
              {currentSpace.is_indoor ? (
                <Home className="h-4 w-4 text-emerald-600" />
              ) : (
                <TreePine className="h-4 w-4 text-sky-600" />
              )}
              <span className="text-base font-semibold text-foreground">
                {currentSpace.is_indoor ? "Indoor" : "Outdoor"}
              </span>
            </div>
          </div>
        </div>

        {otherSpaces.length > 0 && (
          <div className="mt-6 pt-6 border-t">
            <p className="text-sm font-medium text-muted-foreground mb-3">Quick move to:</p>
            <div className="flex flex-wrap gap-2">
              {otherSpaces.map((space) => (
                <Button
                  key={space.id}
                  variant="outline"
                  size="sm"
                  onClick={() => onQuickMove(space.id)}
                  className="hover:bg-gradient-to-r hover:from-emerald-50 hover:to-sky-50 hover:border-emerald-300 transition-all duration-200"
                >
                  {space.is_indoor ? (
                    <Home className="h-3 w-3 mr-2 text-emerald-600" />
                  ) : (
                    <TreePine className="h-3 w-3 mr-2 text-sky-600" />
                  )}
                  {space.name}
                </Button>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PlantLocationInfo;
