
import AppLayout from "@/components/layout/AppLayout";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { PlantCardSkeleton } from "@/components/common/SkeletonLoader";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, RefreshCw } from "lucide-react";

export const PlantDetailInitialLoading = () => (
  <AppLayout>
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-8 h-8 bg-emerald-100 rounded animate-pulse"></div>
        <div className="space-y-2 flex-1">
          <div className="h-6 bg-emerald-100 rounded animate-pulse w-1/3"></div>
          <div className="h-4 bg-emerald-50 rounded animate-pulse w-1/4"></div>
        </div>
      </div>
      <PlantCardSkeleton />
    </div>
  </AppLayout>
);

export const PlantDetailLoadingSpinner = ({ text = "Loading..." }: { text?: string }) => (
  <AppLayout>
    <div className="flex justify-center items-center h-64">
      <LoadingSpinner size="lg" text={text} />
    </div>
  </AppLayout>
);

export const PlantDetailNotFound = () => {
  const navigate = useNavigate();
  
  return (
    <AppLayout>
      <div className="flex flex-col items-center justify-center min-h-64 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-semibold text-gray-900">Plant Not Found</h2>
          <p className="text-gray-600 max-w-md">
            The plant you're looking for doesn't exist or may have been removed. 
            This could be due to a timing issue after adding a new plant.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <Button 
            onClick={() => navigate("/plants")}
            variant="default"
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Plants
          </Button>
          
          <Button 
            onClick={() => window.location.reload()}
            variant="outline"
            className="flex items-center gap-2"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh Page
          </Button>
        </div>
      </div>
    </AppLayout>
  );
};

export const PlantDetailError = () => {
  const navigate = useNavigate();
  
  return (
    <AppLayout>
      <div className="flex flex-col items-center justify-center min-h-64 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-semibold text-red-600">Loading Error</h2>
          <p className="text-gray-600 max-w-md">
            There was an error loading the plant details. Please try refreshing or go back to your plants.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <Button 
            onClick={() => navigate("/plants")}
            variant="default"
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Plants
          </Button>
          
          <Button 
            onClick={() => window.location.reload()}
            variant="outline" 
            className="flex items-center gap-2"
          >
            <RefreshCw className="h-4 w-4" />
            Try Again
          </Button>
        </div>
      </div>
    </AppLayout>
  );
};
