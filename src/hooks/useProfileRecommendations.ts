import { useState, useEffect } from 'react';
import { CuratedProfile, getProfileRecommendations, getCuratedProfiles } from '@/data/curatedProfiles';

interface UseProfileRecommendationsProps {
  userSpaces: any[];
  gardenLocation: any;
  recentlyUsedProfiles?: string[];
}

export const useProfileRecommendations = ({
  userSpaces,
  gardenLocation,
  recentlyUsedProfiles = []
}: UseProfileRecommendationsProps) => {
  const [recommendations, setRecommendations] = useState<CuratedProfile[]>([]);
  const [allCuratedProfiles, setAllCuratedProfiles] = useState<CuratedProfile[]>([]);

  useEffect(() => {
    const curated = getCuratedProfiles(gardenLocation, userSpaces);
    const recommended = getProfileRecommendations(userSpaces, gardenLocation, recentlyUsedProfiles);
    
    setAllCuratedProfiles(curated);
    setRecommendations(recommended);
  }, [userSpaces, gardenLocation, recentlyUsedProfiles]);

  const getSeasonalProfiles = () => {
    return allCuratedProfiles.filter(profile => profile.isSeasonBased);
  };

  const getLocationBasedProfiles = () => {
    return allCuratedProfiles.filter(profile => profile.isLocationBased);
  };

  const getProfilesByCategory = (category: string) => {
    const categoryMap: Record<string, string[]> = {
      'indoor': ['indoor-garden', 'air-purifiers', 'beginner-friendly'],
      'outdoor': ['outdoor-seasonal', 'pollinator-garden', 'edible-garden'],
      'seasonal': ['plant-now', 'outdoor-seasonal'],
      'beginner': ['beginner-friendly', 'low-maintenance', 'herb-garden'],
      'edible': ['edible-garden', 'herb-garden'],
      'decorative': ['flower-power', 'air-purifiers', 'indoor-garden']
    };

    const profileIds = categoryMap[category] || [];
    return allCuratedProfiles.filter(profile => profileIds.includes(profile.id));
  };

  return {
    recommendations,
    allCuratedProfiles,
    getSeasonalProfiles,
    getLocationBasedProfiles,
    getProfilesByCategory
  };
};