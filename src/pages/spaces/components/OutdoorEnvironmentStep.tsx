import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import {
  Form,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { outdoorEnvironmentSchema } from "../schemas/addSpaceSchemas";
import { useMeasurements } from "@/hooks/useMeasurements";
import PhysicalSpaceSliders from "./PhysicalSpaceSliders";
import SoilAndGrowingMediumSliders from "./SoilAndGrowingMediumSliders";
import WaterManagementSliders from "./WaterManagementSliders";
import EnvironmentalConditionsSliders from "./EnvironmentalConditionsSliders";
import { IncompleteFieldsDialog } from "./IncompleteFieldsDialog";

interface OutdoorEnvironmentStepProps {
  onSubmit: (data: z.infer<typeof outdoorEnvironmentSchema>) => void;
  onBack: () => void;
  defaultValues?: any;
}

const OutdoorEnvironmentStep = ({ onSubmit, onBack, defaultValues }: OutdoorEnvironmentStepProps) => {
  const { convertInputToStandardUnit } = useMeasurements();
  const [showCustomDimensions, setShowCustomDimensions] = useState(defaultValues?.size === "custom");
const [savedCustomDimensions, setSavedCustomDimensions] = useState<{width: number, depth: number} | null>(
    defaultValues?.size_dimensions ? {
      width: Math.round(defaultValues.size_dimensions.width),
      depth: Math.round(defaultValues.size_dimensions.depth)
    } : null
  );
  const [showIncompleteDialog, setShowIncompleteDialog] = useState(false);
  const [missingFields, setMissingFields] = useState<{ name: string; explanation: string }[]>([]);
  const [highlightMissing, setHighlightMissing] = useState(false);
  
  console.log("OutdoorEnvironmentStep - Rendered with defaultValues:", defaultValues);
  
  const form = useForm<z.infer<typeof outdoorEnvironmentSchema>>({
    resolver: zodResolver(outdoorEnvironmentSchema),
    defaultValues: defaultValues || {
      size: "",
      size_dimensions: {
        width: undefined,
        depth: undefined,
        diameter: undefined,
        container_depth: undefined,
        units: undefined,
      },
      ground_type: "",
      slope_grade: undefined,
      container_diameter: "",
      container_depth: "",
      custom_diameter_value: undefined,
      custom_depth_value: undefined,
      container_height: undefined,
      container_width: undefined,
      container_material: "",
      container_has_drainage: false,
      soil_type: "",
      soil_ph: undefined,
      soil_depth: undefined,
      rain_exposure: undefined,
      irrigation: "",
      water_retention: undefined,
      light_distribution: undefined,
      wind_level: undefined,
    },
  });

  // Reset form when defaultValues change (for edit mode pre-filling)
  useEffect(() => {
    if (defaultValues && Object.keys(defaultValues).length > 0) {
      form.reset(defaultValues);
    }
  }, [defaultValues]);

  console.log("OutdoorEnvironmentStep - Current form values:", form.getValues());
  console.log("OutdoorEnvironmentStep - Form errors:", form.formState.errors);

  const handleSizeChange = (value: string) => {
    console.log("OutdoorEnvironmentStep - Size changed to:", value);
    form.setValue("size", value);
    // Always show custom dimensions when "custom" is selected, even if there are saved dimensions
    setShowCustomDimensions(value === "custom");
  };

  const handleCustomDimensionsSubmit = () => {
    const width = form.getValues("size_dimensions")?.width;
    const depth = form.getValues("size_dimensions")?.depth;
    
    console.log("OutdoorEnvironmentStep - Custom dimensions submitted:", { width, depth });
    
    if (width && depth) {
      // Convert to standard units and calculate area
      const widthInStandard = convertInputToStandardUnit(width);
      const depthInStandard = convertInputToStandardUnit(depth);
      
      // Set the custom dimensions in the form
      form.setValue("size_dimensions", {
        width: widthInStandard,
        depth: depthInStandard
      });
      
      // Save the dimensions in user's preferred units for display
      setSavedCustomDimensions({
        width: width,
        depth: depth
      });
      
      setShowCustomDimensions(false);
    }
  };

  // Check for missing recommended fields with explanations
  const getMissingFields = (data: z.infer<typeof outdoorEnvironmentSchema>) => {
    const missing: { name: string; explanation: string }[] = [];
    const isContainer = data.ground_type === "pot_container";
    
    // Space size - only for non-container spaces
    if (!isContainer && !data.size) {
      missing.push({
        name: "Space size",
        explanation: "Helps Lilly recommend the right number and spacing of plants for your available area, ensuring optimal growth without overcrowding."
      });
    }
    
    // For containers, check container dimensions instead
    if (isContainer && !data.container_diameter) {
      missing.push({
        name: "Container diameter",
        explanation: "Helps Lilly recommend plants that fit your container size and determines spacing requirements."
      });
    }
    
    if (isContainer && !data.container_depth) {
      missing.push({
        name: "Container depth",
        explanation: "Determines which plants' root systems can thrive in your container."
      });
    }
    
    if (!data.soil_type) {
      missing.push({
        name: "Soil type",
        explanation: "Essential for Lilly to recommend plants that thrive in your soil conditions and suggest proper amendments for optimal plant health."
      });
    }
    
    if (data.soil_ph === undefined || data.soil_ph === null) {
      missing.push({
        name: "Soil pH level",
        explanation: "Critical for plant nutrition - Lilly uses this to recommend plants that prefer your soil's acidity/alkalinity and suggest pH adjustments if needed."
      });
    }
    
    // Soil depth - only for non-container spaces
    if (!isContainer && (data.soil_depth === undefined || data.soil_depth === null)) {
      missing.push({
        name: "Soil depth",
        explanation: "Determines root development potential - Lilly recommends plants with appropriate root systems and suggests container depths for optimal growth."
      });
    }
    
    if (!data.irrigation) {
      missing.push({
        name: "Irrigation system",
        explanation: "Helps Lilly create personalized watering schedules and recommend drought-tolerant plants if water access is limited."
      });
    }
    
    if (data.rain_exposure === undefined || data.rain_exposure === null) {
      missing.push({
        name: "Rain exposure",
        explanation: "Lilly factors natural rainfall into watering recommendations and suggests plants that match your space's water exposure level."
      });
    }
    
    if (data.water_retention === undefined || data.water_retention === null) {
      missing.push({
        name: "Water retention",
        explanation: "Determines how often you'll need to water - Lilly recommends plants that match your soil's drainage characteristics."
      });
    }
    
    if (data.wind_level === undefined || data.wind_level === null) {
      missing.push({
        name: "Wind level",
        explanation: "Affects plant selection and care - Lilly recommends wind-resistant varieties and suggests protective measures for delicate plants."
      });
    }
    
    // Slope/Grade - only for non-container spaces
    if (!isContainer && (data.slope_grade === undefined || data.slope_grade === null)) {
      missing.push({
        name: "Slope/Grade",
        explanation: "Impacts water drainage and erosion - Lilly recommends appropriate plants and planting techniques for sloped areas."
      });
    }
    
    // Check summer light distribution separately
    const summerLight = data.light_distribution?.summer;
    if (!summerLight || 
        (summerLight.full_sun_hours === 0 && summerLight.filtered_light_hours === 0)) {
      missing.push({
        name: "Summer light distribution",
        explanation: "Summer sun patterns are critical - Lilly needs this to recommend plants that can handle peak sunlight intensity and longer daylight hours."
      });
    }
    
    // Check winter light distribution separately
    const winterLight = data.light_distribution?.winter;
    if (!winterLight || 
        (winterLight.full_sun_hours === 0 && winterLight.filtered_light_hours === 0)) {
      missing.push({
        name: "Winter light distribution",
        explanation: "Winter light conditions differ significantly - Lilly uses this to ensure plants can survive reduced sunlight and shorter days."
      });
    }
    
    return missing;
  };

  const handleSubmit = (data: z.infer<typeof outdoorEnvironmentSchema>) => {
    console.log("OutdoorEnvironmentStep - Form submitted with data:", data);
    
    const missing = getMissingFields(data);
    
    if (missing.length > 0) {
      setMissingFields(missing);
      setShowIncompleteDialog(true);
      return;
    }
    
    onSubmit(data);
  };

  const handleContinueAnyway = () => {
    setShowIncompleteDialog(false);
    const data = form.getValues();
    onSubmit(data);
  };

  const handleGoBackFromDialog = () => {
    setShowIncompleteDialog(false);
    setHighlightMissing(true);
  };

  // Check if form is valid - only ground_type is mandatory
  const isFormValid = () => {
    const values = form.getValues();
    const errors = form.formState.errors;
    
    // Check if there are any validation errors
    if (Object.keys(errors).length > 0) {
      return false;
    }
    
    // Only ground_type is mandatory
    if (!values.ground_type) {
      return false;
    }
    
    return true;
  };

  return (
    <>
      <Card className="border-none shadow-md">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)}>
            <CardContent className="pt-6 space-y-8">
              <div className="text-center mb-6">
                <h2 className="text-xl font-semibold">Outdoor Environment</h2>
              </div>

              {/* Physical Space Section - Stone/Gray theme */}
              <div className={`space-y-4 py-4 px-4 rounded-lg bg-stone-50 ${
                highlightMissing && missingFields.some(f => f.name === "Space size") ? "ring-2 ring-amber-400" : ""
              }`}>
                <PhysicalSpaceSliders 
                  form={form}
                  onSizeChange={handleSizeChange}
                  savedCustomDimensions={savedCustomDimensions}
                  showCustomDimensions={showCustomDimensions}
                  onCustomDimensionsSubmit={handleCustomDimensionsSubmit}
                />
              </div>

              {/* Soil & Growing Medium Section - Green theme */}
              <div className={`space-y-4 py-4 px-4 rounded-lg bg-green-50 ${
                highlightMissing && missingFields.some(f => ["Soil type", "Soil pH level", "Soil depth"].includes(f.name)) ? "ring-2 ring-amber-400" : ""
              }`}>
                <SoilAndGrowingMediumSliders form={form} groundType={form.watch("ground_type")} />
              </div>

              {/* Water Management Section - Blue theme */}
              <div className={`space-y-4 py-4 px-4 rounded-lg bg-blue-50 ${
                highlightMissing && missingFields.some(f => ["Irrigation system", "Rain exposure", "Water retention"].includes(f.name)) ? "ring-2 ring-amber-400" : ""
              }`}>
                <WaterManagementSliders form={form} />
              </div>

              {/* Environmental Conditions Section - Orange/Brown theme */}
              <div className={`space-y-4 py-4 px-4 rounded-lg bg-orange-50 ${
                highlightMissing && missingFields.some(f => ["Summer light distribution", "Winter light distribution", "Wind level"].includes(f.name)) ? "ring-2 ring-amber-400" : ""
              }`}>
                <EnvironmentalConditionsSliders form={form} />
              </div>
            </CardContent>
            <CardFooter className="flex justify-between border-t pt-4">
              <Button
                type="button"
                variant="ghost"
                onClick={onBack}
              >
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              <Button 
                type="submit"
                className="bg-emerald-600 hover:bg-emerald-700"
                disabled={!isFormValid()}
              >
                Continue <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      <IncompleteFieldsDialog
        open={showIncompleteDialog}
        onOpenChange={setShowIncompleteDialog}
        missingFields={missingFields}
        onContinue={handleContinueAnyway}
        onGoBack={handleGoBackFromDialog}
      />
    </>
  );
};

export default OutdoorEnvironmentStep;
