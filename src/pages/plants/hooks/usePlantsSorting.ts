
import { useUIStore } from "@/store/useUIStore";

export const usePlantsSorting = () => {
  const {
    plantsSortConfig,
    setPlantsSortConfig
  } = useUIStore();

  const handleSort = (key: string) => {
    console.log('🔄 handleSort called with key:', key, 'current config:', plantsSortConfig);
    
    if (!plantsSortConfig || plantsSortConfig.key !== key) {
      // New sort field - start with ascending
      const newConfig = { key, direction: 'asc' as 'asc' | 'desc' };
      console.log('🔄 Setting new sort config (new field):', newConfig);
      setPlantsSortConfig(newConfig);
    } else {
      // Same field - toggle direction
      const newDirection: 'asc' | 'desc' = plantsSortConfig.direction === 'asc' ? 'desc' : 'asc';
      const newConfig = { key, direction: newDirection };
      console.log('🔄 Setting new sort config (toggle direction):', newConfig);
      setPlantsSortConfig(newConfig);
    }
  };

  const handleSortDirection = () => {
    console.log('🔄 handleSortDirection called, current config:', plantsSortConfig);
    
    if (plantsSortConfig) {
      const newDirection: 'asc' | 'desc' = plantsSortConfig.direction === 'asc' ? 'desc' : 'asc';
      const newConfig = { ...plantsSortConfig, direction: newDirection };
      console.log('🔄 Toggling sort direction:', newConfig);
      setPlantsSortConfig(newConfig);
    }
  };

  const handleClearSort = () => {
    console.log('🔄 Clearing sort config');
    setPlantsSortConfig(null);
  };

  return {
    plantsSortConfig,
    handleSort,
    handleSortDirection,
    handleClearSort
  };
};
