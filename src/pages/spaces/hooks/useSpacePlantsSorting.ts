
import { useUIStore } from "@/store/useUIStore";

export const useSpacePlantsSorting = () => {
  const {
    spacePlantsSortConfig,
    setSpacePlantsSortConfig
  } = useUIStore();

  const handleSort = (key: string) => {
    console.log('🔄 Space handleSort called with key:', key, 'current config:', spacePlantsSortConfig);
    
    if (!spacePlantsSortConfig || spacePlantsSortConfig.key !== key) {
      // New sort field - start with ascending
      const newConfig = { key, direction: 'asc' as 'asc' | 'desc' };
      console.log('🔄 Setting new space sort config (new field):', newConfig);
      setSpacePlantsSortConfig(newConfig);
    } else {
      // Same field - toggle direction
      const newDirection: 'asc' | 'desc' = spacePlantsSortConfig.direction === 'asc' ? 'desc' : 'asc';
      const newConfig = { key, direction: newDirection };
      console.log('🔄 Setting new space sort config (toggle direction):', newConfig);
      setSpacePlantsSortConfig(newConfig);
    }
  };

  const handleSortDirection = () => {
    console.log('🔄 Space handleSortDirection called, current config:', spacePlantsSortConfig);
    
    if (spacePlantsSortConfig) {
      const newDirection: 'asc' | 'desc' = spacePlantsSortConfig.direction === 'asc' ? 'desc' : 'asc';
      const newConfig = { ...spacePlantsSortConfig, direction: newDirection };
      console.log('🔄 Toggling space sort direction:', newConfig);
      setSpacePlantsSortConfig(newConfig);
    }
  };

  const handleClearSort = () => {
    console.log('🔄 Clearing space sort config');
    setSpacePlantsSortConfig(null);
  };

  return {
    spacePlantsSortConfig,
    handleSort,
    handleSortDirection,
    handleClearSort
  };
};
