
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Upload, ImageIcon } from 'lucide-react';
import { setupPlantImagesStorage } from '@/utils/setupPlantImages';

const PlantImageSetup = () => {
  const [isUploading, setIsUploading] = useState(false);

  const handleSetupImages = async () => {
    setIsUploading(true);
    try {
      const success = await setupPlantImagesStorage();
      
      if (success) {
        console.log('Plant images setup complete!');
        // Force refresh to see new images
        window.location.reload();
      } else {
        console.error('Setup failed - Could not setup plant images');
      }
    } catch (error) {
      console.error('Error setting up plant images:', error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ImageIcon className="h-5 w-5" />
          Fix Plant Images
        </CardTitle>
        <CardDescription>
          Upload beautiful plant images to fix the display issues throughout the app
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button
          onClick={handleSetupImages}
          disabled={isUploading}
          className="w-full"
        >
          {isUploading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Upload className="mr-2 h-4 w-4" />
          )}
          {isUploading ? 'Setting up Images...' : 'Setup Plant Images'}
        </Button>
      </CardContent>
    </Card>
  );
};

export default PlantImageSetup;
