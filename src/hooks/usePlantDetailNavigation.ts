
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useNavigationStore } from "@/store/useNavigationStore";
import { useSwipeNavigation } from "@/hooks/useSwipeNavigation";
import { useEnhancedGardenStore } from "@/store/useEnhancedGardenStore";
import { preloadPlantImage } from "@/utils/plantImageUtils";

export const usePlantDetailNavigation = (plantId: string | undefined) => {
  const navigate = useNavigate();
  const { getNextPlantId, getPreviousPlantId } = useNavigationStore();
  const { plants } = useEnhancedGardenStore();
  const [isNavigating, setIsNavigating] = useState(false);

  // Preload adjacent plant images when component mounts
  useEffect(() => {
    if (!plantId || plants.length === 0) return;

    const preloadAdjacentImages = async () => {
      const nextId = getNextPlantId(plantId);
      const prevId = getPreviousPlantId(plantId);
      
      const preloadPromises = [];
      
      if (nextId) {
        const nextPlant = plants.find(p => p.id === nextId);
        if (nextPlant) {
          preloadPromises.push(preloadPlantImage(nextPlant));
        }
      }
      
      if (prevId) {
        const prevPlant = plants.find(p => p.id === prevId);
        if (prevPlant) {
          preloadPromises.push(preloadPlantImage(prevPlant));
        }
      }
      
      // Don't wait for preloading to complete, just start it
      Promise.all(preloadPromises).catch(console.error);
    };

    preloadAdjacentImages();
  }, [plantId, plants, getNextPlantId, getPreviousPlantId]);

  const handleNextPlant = async () => {
    if (!plantId || isNavigating) return;
    
    const nextId = getNextPlantId(plantId);
    if (nextId) {
      setIsNavigating(true);
      console.log('Navigating to next plant:', nextId);
      
      // Small delay to prevent rapid clicking
      setTimeout(() => {
        navigate(`/plants/${nextId}`, { replace: true });
        setIsNavigating(false);
      }, 100);
    }
  };

  const handlePreviousPlant = async () => {
    if (!plantId || isNavigating) return;
    
    const prevId = getPreviousPlantId(plantId);
    if (prevId) {
      setIsNavigating(true);
      console.log('Navigating to previous plant:', prevId);
      
      // Small delay to prevent rapid clicking
      setTimeout(() => {
        navigate(`/plants/${prevId}`, { replace: true });
        setIsNavigating(false);
      }, 100);
    }
  };

  // Set up swipe navigation for mobile
  useSwipeNavigation({
    onSwipeLeft: handleNextPlant,
    onSwipeRight: handlePreviousPlant,
  });

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (isNavigating) return; // Prevent navigation during transition
      
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePreviousPlant();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNextPlant();
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [plantId, isNavigating]);

  return {
    handleNextPlant,
    handlePreviousPlant,
    isNavigating
  };
};
