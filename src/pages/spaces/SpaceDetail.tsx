import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import SpaceDetailHeader from "./components/SpaceDetailHeader";
import SpaceDetailsCard from "./components/SpaceDetailsCard";
import EnhancedPlantsInSpaceSection from "./components/EnhancedPlantsInSpaceSection";
import SpaceSageBar from "@/components/spaces/SpaceSageBar";
import { useSpaceDetailData } from "@/hooks/useSpaceDetailData";
import { SpaceDetailInitialLoading, SpaceDetailNotFound } from "@/components/spaces/SpaceDetailLoadingStates";
const SpaceDetail = () => {
  const navigate = useNavigate();
  const {
    space,
    spacePlants,
    spaces,
    isLoading,
    loadingTimeout
  } = useSpaceDetailData();
  if (isLoading && !loadingTimeout) {
    return <SpaceDetailInitialLoading />;
  }
  if (!space) {
    return <SpaceDetailNotFound />;
  }
  return <AppLayout backgroundColor="bg-sky-50">
      {/* Scrollable container with normal flow */}
      <div className="space-y-6 px-4 pb-40 md:pb-32">
        {/* Space Header */}
        <SpaceDetailHeader space={space} spaces={spaces} />

        {/* Space Details Card */}
        <SpaceDetailsCard space={space} />

        {/* Space Sage Buttons */}
        <div className="w-full max-w-4xl mx-auto">
          <SpaceSageBar space={space} />
        </div>

        {/* Plants Section */}
        <EnhancedPlantsInSpaceSection space={space} spacePlants={spacePlants} spaces={spaces} />
      </div>
    </AppLayout>;
};
export default SpaceDetail;