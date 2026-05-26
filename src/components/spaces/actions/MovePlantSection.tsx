
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Move, ArrowRight, Home, Sun, Plus, ChevronDown, ChevronUp } from "lucide-react";
import { Plant, PlantingSpace } from "@/types";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

interface MovePlantSectionProps {
  plant: Plant;
  availableSpaces: PlantingSpace[];
  currentSpaceId: string;
  isMoving: boolean;
  onMoveClick: (targetSpaceId: string) => void;
}

const MovePlantSection = ({ 
  plant, 
  availableSpaces, 
  currentSpaceId, 
  isMoving, 
  onMoveClick 
}: MovePlantSectionProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const otherSpaces = availableSpaces.filter(space => space.id !== currentSpaceId);

  const handleMoveClick = (e: React.MouseEvent, targetSpaceId: string) => {
    e.preventDefault();
    e.stopPropagation();
    console.log("Move plant clicked - Target space:", targetSpaceId);
    onMoveClick(targetSpaceId);
  };

  const handleToggleExpanded = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsExpanded(!isExpanded);
  };

  return (
    <>
      <div className="border-t mt-1 pt-3">
        <Collapsible open={isExpanded} onOpenChange={setIsExpanded}>
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-between text-left h-auto p-3 hover:bg-gray-50 transition-colors"
              onClick={handleToggleExpanded}
              disabled={isMoving}
            >
              <div className="flex items-center">
                <Move className="h-4 w-4 mr-3" />
                <span className="text-sm">Move Plant To</span>
                {otherSpaces.length > 0 && (
                  <span className="ml-2 text-sm text-gray-500">
                    ({otherSpaces.length} spaces)
                  </span>
                )}
              </div>
              {otherSpaces.length > 0 ? (
                isExpanded ? (
                  <ChevronUp className="h-4 w-4 text-gray-400" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-gray-400" />
                )
              ) : (
                <Plus className="h-4 w-4 text-gray-400" />
              )}
            </Button>
          </CollapsibleTrigger>
          
          <CollapsibleContent className="space-y-1">
            {otherSpaces.length > 0 ? (
              otherSpaces.map((space) => (
                <Button
                  key={space.id}
                  variant="ghost"
                  size="sm"
                  className="w-full justify-between text-left h-auto p-3 pl-6 hover:bg-gray-50 transition-colors"
                  onClick={(e) => handleMoveClick(e, space.id)}
                  disabled={isMoving}
                >
                  <div className="flex items-center">
                    {space.is_indoor ? (
                      <Home className="h-4 w-4 mr-3 text-blue-500" />
                    ) : (
                      <Sun className="h-4 w-4 mr-3 text-emerald-500" />
                    )}
                    <div>
                      <div className="text-sm font-medium">{space.name}</div>
                       <div className="text-sm text-gray-500">
                        {space.is_indoor ? "Indoor" : "Outdoor"}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gray-400" />
                </Button>
              ))
            ) : (
              <div className="px-3 py-3 pl-6 text-center">
                <div className="flex flex-col items-center space-y-2">
                  <div className="text-sm text-gray-500">
                    Create another space to move plants between locations
                  </div>
                </div>
              </div>
            )}
          </CollapsibleContent>
        </Collapsible>
      </div>
    </>
  );
};

export default MovePlantSection;
