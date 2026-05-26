
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import type { TBPlant } from "@/services/hybridPlantService";
import { formatTBPlantImageUrl } from "@/utils/plantImageUtils";

interface PlantSearchResultProps {
  plant: TBPlant;
  onSelect: (plant: TBPlant) => void;
}

const PlantSearchResult = ({ plant, onSelect }: PlantSearchResultProps) => {
  const navigate = useNavigate();
  
  const handleClick = () => {
    navigate(`/plants/library/${plant.plant_id}`);
  };
  
  return (
    <Card 
      className="overflow-hidden hover:shadow-md active:scale-[0.98] active:shadow-sm transition-all duration-200 cursor-pointer border-border bg-card group"
      onClick={handleClick}
    >
      <div className="relative h-32 bg-muted overflow-hidden">
        {formatTBPlantImageUrl(plant.default_image) ? (
          <img
            src={formatTBPlantImageUrl(plant.default_image)!}
            alt={plant.common_name || plant.scientific_name || 'Plant'}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground bg-gradient-to-br from-muted to-muted/80">
            <span className="text-sm">No Image</span>
          </div>
        )}
      </div>
      <CardContent className="p-4 bg-background">
        <div className="space-y-2">
          <div className="font-medium text-foreground truncate">{plant.common_name || 'Unnamed Plant'}</div>
          <div className="text-xs text-muted-foreground italic truncate">
            {plant.scientific_name}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PlantSearchResult;
