import { Plant, PlantingSpace } from "@/types";
import PlantImageSection from "@/components/plants/PlantImageSection";
import PlantSageBar from "@/components/plants/PlantSageBar";
import { usePlantDetails } from "@/hooks/usePlantDetails";

import { Tabs, TabsContent } from "@/components/ui/tabs";
import { useState } from "react";
import StickyPlantDetailsTabs from "@/components/plants/StickyPlantDetailsTabs";

// Import tab components
import EnhancedPlantOverviewTab from "@/components/plants/tabs/EnhancedPlantOverviewTab";
import EnhancedPlantCareTab from "@/components/plants/tabs/EnhancedPlantCareTab";
import EnhancedPlantEnvironmentTab from "@/components/plants/tabs/EnhancedPlantEnvironmentTab";
import EnhancedPlantGrowthTab from "@/components/plants/tabs/EnhancedPlantGrowthTab";
import EnhancedPlantSafetyTab from "@/components/plants/tabs/EnhancedPlantSafetyTab";
import EnhancedPlantAdvancedTab from "@/components/plants/tabs/EnhancedPlantAdvancedTab";

interface PlantDetailContentProps {
  plant: Plant;
  space: PlantingSpace | undefined;
  onPreviousPlant: () => void;
  onNextPlant: () => void;
  hasPrevious: boolean;
  hasNext: boolean;
  isMobile: boolean;
  hideImageSection?: boolean;
  isLibraryView?: boolean;
  stickyHeaderVisible?: boolean;
}

const PlantDetailContent = ({
  plant,
  space,
  onPreviousPlant,
  onNextPlant,
  hasPrevious,
  hasNext,
  isMobile,
  hideImageSection = false,
  isLibraryView = false,
  stickyHeaderVisible = false,
}: PlantDetailContentProps) => {
  const { plantDetails, isLoading, error, hasRealData } = usePlantDetails(plant);
  const [activeTab, setActiveTab] = useState("overview");

  // Note: We no longer show a loading spinner here - content renders immediately
  // with fallback data, then enhances when real data arrives

  return (
    <div className="space-y-6">
      {!hideImageSection && (
        <div className="w-full">
          <PlantImageSection 
            plant={plant}
            space={space}
            onPreviousPlant={onPreviousPlant}
            onNextPlant={onNextPlant}
            hasPrevious={hasPrevious}
            hasNext={hasNext}
            isMobile={isMobile}
          />
        </div>
      )}

      {/* Plant Sage Bar - Always visible */}
      <div className="w-full">
        <PlantSageBar plant={plant} />
      </div>

      {/* Plant Details Section with Sticky Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <StickyPlantDetailsTabs
          activeTab={activeTab}
          onTabChange={setActiveTab}
          stickyHeaderVisible={stickyHeaderVisible}
        />

        <TabsContent value="overview" className="space-y-6 mt-4">
          <EnhancedPlantOverviewTab 
            plant={plant} 
            plantDetails={plantDetails} 
            hasRealData={hasRealData}
            isLibraryView={isLibraryView}
          />
        </TabsContent>

        <TabsContent value="care" className="space-y-6 mt-4">
          <EnhancedPlantCareTab 
            plantDetails={plantDetails}
            hasRealData={hasRealData}
          />
        </TabsContent>

        <TabsContent value="environment" className="space-y-6 mt-4">
          <EnhancedPlantEnvironmentTab 
            plantDetails={plantDetails}
            hasRealData={hasRealData}
          />
        </TabsContent>

        <TabsContent value="growth" className="space-y-6 mt-4">
          <EnhancedPlantGrowthTab 
            plantDetails={plantDetails}
            hasRealData={hasRealData}
          />
        </TabsContent>

        <TabsContent value="safety" className="space-y-6 mt-4">
          <EnhancedPlantSafetyTab 
            plantDetails={plantDetails}
            hasRealData={hasRealData}
          />
        </TabsContent>

        <TabsContent value="advanced" className="space-y-6 mt-4">
          <EnhancedPlantAdvancedTab 
            plantDetails={plantDetails}
            hasRealData={hasRealData}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default PlantDetailContent;
