
import { supabase } from '@/integrations/supabase/client';

export const setupPlantImagesStorage = async () => {
  
  try {
    // Define the plant images with their corresponding uploaded file paths
    const plantImages = [
      { 
        name: 'sweet-basil.png', 
        uploadPath: '/lovable-uploads/9341e3b3-9d3a-4e64-a980-9f989270549a.png',
        title: 'Sweet Basil'
      },
      { 
        name: 'english-lavender.png', 
        uploadPath: '/lovable-uploads/b185e47c-0360-415c-be9c-c610c663240d.png',
        title: 'English Lavender'
      },
      { 
        name: 'snake-plant.png', 
        uploadPath: '/lovable-uploads/354601fb-ff11-401d-9c95-605086e5bc53.png',
        title: 'Snake Plant'
      },
      { 
        name: 'strawberry.png', 
        uploadPath: '/lovable-uploads/093f829c-f0f6-45a7-8d19-d40d4fcdeee2.png',
        title: 'Strawberry'
      },
      { 
        name: 'alpine-strawberry.png', 
        uploadPath: '/lovable-uploads/093f829c-f0f6-45a7-8d19-d40d4fcdeee2.png',
        title: 'Alpine Strawberry'
      },
      { 
        name: 'tomato.png', 
        uploadPath: '/lovable-uploads/28646ead-e682-42e0-a399-f9d3c2b6df0a.png',
        title: 'Tomato'
      }
    ];

    let successCount = 0;

    for (const image of plantImages) {
      try {
        // Fetch the image from the uploaded file
        const response = await fetch(image.uploadPath);
        if (!response.ok) {
          // Failed to fetch image
          continue;
        }

        const blob = await response.blob();
        const file = new File([blob], image.name, { type: 'image/png' });

        const { error } = await supabase.storage
          .from('plant-images')
          .upload(image.name, file, {
            cacheControl: '3600',
            upsert: true
          });

        if (error) {
          // Error uploading image
        } else {
          successCount++;
        }
      } catch (uploadError) {
        // Failed to upload image
      }
    }

    return successCount > 0;
  } catch (error) {
    // Error setting up plant images
    return false;
  }
};
