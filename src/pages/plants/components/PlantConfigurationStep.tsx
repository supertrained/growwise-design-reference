import React, { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { EnhancedSelect, EnhancedSelectContent, EnhancedSelectItem, EnhancedSelectTrigger, EnhancedSelectValue } from "@/components/ui/enhanced-select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Sprout, Calendar as CalendarLucide, AlertCircle, ArrowLeft } from "lucide-react";
import { format } from "date-fns";
import { PlantingSpace } from "@/types";
import SpaceDropdown from "@/components/plants/SpaceDropdown";
import { Alert, AlertDescription } from "@/components/ui/alert";
import HardinessZoneCompatibilityBadge from '@/components/plants/HardinessZoneCompatibilityBadge';
import { checkHardinessCompatibility } from '@/utils/hardinessZoneUtils';
import { useAuth } from "@/context/AuthContext";
import { useGardenLocationStore } from '@/store/useGardenLocationStore';
import type { TBPlant } from "@/services/hybridPlantService";
import type { TempNote } from "@/types/tempNote";
import AddPlantNotesSection from "./AddPlantNotesSection";
import { FormInfoIcon } from "@/components/ui/form-info-icon";
import GrowthStageInfoModal from "./GrowthStageInfoModal";

interface PlantConfigurationStepProps {
  selectedPlant: TBPlant | null;
  spaces: PlantingSpace[];
  selectedSpaceId: string;
  setSelectedSpaceId: (spaceId: string) => void;
  maturityStage: 'seed' | 'seedling' | 'young' | 'mature' | undefined;
  setMaturityStage: (stage: 'seed' | 'seedling' | 'young' | 'mature') => void;
  plantingDate: Date | undefined;
  setPlantingDate: (date: Date) => void;
  notes: TempNote[];
  onAddNote: (content: string) => void;
  onUpdateNote: (id: string, content: string) => void;
  onDeleteNote: (id: string) => void;
  isSpaceLocked: boolean;
  onBack?: () => void;
}

const PlantConfigurationStep = ({
  selectedPlant,
  spaces,
  selectedSpaceId,
  setSelectedSpaceId,
  maturityStage,
  setMaturityStage,
  plantingDate,
  setPlantingDate,
  notes,
  onAddNote,
  onUpdateNote,
  onDeleteNote,
  isSpaceLocked,
  onBack
}: PlantConfigurationStepProps) => {
  const { user } = useAuth();
  const { gardenLocation } = useGardenLocationStore();
  const [showGrowthStageInfo, setShowGrowthStageInfo] = useState(false);
  
  // Hardiness zone compatibility check - use store as source of truth
  const hardinessCompatibility = useMemo(() => {
    if (!selectedPlant) return null;
    return checkHardinessCompatibility(
      gardenLocation?.hardiness_zone,
      selectedPlant.hardiness_zone_min,
      selectedPlant.hardiness_zone_max
    );
  }, [selectedPlant, gardenLocation?.hardiness_zone]);

  const locationName = useMemo(() => {
    return gardenLocation?.hardiness_zone || null;
  }, [gardenLocation?.hardiness_zone]);

  // Format the image URL properly for base64 data
  const imageUrl = selectedPlant?.default_image 
    ? `data:image/jpeg;base64,${selectedPlant.default_image}`
    : null;

  const today = new Date();
  const minimumDate = new Date('1970-01-01');
  const isDateValid = plantingDate ? (plantingDate <= today && plantingDate >= minimumDate) : true;

  if (!selectedPlant) return null;

  return (
    <div className="space-y-6">
      {/* Plant Header Card - Mirroring PlantDetailsReviewStep */}
      <Card className="overflow-hidden shadow-sm border-border/40 transition-all duration-300 hover:shadow-md hover:border-border/60 animate-fade-in">
        {/* Full Width Hero Image */}
        {imageUrl && (
          <div className="w-full h-64 md:h-80 lg:h-96 bg-gray-100">
            <img 
              src={imageUrl} 
              alt={selectedPlant.common_name}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        
        {/* Plant Names Section */}
        <CardHeader className="text-center">
          <div className="space-y-2">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight leading-snug">
              {selectedPlant.common_name}
            </h2>
            {selectedPlant.scientific_name && (
              <p className="text-lg md:text-xl text-muted-foreground leading-7">
                <em>{selectedPlant.scientific_name}</em>
              </p>
            )}
            {selectedPlant.other_names && selectedPlant.other_names.length > 0 && (
              <p className="text-sm leading-5 text-muted-foreground">
                Also known as: {selectedPlant.other_names.join(", ")}
              </p>
            )}
            
            {/* Hardiness Zone Compatibility */}
            {hardinessCompatibility && (
              <div className="flex justify-center pt-2">
                <HardinessZoneCompatibilityBadge 
                  compatibility={hardinessCompatibility} 
                  locationName={locationName}
                />
              </div>
            )}
          </div>
        </CardHeader>
        
        {/* Action Buttons */}
        <CardContent>
          <div className="flex justify-center">
            {onBack && (
              <Button onClick={onBack} variant="outline" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Plant Details
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Location Selection */}
      <Card className="shadow-sm border-border/40 transition-all duration-300 hover:shadow-md hover:border-border/60 animate-fade-in [animation-delay:100ms]">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg font-semibold">
            <span className="text-primary">📍</span>
            Growing Location
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0 space-y-3">
          <Label htmlFor="space-select" className="text-sm font-medium">Select a space for your plant</Label>
          <SpaceDropdown 
            spaces={spaces} 
            selectedSpaceId={selectedSpaceId} 
            onSpaceSelect={setSelectedSpaceId} 
            selectedPlant={selectedPlant} 
            isDisabled={isSpaceLocked} 
          />
        </CardContent>
      </Card>

      {/* Growth Stage */}
      <Card className="shadow-sm border-border/40 transition-all duration-300 hover:shadow-md hover:border-border/60 animate-fade-in [animation-delay:200ms]">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg font-semibold">
            <Sprout className="h-5 w-5 text-primary" />
            Growth Stage
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0 space-y-3">
          <Label htmlFor="maturity-select" className="text-sm font-medium flex items-center gap-1.5">
            What stage is your plant currently in? <span className="text-destructive">*</span>
            <FormInfoIcon 
              onClick={() => setShowGrowthStageInfo(true)} 
              ariaLabel="Learn more about growth stages"
            />
          </Label>
          <EnhancedSelect value={maturityStage || ""} onValueChange={(value) => setMaturityStage(value as 'seed' | 'seedling' | 'young' | 'mature')}>
            <EnhancedSelectTrigger id="maturity-select" className={`h-10 text-sm ${!maturityStage ? 'text-muted-foreground' : ''}`}>
              <EnhancedSelectValue placeholder="Select growth stage" />
            </EnhancedSelectTrigger>
            <EnhancedSelectContent>
              <EnhancedSelectItem value="seed">Seed</EnhancedSelectItem>
              <EnhancedSelectItem value="seedling">Seedling</EnhancedSelectItem>
              <EnhancedSelectItem value="young">Young Plant</EnhancedSelectItem>
              <EnhancedSelectItem value="mature">Mature Plant</EnhancedSelectItem>
            </EnhancedSelectContent>
          </EnhancedSelect>
        </CardContent>
      </Card>

      {/* Planting Date */}
      <Card className="shadow-sm border-border/40 transition-all duration-300 hover:shadow-md hover:border-border/60 animate-fade-in [animation-delay:300ms]">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg font-semibold">
            <CalendarLucide className="h-5 w-5 text-primary" />
            Planting Date
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0 space-y-3">
          <Label className="text-sm font-medium">
            When did you plant or acquire this plant? <span className="text-destructive">*</span>
          </Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button 
                variant="outline" 
                className={`w-full justify-start text-left font-normal h-10 text-sm ${!isDateValid ? 'border-destructive text-destructive' : ''} ${!plantingDate ? 'text-muted-foreground' : ''}`}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {plantingDate ? format(plantingDate, "PPP") : "Select planting date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar 
                mode="single" 
                captionLayout="dropdown"
                fromYear={minimumDate.getFullYear()}
                toYear={today.getFullYear()}
                selected={plantingDate} 
                onSelect={date => date && setPlantingDate(date)} 
                disabled={date => date > today || date < minimumDate} 
                initialFocus 
                className="pointer-events-auto" 
              />
            </PopoverContent>
          </Popover>
          {!isDateValid && (
            <Alert className="mt-2">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="text-sm">
                Please select a date between 1970 and today.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Notes Section - Using Multi-Note Component */}
      <AddPlantNotesSection
        notes={notes}
        onAddNote={onAddNote}
        onUpdateNote={onUpdateNote}
        onDeleteNote={onDeleteNote}
      />

      {/* Growth Stage Info Modal */}
      <GrowthStageInfoModal 
        open={showGrowthStageInfo} 
        onOpenChange={setShowGrowthStageInfo} 
      />
    </div>
  );
};

export default PlantConfigurationStep;