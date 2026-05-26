
import { lazy } from 'react';

// Lazy load main pages for better performance
export const LazyPlants = lazy(() => import('./plants/Plants'));
export const LazyAddPlant = lazy(() => import('./plants/AddPlant'));
export const LazyEditPlant = lazy(() => import('./plants/EditPlant'));
export const LazyPlantDetail = lazy(() => import('./plants/PlantDetail'));
export const LazyPlantLibraryDetail = lazy(() => import('./plants/PlantLibraryDetail'));
export const LazySpaces = lazy(() => import('./spaces/Spaces'));
export const LazyAddSpace = lazy(() => import('./spaces/AddSpace'));
export const LazyEditSpace = lazy(() => import('./spaces/EditSpace'));
export const LazySpaceDetail = lazy(() => import('./spaces/SpaceDetail'));
export const LazyProfile = lazy(() => import('./Profile'));
export const LazySettings = lazy(() => import('./Settings'));
export const LazyAICompanion = lazy(() => import('./AICompanion'));
export const LazyGardenAI = lazy(() => import('./GardenAI'));
export const LazyPlantExplorer = lazy(() => import('./PlantExplorer'));
export const LazyGarden = lazy(() => import('./Garden'));
