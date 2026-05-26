
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Sprout } from "lucide-react";
import { PlantGroup } from "@/types/plantGrouping";
import { Plant, PlantingSpace } from "@/types";
import { useNavigate } from "react-router-dom";

interface GroupedPlantCardProps {
  plantGroup: PlantGroup;
  availableSpaces: PlantingSpace[];
  allPlants: Plant[];
}

const GroupedPlantCard = ({ plantGroup, availableSpaces }: GroupedPlantCardProps) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    // Navigate to the first plant in the group for now
    if (plantGroup.plants.length > 0) {
      navigate(`/plants/${plantGroup.plants[0].id}`);
    }
  };

  const getSpaceName = (spaceId: string) => {
    const space = availableSpaces.find(s => s.id === spaceId);
    return space?.name || 'Unknown Space';
  };

  const uniqueSpaces = [...new Set(plantGroup.plants.map(p => p.space_id))];

  return (
    <Card 
      className="group cursor-pointer transition-all duration-200 active:scale-[0.98] active:shadow-md border border-emerald-200 shadow-md hover:shadow-xl"
      onClick={handleCardClick}
    >
      <CardContent className="p-6 bg-background">
        <div className="flex items-start gap-4">
          {/* Plant Image */}
          <div className="flex-shrink-0">
            <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-gray-100">
              <img
                src={plantGroup.imageUrl}
                alt={plantGroup.plantName}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.currentTarget;
                  const currentSrc = target.src;
                  
                  // Try fallback sources in order
                  const representativePlant = plantGroup.plants[0];
                  const fallbackSources = [
                    representativePlant?.plant_library?.image_url,
                    representativePlant?.plant_data?.default_image?.regular_url,
                    representativePlant?.plant_data?.default_image?.medium_url,
                    'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=400&fit=crop&crop=center'
                  ].filter(Boolean);
                  
                  // Find next available fallback that hasn't been tried
                  const nextFallback = fallbackSources.find(src => src !== currentSrc);
                  
                  if (nextFallback) {
                    target.src = nextFallback;
                  }
                }}
              />
              {/* Quantity Badge */}
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-lg">
                {plantGroup.quantity}
              </div>
            </div>
          </div>

          {/* Plant Info */}
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-lg text-gray-900 truncate group-hover:text-emerald-700 transition-colors">
              {plantGroup.plantName}
            </h3>
            
            {plantGroup.scientificName && (
              <p className="text-sm text-gray-600 italic truncate">
                {plantGroup.scientificName}
              </p>
            )}

            {/* Quantity and Date Info */}
            <div className="mt-3 space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Sprout className="h-4 w-4" />
                <span>{plantGroup.quantity} plant{plantGroup.quantity > 1 ? 's' : ''}</span>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="h-4 w-4" />
                <span>
                  {plantGroup.quantity === 1 
                    ? new Date(plantGroup.earliestPlantingDate).toLocaleDateString()
                    : `${new Date(plantGroup.earliestPlantingDate).toLocaleDateString()} - ${new Date(plantGroup.latestPlantingDate).toLocaleDateString()}`
                  }
                </span>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="h-4 w-4" />
                <span className="truncate">
                  {uniqueSpaces.length === 1 
                    ? getSpaceName(uniqueSpaces[0])
                    : `${uniqueSpaces.length} spaces`
                  }
                </span>
              </div>
            </div>

            {/* Maturity Stages */}
            {plantGroup.maturityStages.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1">
                {plantGroup.maturityStages.slice(0, 2).map((stage, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {stage}
                  </Badge>
                ))}
                {plantGroup.maturityStages.length > 2 && (
                  <Badge variant="outline" className="text-xs">
                    +{plantGroup.maturityStages.length - 2}
                  </Badge>
                )}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default GroupedPlantCard;
