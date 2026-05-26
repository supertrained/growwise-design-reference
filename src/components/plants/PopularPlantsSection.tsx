import { usePopularPlants } from "@/hooks/usePopularPlants";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Flame, Users, ArrowRight } from "lucide-react";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface PopularPlantsSectionProps {
  limit?: number;
}

const PopularPlantsSection = ({ limit = 6 }: PopularPlantsSectionProps) => {
  const { popularPlants, isLoading, error } = usePopularPlants(limit);
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Flame className="h-5 w-5 text-orange-500" />
            Popular Plants
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center py-8">
            <LoadingSpinner text="Loading popular plants..." />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Flame className="h-5 w-5 text-orange-500" />
            Popular Plants
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground text-center py-4">
            Unable to load popular plants at the moment.
          </p>
        </CardContent>
      </Card>
    );
  }

  if (popularPlants.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Flame className="h-5 w-5 text-orange-500" />
            Popular Plants
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground text-center py-4">
            No popular plants to display yet. Start adding plants to see what's trending!
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Flame className="h-5 w-5 text-orange-500" />
            Popular Plants
          </CardTitle>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => navigate('/plants')}
            className="text-muted-foreground hover:text-foreground"
          >
            View All
            <ArrowRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {popularPlants.map((plant, index) => (
            <div 
              key={plant.plant_id}
              className="flex items-center gap-3 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors cursor-pointer"
              onClick={() => navigate(`/plants/library/${plant.plant_id}`)}
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-semibold">
                #{index + 1}
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-sm truncate">
                  {plant.common_name}
                </h4>
                <p className="text-xs text-muted-foreground italic truncate">
                  {plant.scientific_name}
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <Users className="h-3 w-3 text-muted-foreground" />
                  <Badge variant="secondary" className="text-xs px-1 py-0">
                    {plant.usage_count} {plant.usage_count === 1 ? 'user' : 'users'}
                  </Badge>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {popularPlants.length > 0 && (
          <p className="text-xs text-muted-foreground text-center mt-4">
            Most popular plants in the community • Click to explore
          </p>
        )}
      </CardContent>
    </Card>
  );
};

export default PopularPlantsSection;
