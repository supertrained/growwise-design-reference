import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, Leaf, Timer, Wrench, MapPin, Calendar } from "lucide-react";
import { Plant, PlantingSpace } from "@/types";
import { usePlantDetails } from "@/hooks/usePlantDetails";
import InlineEditField from "./InlineEditField";

interface PlantGrowthCardProps {
  plant: Plant;
  isLibraryView?: boolean;
  spaces?: PlantingSpace[];
  onUpdateField?: (field: string, value: string) => Promise<void>;
}

const PlantGrowthCard = ({ 
  plant, 
  isLibraryView = false,
  spaces = [],
  onUpdateField
}: PlantGrowthCardProps) => {
  // Early return if plant is not provided
  if (!plant) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center text-muted-foreground">
            No plant data available
          </div>
        </CardContent>
      </Card>
    );
  }

  const { plantDetails, hasRealData } = usePlantDetails(plant);
  
  const maturityOptions = [
    { value: 'seed', label: 'Seed' },
    { value: 'seedling', label: 'Seedling' },
    { value: 'young', label: 'Young Plant' },
    { value: 'mature', label: 'Mature Plant' }
  ];

  const spaceOptions = spaces.map(space => ({
    value: space.id,
    label: `${space.name} (${space.is_indoor ? 'Indoor' : 'Outdoor'})`
  }));

  const isEditable = !isLibraryView && onUpdateField;

  const daysFromPlanting = () => {
    if (!plant.planting_date) return 0;
    const plantingDate = new Date(plant.planting_date);
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - plantingDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };
  
  const formatDate = (dateString: string) => {
    if (!dateString) return 'Not set';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const formatDimensions = (dimensions: any) => {
    if (!dimensions || typeof dimensions !== 'object') return null;
    if (dimensions.min_value && dimensions.max_value) {
      return `${dimensions.min_value} - ${dimensions.max_value} ${dimensions.unit}`;
    }
    return null;
  };

  const getSpaceName = (spaceId: string) => {
    const space = spaces.find(s => s.id === spaceId);
    if (space) {
      return `${space.name} (${space.is_indoor ? 'Indoor' : 'Outdoor'})`;
    }
    return 'Unknown location';
  };

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-center space-x-3 mb-6">
          <TrendingUp className="h-6 w-6 text-emerald-600" />
          <h3 className="text-lg font-semibold leading-snug">Plant Info</h3>
        </div>
        
        <div className="space-y-3">
          {/* Real plant data from API */}
          {hasRealData && plantDetails && (
            <>
              {plantDetails.type && (
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground flex items-center gap-2">
                    <Leaf className="h-4 w-4" />
                    Type:
                  </span>
                  <span className="text-sm text-foreground">
                    {plantDetails.type}
                  </span>
                </div>
              )}
              
              {plantDetails.cycle && (
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground flex items-center gap-2">
                    <Timer className="h-4 w-4" />
                    Cycle:
                  </span>
                  <span className="text-sm text-foreground">
                    {plantDetails.cycle}
                  </span>
                </div>
              )}
              
              {plantDetails.growth_rate && (
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Growth Rate:</span>
                  <span className="text-sm text-foreground">
                    {plantDetails.growth_rate}
                  </span>
                </div>
              )}
              
              {plantDetails.maintenance && (
                <div className="space-y-2">
                  <span className="text-sm text-muted-foreground flex items-center gap-2">
                    <Wrench className="h-4 w-4" />
                    Maintenance:
                  </span>
                  <p className="text-sm text-foreground leading-relaxed">
                    {plantDetails.maintenance}
                  </p>
                </div>
              )}
              
              {plantDetails.dimensions && formatDimensions(plantDetails.dimensions) && (
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Size:</span>
                  <span className="text-sm text-foreground">{formatDimensions(plantDetails.dimensions)}</span>
                </div>
              )}
            </>
          )}
          
          {/* Your plant journey data - only show for user's plants */}
          {!isLibraryView && (
            <div className="border-t pt-3 mt-3">
              <h4 className="text-sm text-muted-foreground mb-3">Your Plant Journey</h4>
              <div className="space-y-3">
                {/* Planted as - read only */}
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Planted as:</span>
                  <span className="text-sm text-foreground">
                    {(plant.planting_stage || 'seed').charAt(0).toUpperCase() + (plant.planting_stage || 'seed').slice(1)}
                  </span>
                </div>
                
                {/* Current stage - editable */}
                {isEditable ? (
                  <InlineEditField
                    label="Current stage"
                    value={plant.maturity_stage || 'seed'}
                    type="select"
                    options={maturityOptions}
                    onSave={(value) => onUpdateField('maturity_stage', value)}
                  />
                ) : (
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Current stage:</span>
                    <span className="text-sm text-foreground">
                      {(plant.maturity_stage || 'seed').charAt(0).toUpperCase() + (plant.maturity_stage || 'seed').slice(1)}
                    </span>
                  </div>
                )}
                
                {/* Location - editable */}
                {isEditable && spaces.length > 0 ? (
                  <InlineEditField
                    label="Location"
                    value={plant.space_id}
                    type="select"
                    options={spaceOptions}
                    onSave={(value) => onUpdateField('space_id', value)}
                  />
                ) : plant.space_id && spaces.length > 0 && (
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      Location:
                    </span>
                    <span className="text-sm text-foreground">{getSpaceName(plant.space_id)}</span>
                  </div>
                )}
                
                {/* Planted on - editable */}
                {isEditable ? (
                  <InlineEditField
                    label="Planted on"
                    value={plant.planting_date ? new Date(plant.planting_date) : new Date()}
                    type="date"
                    onSave={(value) => onUpdateField('planting_date', value)}
                  />
                ) : (
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Planted on:
                    </span>
                    <span className="text-sm text-foreground">{formatDate(plant.planting_date)}</span>
                  </div>
                )}
                
                {/* Days growing - always read only (calculated) */}
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Days growing:</span>
                  <span className="text-sm text-foreground">{daysFromPlanting()} days</span>
                </div>
                
                {/* Plant name - read only */}
                {plant.plant_name && (
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Plant name:</span>
                    <span className="text-sm text-foreground">{plant.plant_name}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default PlantGrowthCard;
