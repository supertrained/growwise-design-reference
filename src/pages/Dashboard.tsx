
import { useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useGardenLocationStore } from "@/store/useGardenLocationStore";
import { useEnhancedGardenStore } from "@/store/useEnhancedGardenStore";
import { useNavigationStore } from "@/store/useNavigationStore";
import { useRealtimeSubscription } from "@/hooks/useRealtimeSubscription";
import { useSpaceExpansion } from "@/hooks/useSpaceExpansion";
import AppLayout from "@/components/layout/AppLayout";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import OptimizedPinnedSpacesSection from "@/components/dashboard/OptimizedPinnedSpacesSection";
import OptimizedPinnedPlantsSection from "@/components/dashboard/OptimizedPinnedPlantsSection";
import AllSpacesSection from "@/components/dashboard/AllSpacesSection";
import AllPlantsSection from "@/components/dashboard/AllPlantsSection";
import DashboardDisplayToggle from "@/components/dashboard/DashboardDisplayToggle";
import WeatherSection from "@/components/dashboard/WeatherSection";
import OptimizedDashboardEmptyStates from "@/components/dashboard/OptimizedDashboardEmptyStates";
import { ConnectionStatus } from "@/components/common/ConnectionStatus";
import AddModal from "@/components/AddModal";
import { ErrorBoundaryWithRetry } from "@/components/common/ErrorBoundaryWithRetry";
import { useUIStore } from "@/store/useUIStore";
import { UserMetricsBadges } from "@/components/dashboard/UserMetricsBadges";

