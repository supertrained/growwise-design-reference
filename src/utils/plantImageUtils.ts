
import { Plant } from "@/types";
import { supabase } from "@/integrations/supabase/client";
import { logger } from './logger';

// Format base64 image data for TBPlant images
export const formatTBPlantImageUrl = (imageData?: string | null): string | null => {
  console.log('🔍 [DEBUG] formatTBPlantImageUrl called with:', {
    hasData: !!imageData,
    dataLength: imageData?.length,
    dataType: typeof imageData,
    startsWithHTTP: imageData?.startsWith('http'),
    startsWithData: imageData?.startsWith('data:'),
    firstChars: imageData?.substring(0, 50)
  });
  
  if (!imageData) {
    console.log('🔍 [DEBUG] No image data provided');
    return null;
  }
  
  // Trim whitespace that might interfere with processing
  const trimmedData = imageData.trim();
  
  // If it's already a proper URL, return as-is
  if (trimmedData.startsWith('http') || trimmedData.startsWith('data:')) {
    console.log('🔍 [DEBUG] Image data is already a URL');
    return trimmedData;
  }
  
  // If it looks like base64 data (more robust pattern matching)
  if (trimmedData.match(/^[A-Za-z0-9+/].*[=]*$/)) {
    const result = `data:image/jpeg;base64,${trimmedData}`;
    console.log('🔍 [DEBUG] Converted base64 to data URL, first 100 chars:', result.substring(0, 100));
    return result;
  }
  
  console.log('🔍 [DEBUG] Image data format not recognized, data:', trimmedData.substring(0, 100));
  return null;
};

export const getPlantImageUrl = (plant: Plant, size: 'small' | 'medium' | 'large' = 'medium'): string => {
  console.log('🖼️ [DEBUG] Getting plant image for:', plant.plant_name, {
    hasCustomImage: !!plant.custom_image_url,
    hasPlantDataImage: !!plant.plant_data?.default_image,
    plantDataImageType: typeof plant.plant_data?.default_image,
    plantDataImageLength: plant.plant_data?.default_image ? String(plant.plant_data.default_image).length : 0,
    plantDataImageSample: plant.plant_data?.default_image ? String(plant.plant_data.default_image).substring(0, 50) : null,
    hasLibraryImage: !!plant.plant_library?.image_url,
    fullPlantData: plant.plant_data
  });
  
  // Priority 1: Custom uploaded image
  if (plant.custom_image_url) {
    console.log('🖼️ [DEBUG] Using custom uploaded image:', plant.custom_image_url);
    return plant.custom_image_url;
  }
  
  // Priority 2: TB Plants base64 image data
  if (plant.plant_data?.default_image && typeof plant.plant_data.default_image === 'string') {
    console.log('🖼️ [DEBUG] Found TB Plants image data, attempting to format...');
    const formattedUrl = formatTBPlantImageUrl(plant.plant_data.default_image);
    if (formattedUrl) {
      console.log('🖼️ [DEBUG] Successfully formatted TB Plants image');
      return formattedUrl;
    } else {
      console.log('🖼️ [DEBUG] Failed to format TB Plants image data');
    }
  } else {
    console.log('🖼️ [DEBUG] No TB Plants image data found');
  }
  
  // No image available - return empty data URL to show placeholder
  console.log('🖼️ [DEBUG] No image available for plant:', plant.plant_name);
  return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk0OTQ5NCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg==';
};

export const handlePlantImageError = (
  e: React.SyntheticEvent<HTMLImageElement>, 
  plant: Plant
) => {
  const target = e.target as HTMLImageElement;
  console.log('🖼️ [ERROR] Image failed to load for:', plant.plant_name, 'src:', target.src);
  
  // Only show placeholder on error - no cartoon fallbacks
  target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk0OTQ5NCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg==';
};

// Upload plant image using the secure validate-and-upload-image edge function
export const uploadPlantImage = async (
  file: File,
  plantName: string,
  plantId: string
): Promise<string | null> => {
  try {
    const fileExt = file.name.split('.').pop();
    const fileName = `${plantId}-${Date.now()}.${fileExt}`;
    
    // Create form data for the upload
    const formData = new FormData();
    formData.append('file', file);
    
    // Call the edge function for secure file validation and upload
    const response = await fetch('/api/functions/v1/validate-and-upload-image', {
      method: 'POST',
      headers: {
        'x-filename': fileName,
      },
      body: file,
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      logger.error('Upload error', { error: errorData.error });
      return null;
    }
    
    const data = await response.json();
    return data.url;
  } catch (error) {
    logger.error('Upload error', { error });
    return null;
  }
};

// Delete plant image from Supabase Storage
export const deletePlantImage = async (
  plantId: string,
  imageUrl?: string
): Promise<boolean> => {
  try {
    if (!imageUrl) return true;

    // Extract file path from URL
    const urlParts = imageUrl.split('/');
    const fileName = urlParts[urlParts.length - 1];
    const filePath = `plants/${fileName}`;

    const { error } = await supabase.storage
      .from('plant-images')
      .remove([filePath]);

    if (error) {
      logger.error('Delete error', { error });
      return false;
    }

    return true;
  } catch (error) {
    logger.error('Delete error', { error });
    return false;
  }
};

// Preload plant image for better navigation performance
export const preloadPlantImage = async (plant: Plant): Promise<void> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const imageUrl = getPlantImageUrl(plant, 'medium');
    
    img.onload = () => {
      resolve();
    };
    
    img.onerror = () => {
      reject();
    };
    
    img.src = imageUrl;
  });
};
