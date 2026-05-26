import React from 'react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '@/components/layout/AppLayout';
import PlantExplorer from '@/components/dashboard/PlantExplorer';

const PlantExplorerPage = () => {
  const navigate = useNavigate();
  
  const handlePlantSelect = (plant: any) => {
    if (plant?.plant_id) {
      navigate(`/plants/library/${plant.plant_id}`);
    }
  };

  // Scroll to top on mount - persistence is handled by EnhancedPlantExplorer internally
  React.useEffect(() => {
    const scrollTimer = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 150);
    return () => clearTimeout(scrollTimer);
  }, []);

  return (
    <AppLayout title="Plant Explorer" backgroundColor="bg-emerald-50">
      <PlantExplorer onSelectPlant={handlePlantSelect} />
    </AppLayout>
  );
};

export default PlantExplorerPage;
