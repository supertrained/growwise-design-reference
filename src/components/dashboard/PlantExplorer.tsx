import React from 'react';
import EnhancedPlantExplorer from './EnhancedPlantExplorer';

interface PlantExplorerProps {
  onSelectPlant?: (plant: any) => void;
  showHeader?: boolean;
  maxHeight?: string;
}

const PlantExplorer = ({ 
  onSelectPlant, 
  showHeader = true, 
  maxHeight = "100%" 
}: PlantExplorerProps) => {
  // Use the enhanced version with filters and search
  return (
    <EnhancedPlantExplorer 
      onSelectPlant={onSelectPlant}
      showHeader={showHeader}
      maxHeight={maxHeight}
    />
  );
};

export default PlantExplorer;