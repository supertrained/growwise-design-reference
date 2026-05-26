import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useGarden } from '@/context/GardenContext';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Upload } from 'lucide-react';
import PlantImageUploader from './PlantImageUploader';
import PlantImageSeeder from './PlantImageSeeder';

const DataSeeder = () => {
  const { user } = useAuth();
  const { spaces, plants, seedUserData } = useGarden();
  const [isSeeding, setIsSeeding] = useState(false);
  const [isSeedingPlantLibrary, setIsSeedingPlantLibrary] = useState(false);
  const [hasData, setHasData] = useState(false);
  const [plantLibraryExists, setPlantLibraryExists] = useState(false);

  useEffect(() => {
    setHasData(spaces.length > 0 || plants.length > 0);
  }, [spaces, plants]);

  useEffect(() => {
    const checkPlantLibrary = async () => {
      try {
        const { data, error } = await supabase
          .from('plant_library')
          .select('id')
          .limit(1);
        
        if (!error && data && data.length > 0) {
          setPlantLibraryExists(true);
        }
      } catch (error) {
        console.error('Error checking plant library:', error);
      }
    };

    checkPlantLibrary();
  }, []);

  const handleSeedPlantLibrary = async () => {
    setIsSeedingPlantLibrary(true);
    try {
      // Call the edge function to verify plant library data
      const { data, error } = await supabase.functions.invoke('seed-plant-data');
      
      if (error) {
        console.error('Error calling seed function:', error);
        throw error;
      }

      console.log('Plant library check result:', data);
      
      // Refresh the plant library status
      const { data: libraryData } = await supabase
        .from('plant_library')
        .select('id')
        .limit(1);
      
      if (libraryData && libraryData.length > 0) {
        setPlantLibraryExists(true);
      }
    } catch (error) {
      console.error('Error in handleSeedPlantLibrary:', error);
    } finally {
      setIsSeedingPlantLibrary(false);
    }
  };

  const handleSeedUserData = async () => {
    if (!user) return;
    
    setIsSeeding(true);
    try {
      await seedUserData();
      console.log('User data seeded successfully');
    } catch (error) {
      console.error('Error seeding user data:', error);
    } finally {
      setIsSeeding(false);
    }
  };

  if (!user) return null;

  return (
    <>
      <PlantImageSeeder />
      <PlantImageUploader />
      
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Setup Your Garden Data
          </CardTitle>
          <CardDescription>
            Initialize your garden with plant library and sample data
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              onClick={handleSeedPlantLibrary}
              disabled={isSeedingPlantLibrary}
              variant="outline"
              className="flex-1"
            >
              {isSeedingPlantLibrary ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Upload className="mr-2 h-4 w-4" />
              )}
              {plantLibraryExists ? 'Plant Library Ready' : 'Check Plant Library'}
            </Button>
            
            <Button
              onClick={handleSeedUserData}
              disabled={isSeeding || hasData}
              className="flex-1"
            >
              {isSeeding ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Upload className="mr-2 h-4 w-4" />
              )}
              {hasData ? 'Data Already Exists' : 'Create Sample Data'}
            </Button>
          </div>
          
          <p className="text-sm text-muted-foreground">
            {plantLibraryExists 
              ? "Plant library data is available. Create placeholder images, upload custom ones, then create sample garden data."
              : "The plant library has been seeded via SQL migration. You can now create images and sample garden data."
            }
          </p>
        </CardContent>
      </Card>
    </>
  );
};

export default DataSeeder;
