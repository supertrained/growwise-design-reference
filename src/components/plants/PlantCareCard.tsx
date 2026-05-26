
import React, { useState, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Leaf,
  CheckCircle2,
  AlertCircle,
  Settings,
} from "lucide-react";
import { PlantSpeciesDetails } from "@/services/plantDetailsService";
import { Plant } from "@/types";
import { useSwipeNavigation } from "@/hooks/useSwipeNavigation";
import EnhancedPlantOverviewTab from "./tabs/EnhancedPlantOverviewTab";
import EnhancedPlantCareTab from "./tabs/EnhancedPlantCareTab";
import EnhancedPlantEnvironmentTab from "./tabs/EnhancedPlantEnvironmentTab";
import EnhancedPlantGrowthTab from "./tabs/EnhancedPlantGrowthTab";
import EnhancedPlantSafetyTab from "./tabs/EnhancedPlantSafetyTab";
import EnhancedPlantAdvancedTab from "./tabs/EnhancedPlantAdvancedTab";

interface PlantCareCardProps {
  plant: Plant;
  plantDetails: PlantSpeciesDetails | null;
  hasRealData: boolean;
  error: string | null;
  readOnly?: boolean;
}

// Tab configuration for better maintainability
const TAB_CONFIG = [
  { id: "overview", label: "Overview" },
  { id: "care", label: "Care" },
  { id: "environment", label: "Environment" },
  { id: "growth", label: "Growth" },
  { id: "safety", label: "Safety" },
  { id: "advanced", label: "Advanced" }
] as const;

const PlantCareCard = React.memo(({ plant, plantDetails, hasRealData, error, readOnly = false }: PlantCareCardProps) => {
  const [activeTab, setActiveTab] = useState("overview");
  const navigate = useNavigate();
  const handleEditClick = useCallback(() => {
    navigate(`/plants/edit/${plant.id}`);
  }, [navigate, plant.id]);

  // Memoized tab navigation handlers
  const currentTabIndex = useMemo(() => 
    TAB_CONFIG.findIndex(tab => tab.id === activeTab), 
    [activeTab]
  );

  const handleSwipeLeft = useCallback(() => {
    if (currentTabIndex < TAB_CONFIG.length - 1) {
      setActiveTab(TAB_CONFIG[currentTabIndex + 1].id);
    }
  }, [currentTabIndex]);

  const handleSwipeRight = useCallback(() => {
    if (currentTabIndex > 0) {
      setActiveTab(TAB_CONFIG[currentTabIndex - 1].id);
    }
  }, [currentTabIndex]);

  // Setup swipe navigation with memoized handlers
  useSwipeNavigation({
    onSwipeLeft: handleSwipeLeft,
    onSwipeRight: handleSwipeRight,
    minSwipeDistance: 50
  });

  // Memoized status badges
  const statusBadges = useMemo(() => (
    <div className="flex flex-wrap items-center gap-2">
      {hasRealData ? (
        <>
          <CheckCircle2 className="h-4 w-4 text-green-600" />
          <Badge variant="outline" className="text-green-700 border-green-300 text-xs">
            Real Plant Data
          </Badge>
        </>
      ) : (
        <>
          <AlertCircle className="h-4 w-4 text-amber-600" />
          <Badge variant="outline" className="text-amber-700 border-amber-300 text-xs">
            Sample Data
          </Badge>
        </>
      )}
      {error && (
        <Badge variant="outline" className="text-red-700 border-red-300 text-xs">
          API Error - Using Fallback
        </Badge>
      )}
    </div>
  ), [hasRealData, error]);

  // Memoized tab content components
  const tabContent = useMemo(() => ({
    overview: <EnhancedPlantOverviewTab plant={plant} plantDetails={plantDetails} hasRealData={hasRealData} />,
    care: <EnhancedPlantCareTab plantDetails={plantDetails} hasRealData={hasRealData} />,
    environment: <EnhancedPlantEnvironmentTab plantDetails={plantDetails} hasRealData={hasRealData} />,
    growth: <EnhancedPlantGrowthTab plantDetails={plantDetails} hasRealData={hasRealData} />,
    safety: <EnhancedPlantSafetyTab plantDetails={plantDetails} hasRealData={hasRealData} />,
    advanced: <EnhancedPlantAdvancedTab plantDetails={plantDetails} hasRealData={hasRealData} />
  }), [plant, plantDetails, hasRealData]);

  return (
    <Card className="w-full">
      <CardHeader className="pb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <CardTitle className="flex items-center gap-2 text-xl sm:text-2xl">
            <Leaf className="h-6 w-6 text-green-600" />
            Plant Details
          </CardTitle>
          {!readOnly && (
            <div className="flex items-center gap-2">
              {statusBadges}
              <Button
                variant="ghost"
                size="icon"
                aria-label="Edit plant"
                onClick={handleEditClick}
                className="ml-1"
              >
                <Settings className="h-5 w-5" />
              </Button>
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 sm:grid-cols-6 h-auto p-1">
            {TAB_CONFIG.map((tab) => (
              <TabsTrigger 
                key={tab.id}
                value={tab.id} 
                className="text-xs sm:text-sm px-2 py-2"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {TAB_CONFIG.map((tab) => (
            <TabsContent key={tab.id} value={tab.id}>
              {tabContent[tab.id as keyof typeof tabContent]}
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
});

PlantCareCard.displayName = 'PlantCareCard';

export default PlantCareCard;
