
import { useState, useCallback } from 'react';

export const useSpaceExpansion = () => {
  const [expandedSpaces, setExpandedSpaces] = useState<Set<string>>(new Set());
  
  const toggleSpaceExpansion = useCallback((spaceId: string) => {
    setExpandedSpaces(prev => {
      const newSet = new Set(prev);
      if (newSet.has(spaceId)) {
        newSet.delete(spaceId);
      } else {
        newSet.add(spaceId);
      }
      return newSet;
    });
  }, []);

  const isSpaceExpanded = useCallback((spaceId: string) => {
    return expandedSpaces.has(spaceId);
  }, [expandedSpaces]);

  return {
    toggleSpaceExpansion,
    isSpaceExpanded
  };
};
