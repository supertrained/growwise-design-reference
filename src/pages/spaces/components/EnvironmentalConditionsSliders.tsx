import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  EnhancedSelect,
  EnhancedSelectContent,
  EnhancedSelectItem,
  EnhancedSelectTrigger,
  EnhancedSelectValue,
} from "@/components/ui/enhanced-select";
import { UseFormReturn } from "react-hook-form";
import * as z from "zod";
import { outdoorEnvironmentSchema } from "../schemas/addSpaceSchemas";
import LightDistributionSliders from "./LightDistributionSliders";
import { Sun, Snowflake, X } from "lucide-react";
import { FormInfoIcon } from "@/components/ui/form-info-icon";
import LightDistributionInfoModal from "./LightDistributionInfoModal";
import WindLevelInfoModal from "./WindLevelInfoModal";

interface EnvironmentalConditionsSlidersProps {
  form: UseFormReturn<z.infer<typeof outdoorEnvironmentSchema>>;
}

const EnvironmentalConditionsSliders = ({ form }: EnvironmentalConditionsSlidersProps) => {
  // Check if seasons are configured based on form values
  const lightDistribution = form.watch('light_distribution');
  
  const [summerConfigured, setSummerConfigured] = useState(
    lightDistribution?.summer !== undefined
  );
  const [winterConfigured, setWinterConfigured] = useState(
    lightDistribution?.winter !== undefined
  );

  const [showLightDistributionInfo, setShowLightDistributionInfo] = useState(false);
  const [showWindLevelInfo, setShowWindLevelInfo] = useState(false);

  // Sync state with form values (for when defaultValues are provided)
  useEffect(() => {
    const current = form.getValues('light_distribution');
    if (current?.summer !== undefined) setSummerConfigured(true);
    if (current?.winter !== undefined) setWinterConfigured(true);
  }, []);

  const handleConfigureSummer = () => {
    const current = form.getValues('light_distribution') || {};
    form.setValue('light_distribution', {
      ...current,
      summer: { full_sun_hours: 0, filtered_light_hours: 0 }
    });
    setSummerConfigured(true);
  };

  const handleConfigureWinter = () => {
    const current = form.getValues('light_distribution') || {};
    form.setValue('light_distribution', {
      ...current,
      winter: { full_sun_hours: 0, filtered_light_hours: 0 }
    });
    setWinterConfigured(true);
  };

  const handleRemoveSummer = () => {
    const current = form.getValues('light_distribution') || {};
    form.setValue('light_distribution', {
      ...current,
      summer: undefined
    });
    setSummerConfigured(false);
  };

  const handleRemoveWinter = () => {
    const current = form.getValues('light_distribution') || {};
    form.setValue('light_distribution', {
      ...current,
      winter: undefined
    });
    setWinterConfigured(false);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h3 className="text-lg font-semibold text-orange-700 border-b border-orange-200 pb-2">Environmental Conditions</h3>
      </div>

      {/* Light Distribution Section */}
      <div className="space-y-4">
        <h4 className="text-base font-medium text-orange-600 border-b border-orange-100 pb-1 flex items-center gap-1">
          Light Distribution
          <FormInfoIcon onClick={() => setShowLightDistributionInfo(true)} />
        </h4>
        
        {/* Summer Section */}
        <div className="space-y-3">
          {summerConfigured ? (
            <div className="relative">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute top-0 right-0 h-6 w-6 text-muted-foreground hover:text-foreground"
                onClick={handleRemoveSummer}
              >
                <X className="h-4 w-4" />
              </Button>
              <LightDistributionSliders 
                form={form}
                season="summer"
                seasonLabel="Summer"
              />
            </div>
          ) : (
            <Button
              type="button"
              variant="outline"
              className="w-full justify-start text-muted-foreground hover:text-foreground border-dashed"
              onClick={handleConfigureSummer}
            >
              <Sun className="mr-2 h-4 w-4 text-amber-500" />
              Configure summer light hours
            </Button>
          )}
        </div>

        {/* Winter Section */}
        <div className="space-y-3">
          {winterConfigured ? (
            <div className="relative">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute top-0 right-0 h-6 w-6 text-muted-foreground hover:text-foreground"
                onClick={handleRemoveWinter}
              >
                <X className="h-4 w-4" />
              </Button>
              <LightDistributionSliders 
                form={form}
                season="winter"
                seasonLabel="Winter"
              />
            </div>
          ) : (
            <Button
              type="button"
              variant="outline"
              className="w-full justify-start text-muted-foreground hover:text-foreground border-dashed"
              onClick={handleConfigureWinter}
            >
              <Snowflake className="mr-2 h-4 w-4 text-blue-500" />
              Configure winter light hours
            </Button>
          )}
        </div>
      </div>

      {/* Wind Section */}
      <div className="space-y-4">
        <h4 className="text-base font-medium text-orange-600 border-b border-orange-100 pb-1">Wind Conditions</h4>
        
        <FormField
          control={form.control}
          name="wind_level"
          render={({ field }) => (
            <FormItem>
            <FormLabel className="flex items-center gap-1">
              Wind Level
              <FormInfoIcon onClick={() => setShowWindLevelInfo(true)} />
            </FormLabel>
            <EnhancedSelect onValueChange={(value) => field.onChange(Number(value))} value={field.value !== undefined ? field.value.toString() : ""}>
              <FormControl>
                <EnhancedSelectTrigger className="border-gray-200 focus:border-emerald-500 focus:ring-emerald-200">
                  <EnhancedSelectValue placeholder="Select wind level" />
                </EnhancedSelectTrigger>
              </FormControl>
              <EnhancedSelectContent className="bg-white border border-gray-200 shadow-lg z-50">
                <EnhancedSelectItem 
                  value="0"
                  className="hover:bg-emerald-50 focus:bg-emerald-100 data-[highlighted]:bg-emerald-50 data-[highlighted]:text-gray-900 focus:text-gray-900"
                >
                  Low
                </EnhancedSelectItem>
                <EnhancedSelectItem 
                  value="1"
                  className="hover:bg-emerald-50 focus:bg-emerald-100 data-[highlighted]:bg-emerald-50 data-[highlighted]:text-gray-900 focus:text-gray-900"
                >
                  Medium
                </EnhancedSelectItem>
                <EnhancedSelectItem 
                  value="2"
                  className="hover:bg-emerald-50 focus:bg-emerald-100 data-[highlighted]:bg-emerald-50 data-[highlighted]:text-gray-900 focus:text-gray-900"
                >
                  High
                </EnhancedSelectItem>
              </EnhancedSelectContent>
            </EnhancedSelect>
            <FormMessage />
          </FormItem>
        )}
      />
      </div>

      <LightDistributionInfoModal open={showLightDistributionInfo} onOpenChange={setShowLightDistributionInfo} />
      <WindLevelInfoModal open={showWindLevelInfo} onOpenChange={setShowWindLevelInfo} />
    </div>
  );
};

export default EnvironmentalConditionsSliders;
