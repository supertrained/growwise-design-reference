
import { useState } from 'react';
import { Plant, PlantingSpace } from '@/types';

export const useGardenState = () => {
  const [spaces, setSpaces] = useState<PlantingSpace[]>([]);
  const [plants, setPlants] = useState<Plant[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  return {
    spaces,
    setSpaces,
    plants,
    setPlants,
    isLoading,
    setIsLoading
  };
};
