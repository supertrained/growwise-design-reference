
import AppLayout from "@/components/layout/AppLayout";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useGardenToggle } from "@/context/GardenToggleContext";

export const SpaceDetailInitialLoading = () => (
  <AppLayout backgroundColor="bg-sky-50">
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-8 h-8 bg-sky-100 rounded animate-pulse" />
        <div className="space-y-2 flex-1">
          <div className="h-6 bg-sky-100 rounded animate-pulse w-1/3" />
          <div className="h-4 bg-sky-50 rounded animate-pulse w-1/4" />
        </div>
      </div>
      <div className="bg-white rounded-lg border border-sky-100 p-6 space-y-4">
        <div className="h-6 w-3/4 bg-sky-100 rounded animate-pulse" />
        <div className="h-4 w-full bg-sky-50 rounded animate-pulse" />
        <div className="h-4 w-1/2 bg-sky-50 rounded animate-pulse" />
      </div>
    </div>
  </AppLayout>
);

export const SpaceDetailNotFound = () => {
  const navigate = useNavigate();
  const { setActiveView } = useGardenToggle();
  
  const handleBack = () => {
    setActiveView('spaces');
    navigate('/garden');
  };
  
  return (
    <AppLayout backgroundColor="bg-sky-50">
      <div className="flex flex-col items-center justify-center min-h-64">
        <h2 className="text-xl font-semibold mb-2">Space not found</h2>
        <p className="text-gray-500 mb-4">The space you're looking for doesn't exist.</p>
        <Button onClick={handleBack}>
          Back to Spaces
        </Button>
      </div>
    </AppLayout>
  );
};

export const SpaceDetailError = () => {
  const navigate = useNavigate();
  const { setActiveView } = useGardenToggle();
  
  const handleBack = () => {
    setActiveView('spaces');
    navigate('/garden');
  };
  
  return (
    <AppLayout backgroundColor="bg-sky-50">
      <div className="flex flex-col items-center justify-center min-h-64">
        <p className="text-muted-foreground">Unable to load space</p>
        <Button 
          onClick={handleBack}
          className="text-primary hover:underline"
        >
          Return to Spaces
        </Button>
      </div>
    </AppLayout>
  );
};
