
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Plus, ExternalLink, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface PlantSuccessStepProps {
  selectedPlant: any;
  createdPlantId: string | null;
  onAddAnother: () => void;
  spaceId?: string;
  spaceName?: string;
}

const PlantSuccessStep = ({
  selectedPlant,
  createdPlantId,
  onAddAnother,
  spaceId,
  spaceName
}: PlantSuccessStepProps) => {
  const navigate = useNavigate();

  const handleBackToSpace = () => {
    if (spaceId) {
      navigate(`/spaces/${spaceId}`);
    }
  };

  const handleViewPlant = () => {
    if (createdPlantId) {
      navigate(`/plants/${createdPlantId}`);
    }
  };

  const handleViewGarden = () => {
    navigate('/dashboard');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Success Card */}
      <Card className="border-emerald-200 bg-emerald-50/50">
        <CardHeader className="text-center pb-4">
          <div className="mx-auto w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle className="h-8 w-8 text-emerald-600" />
          </div>
          <CardTitle className="text-xl font-semibold text-emerald-900">
            Plant Added Successfully!
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3">
            {selectedPlant?.image_url && (
              <img 
                src={selectedPlant.image_url} 
                alt={selectedPlant.common_name || 'Plant'} 
                className="w-12 h-12 rounded-md object-cover border border-emerald-200 shadow-sm" 
              />
            )}
            <div className="text-left">
              <h3 className="font-semibold text-base">{selectedPlant?.common_name || 'Unknown Plant'}</h3>
              <p className="text-sm text-muted-foreground italic">{selectedPlant?.scientific_name}</p>
            </div>
          </div>
          
          <p className="text-sm text-muted-foreground">
            Your plant has been added to your garden.
          </p>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="space-y-3">
        {createdPlantId && (
          <Button
            onClick={handleViewPlant}
            className="w-full gap-2"
          >
            <ExternalLink className="h-4 w-4" />
            View Plant Details
          </Button>
        )}
        
        <Button
          onClick={onAddAnother}
          variant="outline"
          className="w-full gap-2"
        >
          <Plus className="h-4 w-4" />
          Add Another Plant
        </Button>
        
        {spaceId && spaceName && (
          <Button
            onClick={handleBackToSpace}
            variant="outline"
            className="w-full gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to {spaceName}
          </Button>
        )}
        
        <Button
          onClick={handleViewGarden}
          variant="outline"
          className="w-full"
        >
          Back to Garden
        </Button>
      </div>
    </div>
  );
};

export default PlantSuccessStep;
