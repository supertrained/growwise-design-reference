import { useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { usePlantLibraryDetail } from "@/hooks/usePlantLibraryDetail";
import AppLayout from "@/components/layout/AppLayout";
import PlantDetailContent from "@/components/plants/PlantDetailContent";
import PlantImageSection from "@/components/plants/PlantImageSection";
import ErrorBoundary from "@/components/common/ErrorBoundary";

import { useEffect } from "react";
import { H1, Muted } from "@/components/ui/typography";
import { useAuth } from "@/context/AuthContext";
import { useEnhancedGardenStore } from "@/store/useEnhancedGardenStore";
import { useNavigationStore } from "@/store/useNavigationStore";
import { useWishlistPlants } from "@/hooks/useWishlistPlants";
import WishlistButton from "@/components/plants/WishlistButton";
import { TBPlant } from "@/services/hybridPlantService";

const PlantLibraryDetail = () => {
  const navigate = useNavigate();
  const { plantId, plant, isLoading, error } = usePlantLibraryDetail();
  const isMobile = useIsMobile();
  const { user } = useAuth();
  const { plants } = useEnhancedGardenStore();
  const { navigationSource, clearPlantNavigationContext } = useNavigationStore();
  const { wishlistPlantIds, isLoading: wishlistLoading } = useWishlistPlants();


  console.log('🔍 [WISHLIST DEBUG] PlantLibraryDetail render state:', {
    plantId,
    plantApiId: plant?.api_plant_id,
    wishlistPlantIds,
    wishlistLoading,
    navigationSource,
    userAuthenticated: !!user?.id
  });

  // Clear navigation context when component unmounts
  useEffect(() => {
    return () => {
      clearPlantNavigationContext();
    };
  }, [clearPlantNavigationContext]);

  // Convert plant to TBPlant format for WishlistButton - include ALL required properties
  const tbPlant: TBPlant | null = plant ? {
    plant_id: Number(plant.api_plant_id), // Use the tb_plants plant_id
    scientific_name: plant.scientific_name || null,
    common_name: plant.plant_name || null,
    other_names: plant.plant_data?.other_names || null,
    plant_category: plant.plant_data?.plant_category || null,
    native_to: plant.plant_data?.native_to || null,
    light_preferred: plant.plant_data?.light_preferred || null,
    light_tolerable: plant.plant_data?.light_tolerable || null,
    light_avoid: plant.plant_data?.light_avoid || null,
    light_hours_optimal: plant.plant_data?.light_hours_optimal || null,
    light_hours_minimum: plant.plant_data?.light_hours_minimum || null,
    when_to_water: plant.plant_data?.when_to_water || null,
    water_avoid: plant.plant_data?.water_avoid || null,
    fertilizer_suitable_types_vegetative_growth: plant.plant_data?.fertilizer_suitable_types_vegetative_growth || null,
    fertilizer_frequency_vegetative_growth: plant.plant_data?.fertilizer_frequency_vegetative_growth || null,
    fertilizer_suitable_types_flowering_fruiting: plant.plant_data?.fertilizer_suitable_types_flowering_fruiting || null,
    fertilizer_frequency_flowering_fruiting: plant.plant_data?.fertilizer_frequency_flowering_fruiting || null,
    fertilizer_suitable_types_dormancy: plant.plant_data?.fertilizer_suitable_types_dormancy || null,
    fertilizer_frequency_dormancy: plant.plant_data?.fertilizer_frequency_dormancy || null,
    fertilizer_avoid: plant.plant_data?.fertilizer_avoid || null,
    temperature_min_celsius: plant.plant_data?.temperature_min_celsius || null,
    temperature_max_celsius: plant.plant_data?.temperature_max_celsius || null,
    humidity_ideal_range: plant.plant_data?.humidity_ideal_range || null,
    wind_tolerance: plant.plant_data?.wind_tolerance || null,
    drought_tolerance: plant.plant_data?.drought_tolerance || null,
    indoor_outdoor_suitability: plant.plant_data?.indoor_outdoor_suitability || null,
    soil_type: plant.plant_data?.soil_type || null,
    soil_drainage: plant.plant_data?.soil_drainage || null,
    soil_ph: plant.plant_data?.soil_ph || null,
    pruning_vegetative_growth: plant.plant_data?.pruning_vegetative_growth || null,
    pruning_flowering_fruiting: plant.plant_data?.pruning_flowering_fruiting || null,
    pruning_dormancy: plant.plant_data?.pruning_dormancy || null,
    pruning_avoid: plant.plant_data?.pruning_avoid || null,
    pruning_tips: plant.plant_data?.pruning_tips || null,
    vegetative_growth_period: plant.plant_data?.vegetative_growth_period || null,
    flowering_fruiting_period: plant.plant_data?.flowering_fruiting_period || null,
    dormant_period: plant.plant_data?.dormant_period || null,
    seed_to_germination_weeks: plant.plant_data?.seed_to_germination_weeks || null,
    germination_to_seedling_weeks: plant.plant_data?.germination_to_seedling_weeks || null,
    seedling_to_juvenile_months: plant.plant_data?.seedling_to_juvenile_months || null,
    juvenile_to_adult_vegetative_months: plant.plant_data?.juvenile_to_adult_vegetative_months || null,
    adult_vegetative_to_budding_months: plant.plant_data?.adult_vegetative_to_budding_months || null,
    budding_to_flowering_months: plant.plant_data?.budding_to_flowering_months || null,
    flowering_to_fruit_set_months: plant.plant_data?.flowering_to_fruit_set_months || null,
    fruit_set_to_ripening_months: plant.plant_data?.fruit_set_to_ripening_months || null,
    ripening_to_maturity_months: plant.plant_data?.ripening_to_maturity_months || null,
    total_lifecycle_months: plant.plant_data?.total_lifecycle_months || null,
    mature_height_cm: plant.plant_data?.mature_height_cm || null,
    mature_width_cm: plant.plant_data?.mature_width_cm || null,
    growth_habit: plant.plant_data?.growth_habit || null,
    root_type: plant.plant_data?.root_type || null,
    toxicity_pets: plant.plant_data?.toxicity_pets || null,
    toxicity_humans: plant.plant_data?.toxicity_humans || null,
    toxicity_notes: plant.plant_data?.toxicity_notes || null,
    planting_seeds_timing: plant.plant_data?.planting_seeds_timing || null,
    planting_seedlings_timing: plant.plant_data?.planting_seedlings_timing || null,
    planting_mature_timing: plant.plant_data?.planting_mature_timing || null,
    hardiness_zone_min: plant.plant_data?.hardiness?.min || null,
    hardiness_zone_max: plant.plant_data?.hardiness?.max || null,
    harvest_timing_by_season: plant.plant_data?.harvest_timing_by_season || null,
    lifecycle_category: plant.plant_data?.lifecycle_category || null,
    special_care_notes: plant.plant_data?.special_care_notes || null,
    companion_plants: plant.plant_data?.companion_plants || null,
    pest_resistance: plant.plant_data?.pest_resistance || null,
    disease_resistance: plant.plant_data?.disease_resistance || null,
    propagation_methods: plant.plant_data?.propagation_methods || null,
    container_suitable: plant.plant_data?.container_suitable || null,
    staking_support_needs: plant.plant_data?.staking_support_needs || null,
    fun_facts: plant.plant_data?.fun_facts || null,
    default_image: plant.plant_data?.default_image || null
  } : null;

  // Check if plant is in wishlist using the correct plant_id (tb_plants ID)
  const isInWishlist = tbPlant?.plant_id ? wishlistPlantIds.includes(tbPlant.plant_id) : false;

  console.log('🔍 [WISHLIST DEBUG] Wishlist check:', {
    tbPlantId: tbPlant?.plant_id,
    wishlistIds: wishlistPlantIds,
    isInWishlist,
    plantName: tbPlant?.common_name
  });

  // Check if plant is already in user's garden
  const isInGarden = tbPlant?.plant_id && plants && plants.length > 0
    ? plants.some(gardenPlant => 
        gardenPlant.api_plant_id && Number(gardenPlant.api_plant_id) === tbPlant.plant_id
      )
    : false;

  console.log('🔍 [GARDEN DEBUG] Garden check:', {
    tbPlantId: tbPlant?.plant_id,
    gardenPlants: plants?.map(p => ({ id: p.api_plant_id, name: p.plant_name })),
    isInGarden,
    plantName: tbPlant?.common_name
  });

  // Determine if we should show the wishlist button
  // Show button if: user authenticated, coming from plants route, not in wishlist
  const shouldShowWishlistButton = user?.id && navigationSource === 'plants' && !isInWishlist;

  // Determine if we should show the "Add This Plant" button
  // Always show if user is authenticated - users can add same plant multiple times
  const shouldShowAddButton = !!user?.id;

  console.log('🔍 [BUTTON DEBUG] Button visibility decision:', {
    userAuth: !!user?.id,
    navigationSource,
    isInWishlist,
    isInGarden,
    shouldShowWishlistButton,
    wishlistLoading
  });


  const handleAddPlant = () => {
    if (tbPlant) {
      navigate(`/plants/add`, {
        state: {
          preselectedPlant: tbPlant
        }
      });
    }
  };

  if (isLoading) {
    return (
      <AppLayout title="Plant Details" backgroundColor="bg-sky-50">
        <div className="space-y-6 px-4 py-6 animate-pulse">
          {/* Image skeleton */}
          <div className="aspect-square max-w-md mx-auto bg-muted rounded-2xl" />
          {/* Title skeleton */}
          <div className="space-y-2 max-w-md mx-auto">
            <div className="h-8 bg-muted rounded w-3/4" />
            <div className="h-5 bg-muted rounded w-1/2" />
          </div>
          {/* Content skeleton */}
          <div className="space-y-4 max-w-md mx-auto">
            <div className="h-12 bg-muted rounded" />
            <div className="h-32 bg-muted rounded" />
            <div className="h-24 bg-muted rounded" />
          </div>
        </div>
      </AppLayout>
    );
  }

  if (error || !plant || !tbPlant) {
    return (
      <AppLayout title="Plant Details" backgroundColor="bg-sky-50">
        <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
          <h2 className="text-lg font-semibold text-muted-foreground">Plant not found</h2>
          <p className="text-sm text-muted-foreground">The plant you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/plants')}>
            Browse Plants
          </Button>
        </div>
      </AppLayout>
    );
  }

  return (
    <ErrorBoundary>
      <AppLayout title="Plant Details" backgroundColor="bg-sky-50" hideHeader={isMobile}>
        {isMobile ? (
          // Mobile: Fixed image with scrolling overlay content
          <div className="relative">
            {/* Fixed image section */}
            <div className="fixed top-0 left-0 right-0 z-0">
              <PlantImageSection 
                plant={plant}
                space={null}
                onPreviousPlant={() => {}}
                onNextPlant={() => {}}
                hasPrevious={false}
                hasNext={false}
                isMobile={isMobile}
                isFullScreen={true}
              />
              
              {/* Wishlist button overlaid on image */}
              {shouldShowWishlistButton && !wishlistLoading && (
                <div className="absolute top-4 right-4 z-10">
                  <WishlistButton
                    plant={tbPlant}
                    className="shadow-lg"
                  />
                </div>
              )}
            </div>

            {/* Scrollable content that starts below the fixed image */}
            <div className="absolute -top-8 left-0 right-0 z-10 bg-white -mt-1 rounded-t-[2rem]" style={{ marginTop: 'calc(var(--image-height, 85vh) + 0.5rem)' }}>
              {/* Plant names section */}
              <div className="px-4 pt-4 pb-3 border-b border-gray-100">
                <H1 className="text-xl md:text-2xl font-semibold mb-1">{plant.plant_name}</H1>
                {plant.scientific_name && (
                  <Muted className="text-sm italic">{plant.scientific_name}</Muted>
                )}
              </div>

              {/* Add This Plant button - Mobile */}
              {user?.id && (
                <div className="px-4 pt-4 pb-2 space-y-2">
                  <Button 
                    onClick={handleAddPlant}
                    size="lg"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white h-12 text-base font-semibold"
                  >
                    <Plus className="mr-2 h-5 w-5" />
                    Add This Plant to Garden
                  </Button>
                </div>
              )}

              {/* Plant content */}
              <div className="px-6 pb-32">
                <PlantDetailContent
                  plant={plant}
                  space={null}
                  onPreviousPlant={() => {}}
                  onNextPlant={() => {}}
                  hasPrevious={false}
                  hasNext={false}
                  isMobile={isMobile}
                  hideImageSection={true}
                  isLibraryView={true}
                />
              </div>
            </div>
          </div>
        ) : (
          // Desktop: Standard layout
          <div className="space-y-6 px-4 pb-40 md:pb-32">
            <div className="max-w-6xl mx-auto relative">
              {/* Action buttons container */}
              {(shouldShowAddButton || shouldShowWishlistButton) && (
                <div className="flex items-center justify-between gap-4 mb-6">
                  {/* Add This Plant button */}
                  {user?.id && (
                    <div className="flex items-center gap-3">
                      <Button 
                        onClick={handleAddPlant}
                        size="lg"
                        className="bg-emerald-600 hover:bg-emerald-700 text-white h-12 text-base font-semibold px-6"
                      >
                        <Plus className="mr-2 h-5 w-5" />
                        Add This Plant to Garden
                      </Button>
                    </div>
                  )}
                  
                  {/* Wishlist button */}
                  {shouldShowWishlistButton && !wishlistLoading && (
                    <WishlistButton
                      plant={tbPlant}
                      className="bg-white hover:bg-white/90 text-gray-900 border border-gray-200 shadow-md"
                    />
                  )}
                </div>
              )}

              {/* Plant header */}
              <div className="mb-6">
                <H1 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight mb-2">
                  {plant.plant_name}
                </H1>
                {plant.scientific_name && (
                  <Muted className="text-lg md:text-xl text-muted-foreground leading-7 italic">
                    {plant.scientific_name}
                  </Muted>
                )}
              </div>

              <PlantDetailContent
                plant={plant}
                space={null}
                onPreviousPlant={() => {}}
                onNextPlant={() => {}}
                hasPrevious={false}
                hasNext={false}
                isMobile={isMobile}
                isLibraryView={true}
              />
            </div>
          </div>
        )}
      </AppLayout>
    </ErrorBoundary>
  );
};

export default PlantLibraryDetail;
