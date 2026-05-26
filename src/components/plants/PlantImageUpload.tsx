
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { uploadPlantImage, deletePlantImage } from '@/utils/plantImageUtils';
import { enhancedPlantsService } from '@/services/enhancedPlantsService';
import { Upload, Image, Trash2 } from 'lucide-react';

interface PlantImageUploadProps {
  plantName: string;
  plantId: string;
  currentImageUrl?: string;
  onImageUploaded?: (imageUrl: string) => void;
}

const PlantImageUpload = ({ plantName, plantId, currentImageUrl, onImageUploaded }: PlantImageUploadProps) => {
  const [isUploading, setIsUploading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const allowedTypes = ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'];
      const maxSize = 5 * 1024 * 1024;
      
      if (!allowedTypes.includes(file.type)) {
        console.error(`Invalid file type: ${file.type}`);
        return;
      }

      if (file.size > maxSize) {
        console.error(`File too large: ${(file.size / 1024 / 1024).toFixed(2)}MB`);
        return;
      }

      if (file.size === 0) {
        console.error('Empty file');
        return;
      }

      const fileName = file.name.toLowerCase();
      const suspiciousPatterns = ['.exe', '.bat', '.cmd', '.scr', '.pif', '.js', '.vbs', '.jar'];
      if (suspiciousPatterns.some(pattern => fileName.includes(pattern))) {
        console.error('Invalid file');
        return;
      }

      setSelectedFile(file);
      console.log(`File selected: ${file.name}`);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    try {
      const imageUrl = await uploadPlantImage(selectedFile, plantName, plantId);
      
      if (imageUrl) {
        await enhancedPlantsService.updatePlantImage(plantId, imageUrl);
        console.log('Image uploaded successfully');
        onImageUploaded?.(imageUrl);
        setSelectedFile(null);
        
        const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
        if (fileInput) fileInput.value = '';
      } else {
        console.error('Upload failed');
      }
    } catch (error) {
      console.error('Upload error:', error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const success = await deletePlantImage(plantId, currentImageUrl);
      
      if (success) {
        await enhancedPlantsService.updatePlantImage(plantId, null);
        console.log('Image removed');
        onImageUploaded?.('');
      } else {
        console.error('Delete failed');
      }
    } catch (error) {
      console.error('Delete error:', error);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Image className="h-4 w-4" />
        <span className="text-sm font-medium">Change Plant Image</span>
      </div>
      
      <div className="flex gap-2">
        <Input
          type="file"
          accept=".png,.jpg,.jpeg,.webp,.svg,image/png,image/jpeg,image/webp,image/svg+xml"
          onChange={handleFileSelect}
          disabled={isUploading}
          className="flex-1"
        />
        
        <Button
          onClick={handleUpload}
          disabled={!selectedFile || isUploading}
          size="sm"
        >
          <Upload className="h-4 w-4 mr-2" />
          {isUploading ? 'Uploading...' : 'Upload'}
        </Button>

        {currentImageUrl && (
          <Button
            onClick={handleDelete}
            disabled={isDeleting}
            variant="outline"
            size="sm"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            {isDeleting ? 'Removing...' : 'Reset'}
          </Button>
        )}
      </div>
      
      {selectedFile && (
        <div className="text-sm text-gray-600">
          Selected: {selectedFile.name} ({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)
        </div>
      )}
    </div>
  );
};

export default PlantImageUpload;
