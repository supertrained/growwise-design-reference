
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Upload, ImageIcon } from 'lucide-react';

const PlantImageUploader = () => {
  const { user } = useAuth();
  const [isUploading, setIsUploading] = useState(false);

  const createPlantImages = async () => {
    setIsUploading(true);
    try {
      // First, ensure the bucket exists
      const { data: buckets } = await supabase.storage.listBuckets();
      const plantImagesBucket = buckets?.find(bucket => bucket.name === 'plant-images');
      
      if (!plantImagesBucket) {
        // Create the bucket if it doesn't exist
        const { error: bucketError } = await supabase.storage.createBucket('plant-images', {
          public: true,
          fileSizeLimit: 5242880, // 5MB
          allowedMimeTypes: ['image/png', 'image/svg+xml', 'image/jpeg']
        });
        
        if (bucketError) {
          console.error('Error creating bucket:', bucketError);
          return;
        }
      }

      // Create high-quality plant images with proper colors and styling
      const plantImages = [
        { 
          name: 'tomato.png', 
          color: '#ff4757', 
          plant: '🍅 Tomato',
          bgColor: '#ff6b6b'
        },
        { 
          name: 'basil.png', 
          color: '#2ed573', 
          plant: '🌿 Basil',
          bgColor: '#51cf66'
        },
        { 
          name: 'lavender.png', 
          color: '#a55eea', 
          plant: '💜 Lavender',
          bgColor: '#9775fa'
        },
        { 
          name: 'snake-plant.png', 
          color: '#26de81', 
          plant: '🐍 Snake Plant',
          bgColor: '#37b24d'
        },
        { 
          name: 'strawberry.png', 
          color: '#ff3838', 
          plant: '🍓 Strawberry',
          bgColor: '#ff8787'
        }
      ];

      let successCount = 0;

      for (const image of plantImages) {
        // Create a more attractive SVG with gradients and better styling
        const svgContent = `
          <svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="bg-${image.name}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style="stop-color:${image.bgColor};stop-opacity:1" />
                <stop offset="100%" style="stop-color:${image.color};stop-opacity:1" />
              </linearGradient>
              <filter id="shadow">
                <feDropShadow dx="2" dy="2" stdDeviation="3" flood-opacity="0.3"/>
              </filter>
            </defs>
            <rect width="400" height="300" fill="url(#bg-${image.name})"/>
            <circle cx="200" cy="120" r="60" fill="rgba(255,255,255,0.2)" filter="url(#shadow)"/>
            <text x="200" y="130" text-anchor="middle" dominant-baseline="middle" fill="white" font-family="Arial, sans-serif" font-size="32" font-weight="bold" filter="url(#shadow)">${image.plant}</text>
            <text x="200" y="220" text-anchor="middle" dominant-baseline="middle" fill="rgba(255,255,255,0.9)" font-family="Arial, sans-serif" font-size="18" font-weight="500">Garden Fresh</text>
          </svg>
        `;
        
        const blob = new Blob([svgContent], { type: 'image/svg+xml' });
        const file = new File([blob], image.name, { type: 'image/svg+xml' });

        try {
          // Get user session for authentication
          const { data: { session } } = await supabase.auth.getSession();
          if (!session?.access_token) {
            console.error('No valid session found');
            continue;
          }

          // Use the secure validate-and-upload-image edge function
          const response = await fetch('/api/functions/v1/validate-and-upload-image', {
            method: 'POST',
            headers: {
              'x-filename': image.name,
              'authorization': `Bearer ${session.access_token}`,
            },
            body: file,
          });
          
          if (!response.ok) {
            const errorData = await response.json();
            console.error(`Error uploading ${image.name}:`, errorData.error);
          } else {
            console.log(`Successfully uploaded ${image.name}`);
            successCount++;
          }
        } catch (uploadError) {
          console.error(`Failed to upload ${image.name}:`, uploadError);
        }
      }

      if (successCount > 0) {
        console.log(`Successfully created ${successCount} plant images.`);
      } else {
        console.log("Could not create plant images. Please try again.");
      }
    } catch (error) {
      console.error('Error creating plant images:', error);
    } finally {
      setIsUploading(false);
    }
  };

  if (!user) return null;

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ImageIcon className="h-5 w-5" />
          Create Plant Images
        </CardTitle>
        <CardDescription>
          Upload beautiful plant images to the storage bucket for your garden library
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button
          onClick={createPlantImages}
          disabled={isUploading}
          className="w-full"
        >
          {isUploading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Upload className="mr-2 h-4 w-4" />
          )}
          {isUploading ? 'Creating Images...' : 'Create Plant Images'}
        </Button>
      </CardContent>
    </Card>
  );
};

export default PlantImageUploader;
