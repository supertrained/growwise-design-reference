import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  Heart, 
  RefreshCw, 
  ArrowRight,
  Star,
  ChevronRight,
  Sun,
  Droplets,
  Flower,
  TreePine,
  Clock,
  Filter,
  Eye,
  Search
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useEnhancedGardenStore } from '@/store/useEnhancedGardenStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useGardenLocationStore } from '@/store/useGardenLocationStore';
import { useOptimizedPlantExplorer } from '@/hooks/useOptimizedPlantExplorer';
import { useEnhancedPlantExplorerState } from '@/hooks/useEnhancedPlantExplorerState';
import { useEnhancedPlantExplorerPersistence } from '@/hooks/useEnhancedPlantExplorerPersistence';
import LazyImage from '@/components/common/LazyImage';
import PlantFiltersComponent from '@/pages/plants/components/PlantFilters';

import EmptyPlantState from '@/components/plants/EmptyPlantState';
import { formatTBPlantImageUrl } from '@/utils/plantImageUtils';
import { enhancedPlantSearchService } from '@/services/enhancedPlantSearchService';
import { PlantFilters } from '@/types/plantFilters';
import HardinessZoneCompatibilityBadge from '@/components/plants/HardinessZoneCompatibilityBadge';
import { checkHardinessCompatibility } from '@/utils/hardinessZoneUtils';
import { extractSuburbFromAddress } from '@/utils/locationUtils';
import { useFeatureFlag } from '@/hooks/useFeatureFlags';
import { useNavigationStore } from '@/store/useNavigationStore';

interface EnhancedPlantExplorerProps {
  onSelectPlant?: (plant: any) => void;
  showHeader?: boolean;
  maxHeight?: string;
}

