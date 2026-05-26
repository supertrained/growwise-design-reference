
import { useNavigate } from "react-router-dom";
import SpaceCard from "@/components/dashboard/SpaceCard";
import { Pin, Sparkles } from "lucide-react";
import { PlantingSpace, Plant } from "@/types";

interface PinnedSpacesSectionProps {
  pinnedSpaces: PlantingSpace[];
  getPlantCountForSpace: (spaceId: string) => number;
  plants: Plant[];
}

const PinnedSpacesSection = ({ 
  pinnedSpaces, 
  getPlantCountForSpace, 
  plants
}: PinnedSpacesSectionProps) => {
  const navigate = useNavigate();

  const getPlantsForSpace = (spaceId: string): Plant[] => {
    return plants.filter(plant => plant.space_id === spaceId);
  };

  if (pinnedSpaces.length === 0) return null;

  console.log("PinnedSpacesSection - Rendering pinned spaces:", pinnedSpaces.length);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center">
            <Pin className="h-5 w-5 text-emerald-600" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-xl font-bold text-gray-900">Pinned Spaces</h2>
              <Sparkles className="h-4 w-4 text-amber-500" />
            </div>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pinnedSpaces.map((space) => (
          <SpaceCard
            key={space.id}
            space={space}
            plantCount={getPlantCountForSpace(space.id)}
            plants={getPlantsForSpace(space.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default PinnedSpacesSection;