import { Home } from "lucide-react";
import { H1, H2 } from "@/components/ui/typography";
const Dashboard = () => {
  const { user, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { gardenLocation } = useGardenLocationStore();
  const { plants, spaces, isLoading, fetchPlants, fetchSpaces } = useEnhancedGardenStore();
  const { setSourcePage } = useNavigationStore();
  const { dashboardDisplayMode } = useUIStore();
  const { toggleSpaceExpansion, isSpaceExpanded } = useSpaceExpansion();

  // Real-time subscription
  const { isConnected } = useRealtimeSubscription({ 
    userId: user?.id || '', 
    enabled: !!user?.id 
  });

  // Redirect to onboarding if not completed
  useEffect(() => {
    if (user && !user.onboarding_completed) {
      navigate('/onboarding', { replace: true });
    }
  }, [user, navigate]);

  // Redirect to auth if no user after auth loading completes
  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth', { replace: true });
    }
  }, [authLoading, user, navigate]);

  useEffect(() => {
    if (user?.id) {
      
      // Fetch data without forcing refresh - let state management handle updates
      fetchPlants(user.id, true);
      fetchSpaces(user.id, true);
    }
  }, [user?.id, fetchPlants, fetchSpaces]);

  useEffect(() => {
    setSourcePage('/dashboard');
  }, [setSourcePage]);

  const pinnedPlants = plants.filter(plant => plant.is_pinned);
  const pinnedSpaces = spaces.filter(space => space.is_pinned);

  const hasContent = plants.length > 0 || spaces.length > 0;

  // Get greeting for welcome message
  const getGreeting = () => {
    const hour = new Date().getHours();
    const firstName = user?.first_name || 'Gardener';

    if (hour < 12) return `Good morning, ${firstName}!`;
    if (hour < 17) return `Good afternoon, ${firstName}!`;
    return `Good evening, ${firstName}!`;
  };

  // Accurate helper functions with debugging
  const getPlantCountForSpace = (spaceId: string) => {
    return plants.filter(plant => plant.space_id === spaceId).length;
  };

  const pinnedPlantsBySpace = pinnedPlants.reduce((acc, plant) => {
    if (!acc[plant.space_id]) {
      acc[plant.space_id] = [];
    }
    acc[plant.space_id].push(plant);
    return acc;
  }, {} as Record<string, typeof pinnedPlants>);

  const allPlantsBySpace = plants.reduce((acc, plant) => {
    if (!acc[plant.space_id]) {
      acc[plant.space_id] = [];
    }
    acc[plant.space_id].push(plant);
    return acc;
  }, {} as Record<string, typeof plants>);

  const getSpaceName = (spaceId: string) => {
    const space = spaces.find(s => s.id === spaceId);
    return space?.name || 'Unknown Space';
  };


  const getPlantsForSpace = (spaceId: string) => {
    return plants.filter(plant => plant.space_id === spaceId);
  };


  // Show loading state while auth is initializing
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Don't render dashboard if no user (will redirect via useEffect)
  if (!user) {
    return null;
  }

  return (
    <AppLayout title="Dashboard" backgroundColor="bg-gradient-to-br from-sky-50 to-emerald-50">
      <div className="space-y-6 safe-bottom-content md:pb-24">
        {/* Welcome Greeting */}
        {user && (
          <div className="px-4 pt-4 pb-2 md:px-6 md:pt-6 md:pb-3 animate-fade-in hover-scale">{/* Made bottom padding symmetrical with top */}
            <div className="inline-block">
              <div className="bg-gradient-to-r from-emerald-100 to-sky-100 border border-emerald-200/70 rounded-full px-4 py-2 shadow-sm">
                <H1 className="font-semibold text-emerald-700">
                  {getGreeting()}
                </H1>
              </div>
            </div>
          </div>
        )}

        {/* User Metrics Badges */}
        {user && (
          <div className="px-4 md:px-6">
            <UserMetricsBadges />
          </div>
        )}


        {user && (
          <div className="px-4 md:px-6">
            {/* Garden Weather Section Header */}
            <div className="flex items-center justify-between mb-1">
            </div>
            
            <DashboardHeader
              user={user}
              gardenLocation={gardenLocation}
            />
            
            {/* Weather Forecast and Seasonal Timeline */}
            <div className="mt-4">
              <ErrorBoundaryWithRetry>
                <WeatherSection />
              </ErrorBoundaryWithRetry>
            </div>
          </div>
        )}

        {/* Dashboard Display Toggle */}
        {hasContent && (
          <div className="px-4 md:px-6">
            <DashboardDisplayToggle />
          </div>
        )}

        {!hasContent && !isLoading ? (
          <div className="px-4 md:px-6">
            <OptimizedDashboardEmptyStates 
              spaces={spaces}
              plants={plants}
              pinnedSpaces={pinnedSpaces}
              pinnedPlants={pinnedPlants}
              isLoading={isLoading}
            />
          </div>
        ) : (
          <div className="space-y-6 px-4 md:px-6">
            {dashboardDisplayMode === 'pinned' ? (
              <>
                {/* Pinned Spaces */}
                 {pinnedSpaces.length > 0 && (
                  <OptimizedPinnedSpacesSection 
                    pinnedSpaces={pinnedSpaces}
                    getPlantCountForSpace={getPlantCountForSpace}
                    plants={plants}
                    userId={user?.id}
                  />
                )}

                {/* Pinned Plants */}
                {pinnedPlants.length > 0 && (
                  <OptimizedPinnedPlantsSection 
                    pinnedPlantsBySpace={pinnedPlantsBySpace}
                    allPlantsBySpace={allPlantsBySpace}
                    getSpaceName={getSpaceName}
                    toggleSpaceExpansion={toggleSpaceExpansion}
                    isSpaceExpanded={isSpaceExpanded}
                    getPlantsForSpace={getPlantsForSpace}
                  />
                )}

                {/* Empty state for no pinned content */}
                {hasContent && pinnedSpaces.length === 0 && pinnedPlants.length === 0 && (
                  <div className="bg-white rounded-xl p-8 text-center border border-gray-100 shadow-sm">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center">
                      <span className="text-2xl">📌</span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      You haven't pinned any plants or spaces yet
                    </h3>
                    <p className="text-gray-600 max-w-md mx-auto">
                      Start exploring and save your favorites! Pin plants and spaces to see them here on your personalized dashboard.
                    </p>
                  </div>
                )}
              </>
            ) : (
              <>
                {/* All Spaces */}
                {spaces.length > 0 && (
                  <AllSpacesSection 
                    spaces={spaces}
                    getPlantCountForSpace={getPlantCountForSpace}
                    plants={plants}
                    userId={user?.id}
                  />
                )}

                {/* All Plants */}
                {plants.length > 0 && (
                  <AllPlantsSection 
                    allPlantsBySpace={allPlantsBySpace}
                    getSpaceName={getSpaceName}
                    getPlantsForSpace={getPlantsForSpace}
                  />
                )}
              </>
            )}
          </div>
        )}
      </div>

      <AddModal />
      <ConnectionStatus />
    </AppLayout>
  );
};

export default Dashboard;
