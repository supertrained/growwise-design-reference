import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Leaf, TrendingUp } from "lucide-react";
import { usePlantLibrary } from "@/hooks/usePlantLibrary";

interface PopularPlantsSectionProps {
  onPlantClick: (name: string) => void;
}

interface PopularPlant {
  plant_id: number;
  common_name: string | null;
  scientific_name: string | null;
  default_image: string | null;
  usage_count: number;
}

const PopularPlantsSection = ({ onPlantClick }: PopularPlantsSectionProps) => {
  const navigate = useNavigate();
  const { getPopularPlants } = usePlantLibrary();
  const [popularPlants, setPopularPlants] = useState<PopularPlant[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPopularPlants = async () => {
      setIsLoading(true);
      try {
        const plants = await getPopularPlants(6);
        setPopularPlants(plants as PopularPlant[]);
      } catch (error) {
        console.error('Error fetching popular plants:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPopularPlants();
  }, [getPopularPlants]);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-emerald-600" />
          <h3 className="font-semibold text-lg">Popular Plants</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="p-4 animate-pulse">
              <div className="h-20 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded mb-1"></div>
              <div className="h-3 bg-gray-200 rounded w-2/3"></div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  const hasPopularPlants = popularPlants.some(plant => plant.usage_count > 0);
  
  if (popularPlants.length === 0 || !hasPopularPlants) {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-emerald-600" />
          <h3 className="font-semibold text-lg">Popular Plants</h3>
        </div>
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6 text-center animate-fade-in">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-emerald-100 flex items-center justify-center">
            <Leaf className="h-8 w-8 text-emerald-600" />
          </div>
          <h4 className="font-medium text-gray-900 mb-2">Popular plants will appear here soon!</h4>
          <p className="text-sm text-gray-600">
            As more users add plants to their spaces, the most popular ones will be shown here for easy selection.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <TrendingUp className="h-5 w-5 text-emerald-600" />
        <h3 className="font-semibold text-lg">Popular Plants</h3>
        <Badge variant="secondary" className="text-xs">
          Most Added
        </Badge>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {popularPlants.map((plant) => (
          <Card
            key={plant.plant_id}
            className="group cursor-pointer border border-gray-200 hover:border-emerald-300 hover:shadow-md transition-all duration-200 overflow-hidden"
            onClick={() => navigate(`/plants/library/${plant.plant_id}`)}
          >
            <div className="p-4">
              <div className="space-y-1">
                <h4 className="font-medium text-sm text-gray-900 line-clamp-2 group-hover:text-emerald-800 transition-colors">
                  {plant.common_name}
                </h4>
                <p className="text-xs text-gray-500 italic line-clamp-1">
                  {plant.scientific_name}
                </p>
                <div className="flex items-center justify-between pt-2">
                  <Badge className="text-xs px-2 py-0">
                    {plant.usage_count} added
                  </Badge>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
      
      <p className="text-xs text-gray-500 text-center">
        Popular plants chosen by the community
      </p>
    </div>
  );
};

export default PopularPlantsSection;
