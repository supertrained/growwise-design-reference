
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Upload, ImageIcon } from 'lucide-react';

const PlantImageSeeder = () => {
  const { user } = useAuth();
  const [isSeeding, setIsSeeding] = useState(false);

  const createPlaceholderImages = async () => {
    setIsSeeding(true);
    try {
      // Create placeholder SVG images for common plants
      const plantImages = [
        { name: 'tomato.png', color: '#ff6b6b', plant: 'Tomato' },
        { name: 'basil.png', color: '#51cf66', plant: 'Basil' },
        { name: 'lavender.png', color: '#9775fa', plant: 'Lavender' },
        { name: 'snake-plant.png', color: '#37b24d', plant: 'Snake Plant' },
        { name: 'strawberry.png', color: '#ff8787', plant: 'Strawberry' }
      ];

      let successCount = 0;

      for (const image of plantImages) {
        // Create a simple SVG placeholder
        const svgContent = `
          <svg width="300" height="200" xmlns="http://www.w3.org/2000/svg">
            <rect width="300" height="200" fill="${image.color}"/>
            <text x="150" y="100" text-anchor="middle" dominant-baseline="middle" fill="white" font-family="Arial" font-size="24">${image.plant}</text>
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
        console.log(`Successfully created ${successCount} placeholder images for plants.`);
      } else {
        console.log("Could not create placeholder images. The storage bucket may not exist.");
      }
    } catch (error) {
      console.error('Error creating placeholder images:', error);
    } finally {
      setIsSeeding(false);
    }
  };

  if (!user) return null;

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ImageIcon className="h-5 w-5" />
          Create Placeholder Plant Images
        </CardTitle>
        <CardDescription>
          Create placeholder images for common plants in your garden library
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button
          onClick={createPlaceholderImages}
          disabled={isSeeding}
          className="w-full"
        >
          {isSeeding ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Upload className="mr-2 h-4 w-4" />
          )}
          {isSeeding ? 'Creating Images...' : 'Create Placeholder Images'}
        </Button>
      </CardContent>
    </Card>
  );
};

export default PlantImageSeeder;