const EnhancedPlantExplorer = ({ 
  onSelectPlant, 
  showHeader = true, 
  maxHeight = "calc(100vh - 200px)" 
}: EnhancedPlantExplorerProps) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  // Use wishlist store as source of truth for instant visual updates
  const wishlistPlantIds = useWishlistStore((state) => state.wishlistPlantIds);
  const addToWishlistCache = useWishlistStore((state) => state.addToWishlistCache);
  const removeFromWishlistCache = useWishlistStore((state) => state.removeFromWishlistCache);
  
  // Keep enhanced store for backend operations
  const addToWishlist = useEnhancedGardenStore((state) => state.addToWishlist);
  const removeFromWishlist = useEnhancedGardenStore((state) => state.removeFromWishlist);
  const getUserFavorites = useEnhancedGardenStore((state) => state.getUserFavorites);
  
  const { gardenLocation } = useGardenLocationStore();
  const showPopularPlants = useFeatureFlag('SHOW_POPULAR_PLANTS');
  const { setPlantNavigationContext } = useNavigationStore();

  // Load user favorites on mount
  useEffect(() => {
    if (user?.id) {
      getUserFavorites(user.id);
    }
  }, [user?.id, getUserFavorites]);
  
  // Use persistent state for enhanced plant explorer
  const {
    filteredFeaturedPlant,
    featuredPlantFacts,
    filters,
    setFilteredFeaturedPlant,
    setFeaturedPlantFacts,
    setFilters,
    setFiltersWithoutClearing,
    setPlantWithUser,
    forceRefresh,
    markPlantAsSelected
  } = useEnhancedPlantExplorerState();

  // Add persistence for instant loading
  const { saveToCache, restoreFromCache, hasCachedData, clearCache } = useEnhancedPlantExplorerPersistence();
  
  // Use optimized plant explorer for popular plants only
  const {
    popularPlants,
    isPopularLoading
  } = useOptimizedPlantExplorer();

  // Loading state
  const [isFeaturedLoading, setIsFeaturedLoading] = useState(false);
  const [isRandomizing, setIsRandomizing] = useState(false);
  const [filterSuggestions, setFilterSuggestions] = useState<any[]>([]);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);
  const restoredOnceRef = useRef(false);
  // STATE MACHINE: 'idle' -> 'loading' -> 'loaded' (prevents race conditions)
  const loadStateRef = useRef<'idle' | 'loading' | 'loaded'>('idle');

  // Memoized hardiness zone compatibility and location name - use store as source of truth
  const hardinessCompatibility = useMemo(() => {
    if (!filteredFeaturedPlant) return null;
    return checkHardinessCompatibility(
      gardenLocation?.hardiness_zone,
      filteredFeaturedPlant.hardiness_zone_min,
      filteredFeaturedPlant.hardiness_zone_max
    );
  }, [filteredFeaturedPlant, gardenLocation?.hardiness_zone]);

  const locationName = useMemo(() => {
    return gardenLocation?.hardiness_zone || null;
  }, [gardenLocation?.hardiness_zone]);

  // Restore cached data on component mount (only once)
  useEffect(() => {
    if (restoredOnceRef.current) return;
    restoredOnceRef.current = true; // Set FIRST to prevent race
    
    // Skip if already loaded or loading
    if (loadStateRef.current !== 'idle') return;
    if (filteredFeaturedPlant) {
      loadStateRef.current = 'loaded';
      return;
    }

    if (hasCachedData()) {
      const cached = restoreFromCache();
      if (cached) {
        // PHASE 5.2 FIX: Use setFiltersWithoutClearing to avoid clearing plant during cache restoration
        setFiltersWithoutClearing(cached.filters);
        // ATOMIC UPDATE: Set plant, facts, and user in single call
        setPlantWithUser(cached.filteredFeaturedPlant, cached.featuredPlantFacts, user?.id);
        loadStateRef.current = 'loaded';
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run ONLY on mount - no dependencies

  // Generate plant facts helper - only use database facts
  const generatePlantFacts = useCallback((plant: any): string[] => {
    // Only use actual fun facts from database, no fallbacks
    if (plant.fun_facts && Array.isArray(plant.fun_facts) && plant.fun_facts.length > 0) {
      return plant.fun_facts;
    }
    return [];
  }, []);

  // PHASE 2 FIX: Load featured plant based on filters - always use explicit filter parameter
  const loadFilteredFeaturedPlant = useCallback(async (force = false, filtersToUse: PlantFilters) => {
    console.log('🔧 [PHASE 2] loadFilteredFeaturedPlant called, force:', force, 'state:', loadStateRef.current);
    
    // STATE MACHINE: Only 'idle' can start loading (unless forced)
    if (!force && loadStateRef.current !== 'idle') {
      console.log('🔧 [PHASE 2] Skipping - state is:', loadStateRef.current);
      return;
    }
    
    // Don't load if we already have a plant (unless forced)
    if (!force && filteredFeaturedPlant) {
      console.log('🔧 [PHASE 2] Skipping load - plant already exists');
      loadStateRef.current = 'loaded';
      return;
    }

    const hasActiveFilters = Object.keys(filtersToUse).length > 0;

    // Transition to 'loading' state
    loadStateRef.current = 'loading';
    setIsFeaturedLoading(true);
    
    try {
      console.log('🔧 [PHASE 2] Loading random plant with filters:', filtersToUse);
      let selectedPlant = await enhancedPlantSearchService.getRandomPlant(filtersToUse);
      
      // Fallback: If filters fail, try without filters
      if (!selectedPlant && hasActiveFilters) {
        console.log('⚠️ [PHASE 2] No plants found with filters, trying without filters...');
        selectedPlant = await enhancedPlantSearchService.getRandomPlant({});
      }
      
      if (selectedPlant) {
        console.log('✅ [PHASE 2] Selected plant:', selectedPlant.common_name);
        
        const facts = generatePlantFacts(selectedPlant);
        
        // ATOMIC UPDATE: Set plant, facts, and user in ONE call to prevent race conditions
        setPlantWithUser(selectedPlant, facts, user?.id);
        
        // Transition to 'loaded' BEFORE finally block
        loadStateRef.current = 'loaded';
        
        // Save to cache after state is fully updated
        setTimeout(() => {
          if (selectedPlant) {
            saveToCache(selectedPlant, facts, filtersToUse);
          }
        }, 0);
      } else {
        console.error('❌ [PHASE 2] No plants found even without filters');
        setPlantWithUser(null, [], user?.id);
        loadStateRef.current = 'idle'; // Allow retry on empty result
        
        // Get suggested filters when no results found
        if (hasActiveFilters) {
          const suggestions = await enhancedPlantSearchService.getSuggestedFilters(filtersToUse);
          setFilterSuggestions(suggestions);
        }
      }
    } catch (error) {
      console.error('❌ [PHASE 2] Error loading random plant:', error);
      setPlantWithUser(null, [], user?.id);
      loadStateRef.current = 'idle'; // Allow retry on error
    } finally {
      setIsFeaturedLoading(false);
      // Note: loadStateRef is already set BEFORE finally
    }
  }, [generatePlantFacts, filteredFeaturedPlant, user?.id, setPlantWithUser, saveToCache]);

  // PHASE 2 FIX: Load featured plant only when needed - uses state machine
  useEffect(() => {
    // Skip if already loading or loaded
    if (loadStateRef.current === 'loading') return;
    if (loadStateRef.current === 'loaded' && filteredFeaturedPlant) return;
    
    // Only load if no plant exists
    if (!filteredFeaturedPlant) {
      console.log('🔧 [PHASE 2] Initial load with filters:', filters);
      loadFilteredFeaturedPlant(false, filters);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filteredFeaturedPlant, user?.id]); // Minimal dependencies - NO functions

  // PHASE 2 FIX: Handle filter changes - always pass filters explicitly
  const handleFiltersChange = useCallback(async (newFilters: PlantFilters) => {
    console.log('🔧 [PHASE 2] handleFiltersChange received:', newFilters);
    
    // Scroll to top when filters change
    const scrollContainer = document.querySelector('main');
    if (scrollContainer) {
      scrollContainer.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    setFilters(newFilters);
    // Reset state machine and force refresh
    loadStateRef.current = 'idle';
    forceRefresh(user?.id);
    await loadFilteredFeaturedPlant(true, newFilters);
  }, [setFilters, forceRefresh, user?.id, loadFilteredFeaturedPlant]);

  // PHASE 2 FIX: Clear filters handler - always pass filters explicitly
  const handleClearFilters = useCallback(async () => {
    console.log('🔧 [PHASE 2] Clearing all filters');
    
    // Scroll to top when filters are cleared
    const scrollContainer = document.querySelector('main');
    if (scrollContainer) {
      scrollContainer.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    // Step 1: Clear cache to prevent restoration
    clearCache();
    
    // Step 2: Clear the UI filters state immediately
    setFilters({});
    
    // Step 3: Reset state machine and force refresh
    loadStateRef.current = 'idle';
    forceRefresh(user?.id);
    
    // Step 4: Load a fresh plant with no filters
    await loadFilteredFeaturedPlant(true, {});
  }, [clearCache, setFilters, forceRefresh, user?.id, loadFilteredFeaturedPlant]);

  // Handle refresh featured plant with debouncing and state management
  const handleRefreshFeaturedPlant = useCallback(async (event?: React.MouseEvent) => {
    // Prevent event bubbling and default behavior
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }

    // Prevent multiple simultaneous randomizations
    if (isRandomizing || isFeaturedLoading) {
      return;
    }

    // Clear any existing debounce timeout
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    // Debounce the randomization to prevent rapid successive calls
    debounceRef.current = setTimeout(async () => {
      setIsRandomizing(true);
      
      try {
        // Scroll to top of the scrollable container
        const scrollContainer = document.querySelector('main');
        if (scrollContainer) {
          scrollContainer.scrollTo({ top: 0, behavior: 'smooth' });
        }
        
        // Reset state machine and force refresh
        loadStateRef.current = 'idle';
        forceRefresh(user?.id);
        await loadFilteredFeaturedPlant(true, filters);
        console.log('✅ New featured plant loaded');
      } catch (error) {
        console.error('Error refreshing featured plant:', error);
      } finally {
        setIsRandomizing(false);
      }
    }, 300); // 300ms debounce
  }, [isRandomizing, isFeaturedLoading, forceRefresh, user?.id, loadFilteredFeaturedPlant, filters]);

  // Cleanup debounce timeout on unmount
  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  // Handle wishlist toggle with optimistic updates
  const handleWishlistToggle = async (plant: any) => {
    if (!user?.id) {
      console.log('⚠️ User not signed in - cannot add to wishlist');
      return;
    }

    try {
      const plantId = Number(plant.plant_id);
      const isInWishlist = wishlistPlantIds.includes(plantId);
      
      if (isInWishlist) {
        // Remove from wishlist (removeFromWishlist handles optimistic update)
        await removeFromWishlist(user.id, plantId);
      } else {
        // Add to wishlist with optimistic update
        addToWishlistCache(plant);
        try {
          await addToWishlist(user.id, plantId);
        } catch (error) {
          // Revert on error
          removeFromWishlistCache(plantId);
          throw error;
        }
      }
    } catch (error) {
      console.error('Error toggling wishlist:', error);
    }
  };

  // Handle plant click
  const handlePlantClick = (plant: any) => {
    console.log('🔍 [PLANT NAVIGATION DEBUG] handlePlantClick called');
    console.log('🔍 [PLANT NAVIGATION DEBUG] Plant object:', plant);
    console.log('🔍 [PLANT NAVIGATION DEBUG] Plant ID:', plant?.plant_id);
    console.log('🔍 [PLANT NAVIGATION DEBUG] Plant ID type:', typeof plant?.plant_id);
    console.log('🔍 [PLANT NAVIGATION DEBUG] onSelectPlant callback exists:', !!onSelectPlant);
    
    // Validate plant data before navigation
    if (!plant) {
      console.error('❌ [PLANT NAVIGATION ERROR] No plant data provided');
      return;
    }
    
    if (!plant.plant_id) {
      console.error('❌ [PLANT NAVIGATION ERROR] Plant has no plant_id field');
      console.error('❌ [PLANT NAVIGATION ERROR] Available plant fields:', Object.keys(plant));
      return;
    }
    
    if (onSelectPlant) {
      console.log('🔍 [PLANT NAVIGATION DEBUG] Calling onSelectPlant callback');
      onSelectPlant(plant);
    } else {
      // Set navigation context before navigating
      setPlantNavigationContext('plants', [], undefined, undefined);
      const navigationUrl = `/plants/library/${plant.plant_id}`;
      console.log('🔍 [PLANT NAVIGATION DEBUG] Navigating to:', navigationUrl);
      navigate(navigationUrl);
      console.log('🔍 [PLANT NAVIGATION DEBUG] Navigation called successfully');
    }
  };

  // Render featured plant with empty state
  const renderFeaturedPlant = () => {
    if (isFeaturedLoading && !filteredFeaturedPlant) {
      return (
        <Card className="overflow-hidden bg-gradient-to-br from-emerald-500 to-teal-600">
          <CardContent className="p-6 text-white">
            <div className="space-y-4">
              <Skeleton className="h-6 w-48 bg-white/20" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="aspect-square rounded-lg overflow-hidden">
                  <Skeleton className="w-full h-full bg-white/20" />
                </div>
                <div className="space-y-4">
                  <Skeleton className="h-8 w-full bg-white/20" />
                  <Skeleton className="h-6 w-3/4 bg-white/20" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-full bg-white/20" />
                    <Skeleton className="h-4 w-full bg-white/20" />
                    <Skeleton className="h-4 w-2/3 bg-white/20" />
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      );
    }

    // Show empty state if no plant found after loading
    if (!filteredFeaturedPlant && !isFeaturedLoading) {
      const hasActiveFilters = Object.keys(filters).length > 0;
      
      return (
        <EmptyPlantState
          title={hasActiveFilters ? "No plants match your filters" : "Unable to load plant"}
          description={
            hasActiveFilters 
              ? "Try adjusting your filters or search criteria to discover plants."
              : "We're having trouble loading plants. Please try refreshing the page."
          }
          onClearFilters={hasActiveFilters ? handleClearFilters : undefined}
          onRefresh={() => loadFilteredFeaturedPlant(true, {})}
          suggestions={hasActiveFilters ? filterSuggestions : []}
          onApplySuggestion={hasActiveFilters ? handleFiltersChange : undefined}
          showActions={true}
        />
      );
    }

    const isInWishlist = filteredFeaturedPlant?.plant_id ? wishlistPlantIds.includes(Number(filteredFeaturedPlant.plant_id)) : false;

    return (
      <Card className="overflow-hidden bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg">
        <CardContent className="p-4 text-white">
            <div className="space-y-3">
            {/* Plant Explorer Header inside card */}
            <h2 className="text-lg md:text-xl font-semibold leading-snug text-white uppercase tracking-wider text-center">
              Plant Explorer
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="aspect-square rounded-lg overflow-hidden bg-white/10 backdrop-blur-sm relative group">
                <LazyImage
                  src={formatTBPlantImageUrl(filteredFeaturedPlant.default_image) || '/placeholder.svg'}
                  alt={filteredFeaturedPlant.common_name || 'Featured Plant'}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  fallbackSrc="/placeholder.svg"
                />
                <div className="absolute bottom-3 left-3">
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleWishlistToggle(filteredFeaturedPlant);
                    }}
                    variant="ghost"
                    size="sm"
                    className={`backdrop-blur-sm h-10 w-10 p-0 active:scale-95 transition-all duration-300 shadow-lg rounded-full ${
                      isInWishlist 
                        ? 'bg-white/90 hover:bg-white hover:scale-110' 
                        : 'bg-black/60 hover:bg-black/80 text-white border border-white/20 hover:scale-110'
                    }`}
                  >
                    <Heart className={`h-5 w-5 transition-colors duration-200 ${
                      isInWishlist ? 'fill-red-500 text-red-500' : 'text-white'
                    }`} />
                  </Button>
                </div>
                <div className="absolute bottom-3 right-3">
                  <Button
                    onClick={handleRefreshFeaturedPlant}
                    disabled={isFeaturedLoading || isRandomizing}
                    variant="ghost"
                    size="sm"
                    className="bg-black/60 backdrop-blur-sm hover:bg-blue-500/90 text-white hover:text-white border border-white/20 h-12 w-12 p-0 hover:scale-125 active:scale-95 active:bg-blue-600 hover:rotate-180 transition-all duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <RefreshCw className={`h-6 w-6 ${(isFeaturedLoading || isRandomizing) ? 'animate-spin' : ''}`} />
                  </Button>
                </div>
              </div>
              
              <div className="space-y-3">
                <div>
                  <h3 className="text-lg md:text-xl font-semibold leading-snug mb-1">
                    {filteredFeaturedPlant.common_name}
                  </h3>
                  <p className="text-base md:text-lg text-emerald-100 italic">
                    {filteredFeaturedPlant.scientific_name}
                  </p>
                </div>
                
                {/* Also Known As Section */}
                {filteredFeaturedPlant.other_names && Array.isArray(filteredFeaturedPlant.other_names) && filteredFeaturedPlant.other_names.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-medium uppercase tracking-wider text-emerald-100">
                      Also Known As
                    </h4>
                    <p className="text-xs leading-5 text-emerald-50">
                      {filteredFeaturedPlant.other_names.join(', ')}
                    </p>
                  </div>
                )}
                
                {/* Numbered Plant Facts from Database */}
                {featuredPlantFacts && featuredPlantFacts.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-medium uppercase tracking-wider text-emerald-100">
                      Plant Facts
                    </h4>
                    <ul className="space-y-2">
                      {featuredPlantFacts.map((fact, index) => (
                        <li key={index} className="text-xs leading-5 text-emerald-50 flex items-start gap-3">
                          <span className="flex-shrink-0 w-5 h-5 bg-white/20 text-white rounded-full flex items-center justify-center text-[10px] font-medium">
                            {index + 1}
                          </span>
                          <span className="flex-1">{fact}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                {/* Information Badges */}
                <div className="space-y-2">
                  <h4 className="text-xs font-medium uppercase tracking-wider text-emerald-100">
                    Key Information
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {filteredFeaturedPlant.plant_category && (
                      <div className="bg-orange-400/75 backdrop-blur-md rounded-lg p-1.5 border border-orange-300/60 inline-flex flex-col min-w-0 shadow-sm">
                        <div className="flex items-center gap-1 mb-0.5">
                          <Flower className="h-2.5 w-2.5 text-white flex-shrink-0" />
                           <span className="text-xs font-medium text-white">Category</span>
                        </div>
                        <p className="text-xs text-white leading-snug">{filteredFeaturedPlant.plant_category}</p>
                      </div>
                    )}
                    
                    {filteredFeaturedPlant.light_preferred && (
                      <div className="bg-amber-400/75 backdrop-blur-md rounded-lg p-1.5 border border-amber-300/60 inline-flex flex-col min-w-0 shadow-sm">
                        <div className="flex items-center gap-1 mb-0.5">
                          <Sun className="h-2.5 w-2.5 text-white flex-shrink-0" />
                           <span className="text-xs font-medium text-white">Light</span>
                        </div>
                        <p className="text-xs text-white leading-snug">{filteredFeaturedPlant.light_preferred}</p>
                      </div>
                    )}
                    
                    {filteredFeaturedPlant.when_to_water && (
                      <div className="bg-blue-400/75 backdrop-blur-md rounded-lg p-1.5 border border-blue-300/60 inline-flex flex-col min-w-0 shadow-sm">
                        <div className="flex items-center gap-1 mb-0.5">
                          <Droplets className="h-2.5 w-2.5 text-white flex-shrink-0" />
                           <span className="text-xs font-medium text-white">Water</span>
                        </div>
                        <p className="text-xs text-white leading-snug">{filteredFeaturedPlant.when_to_water}</p>
                      </div>
                    )}
                    
                    {filteredFeaturedPlant.growth_habit && (
                      <div className="bg-green-400/75 backdrop-blur-md rounded-lg p-1.5 border border-green-300/60 inline-flex flex-col min-w-0 shadow-sm">
                        <div className="flex items-center gap-1 mb-0.5">
                          <TreePine className="h-2.5 w-2.5 text-white flex-shrink-0" />
                           <span className="text-xs font-medium text-white">Growth</span>
                        </div>
                        <p className="text-xs text-white leading-snug">{filteredFeaturedPlant.growth_habit}</p>
                      </div>
                    )}
                    
                    {filteredFeaturedPlant.lifecycle_category && (
                      <div className="bg-purple-400/75 backdrop-blur-md rounded-lg p-1.5 border border-purple-300/60 inline-flex flex-col min-w-0 shadow-sm">
                        <div className="flex items-center gap-1 mb-0.5">
                          <Clock className="h-2.5 w-2.5 text-white flex-shrink-0" />
                           <span className="text-xs font-medium text-white">Lifecycle</span>
                        </div>
                        <p className="text-xs text-white leading-snug">{filteredFeaturedPlant.lifecycle_category}</p>
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Hardiness Zone Compatibility Badge */}
                {hardinessCompatibility && (
                  <div className="mb-3">
                    <HardinessZoneCompatibilityBadge 
                      compatibility={hardinessCompatibility} 
                      locationName={locationName}
                      className="backdrop-blur-sm"
                    />
                  </div>
                )}
                
                {/* Action Buttons */}
                <div className="flex flex-col gap-2">
                  <Button 
                    onClick={() => handlePlantClick(filteredFeaturedPlant)}
                    className="w-full bg-white/20 hover:bg-white/30 text-white border border-white/30 backdrop-blur-sm"
                    size="default"
                  >
                    <Eye className="h-4 w-4" />
                    View Plant Details
                  </Button>
                  <Button 
                    onClick={handleRefreshFeaturedPlant}
                    disabled={isFeaturedLoading || isRandomizing}
                    className="w-full bg-white/20 hover:bg-white/30 text-white border border-white/30 backdrop-blur-sm disabled:opacity-50 disabled:cursor-not-allowed"
                    size="default"
                  >
                    <RefreshCw className={`h-4 w-4 ${(isFeaturedLoading || isRandomizing) ? 'animate-spin' : ''}`} />
                    {(isFeaturedLoading || isRandomizing) ? 'Refreshing...' : 'Randomize Plant'}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };


  // Render popular plants
  const renderPopularPlants = () => {
    if (isPopularLoading) {
      return (
        <div className="space-y-4">
          <h3 className="text-lg md:text-xl font-semibold leading-snug">Popular Plants</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <div className="aspect-square">
                  <Skeleton className="w-full h-full" />
                </div>
                <CardContent className="p-3">
                  <Skeleton className="h-4 w-full mb-1" />
                  <Skeleton className="h-3 w-2/3" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-4 pb-2">
        <div>
          <h3 className="text-lg md:text-xl font-semibold leading-snug">Popular Plants</h3>
        </div>
      
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {popularPlants.map((plant) => {
            const isInWishlist = plant?.plant_id ? wishlistPlantIds.includes(plant.plant_id) : false;
            
            return (
              <Card 
                key={plant.plant_id} 
                className="overflow-hidden hover:shadow-md transition-all duration-200 cursor-pointer group"
                onClick={() => handlePlantClick(plant)}
              >
                <div className="aspect-square relative">
                  <LazyImage
                    src={formatTBPlantImageUrl(plant.default_image) || '/placeholder.svg'}
                    alt={plant.common_name || 'Plant'}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    fallbackSrc="/placeholder.svg"
                  />
                  <div className="absolute top-2 left-2">
                    <Button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleWishlistToggle(plant);
                      }}
                      variant="ghost"
                      size="sm"
                      className="bg-white/90 hover:bg-white text-gray-600 hover:text-red-600 h-8 w-8 p-0 hover:scale-110 transition-all duration-200"
                    >
                      <Heart className={`h-4 w-4 ${isInWishlist ? 'fill-red-500 text-red-500 animate-scale-in' : ''}`} />
                    </Button>
                  </div>
                  {plant.usage_count > 0 && (
                    <div className="absolute bottom-2 right-2 bg-orange-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                      <Star className="h-3 w-3" />
                      {plant.usage_count}
                    </div>
                  )}
                </div>
                <CardContent className="p-3 flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 text-sm line-clamp-1">
                      {plant.common_name}
                    </h4>
                    <p className="text-xs text-muted-foreground line-clamp-1 italic">
                      {plant.scientific_name}
                    </p>
                  </div>
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePlantClick(plant);
                    }}
                    variant="ghost"
                    size="sm"
                    className="bg-white hover:bg-gray-50 text-gray-600 hover:text-purple-600 h-8 w-8 p-0 hover:scale-110 transition-all duration-200 ml-2"
                  >
                    <Search className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 p-6 space-y-6 overflow-y-auto pb-32">
        {/* Featured Plant */}
        {renderFeaturedPlant()}
        
        {/* Filters */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Explore Filters</h2>
          </div>
          <div className="bg-background/50 border border-border rounded-lg p-3">
          <PlantFiltersComponent
            filters={filters}
            onFiltersChange={handleFiltersChange}
            onClearFilters={handleClearFilters}
            showFilterCounts={true}
            />
          </div>
        </div>
        
        {/* Popular Plants */}
        {showPopularPlants && renderPopularPlants()}
      </div>
    </div>
  );
};

export default EnhancedPlantExplorer;