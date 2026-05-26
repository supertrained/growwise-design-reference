import { useState } from "react";
import { Slider } from "@/components/ui/slider";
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
import { getSoilTypeOptions, getSoilPHLabel, getSoilDepthLabel } from "../utils/sliderHelpers";
import { useMeasurements } from "@/hooks/useMeasurements";
import { FormInfoIcon } from "@/components/ui/form-info-icon";
import SoilTypeInfoModal from "./SoilTypeInfoModal";
import SoilPHInfoModal from "./SoilPHInfoModal";
import SoilDepthInfoModal from "./SoilDepthInfoModal";

interface SoilAndGrowingMediumSlidersProps {
  form: UseFormReturn<z.infer<typeof outdoorEnvironmentSchema>>;
  groundType?: string;
}

const SoilAndGrowingMediumSliders = ({ form, groundType }: SoilAndGrowingMediumSlidersProps) => {
  const soilType = form.watch("soil_type");
  const { preferences } = useMeasurements();
  const isMetric = preferences.distance === 'metric';

  const [showSoilTypeInfo, setShowSoilTypeInfo] = useState(false);
  const [showSoilPHInfo, setShowSoilPHInfo] = useState(false);
  const [showSoilDepthInfo, setShowSoilDepthInfo] = useState(false);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h3 className="text-lg font-semibold text-green-700 border-b border-green-200 pb-2">Soil & Growing Medium</h3>
        
      </div>

      <FormField
        control={form.control}
        name="soil_type"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="flex items-center gap-1">
              Soil Type
              <FormInfoIcon onClick={() => setShowSoilTypeInfo(true)} />
            </FormLabel>
            <EnhancedSelect onValueChange={field.onChange} value={field.value || ""}>
              <FormControl>
                <EnhancedSelectTrigger className="border-gray-200 focus:border-emerald-500 focus:ring-emerald-200">
                  <EnhancedSelectValue placeholder="Select soil type" />
                </EnhancedSelectTrigger>
              </FormControl>
              <EnhancedSelectContent className="bg-white border border-gray-200 shadow-lg z-50">
                {getSoilTypeOptions().map((option) => (
                  <EnhancedSelectItem 
                    key={option.value} 
                    value={option.value}
                    className="hover:bg-emerald-50 focus:bg-emerald-100 data-[highlighted]:bg-emerald-50 data-[highlighted]:text-gray-900 focus:text-gray-900"
                  >
                    {option.label}
                  </EnhancedSelectItem>
                ))}
              </EnhancedSelectContent>
            </EnhancedSelect>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="soil_ph"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="flex items-center gap-1">
              Soil pH Level
              <FormInfoIcon onClick={() => setShowSoilPHInfo(true)} />
            </FormLabel>
            <FormControl>
              <div className="space-y-3">
                <Slider
                  min={4.5}
                  max={8.5}
                  step={0.5}
                  value={[field.value ?? 6.5]}
                  onValueChange={(value) => field.onChange(value[0])}
                  className="w-full"
                />
                <p className="text-sm font-medium text-green-600">
                  {field.value !== undefined ? getSoilPHLabel(field.value) : "Not set"}
                </p>
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {groundType !== "pot_container" && (
        <FormField
          control={form.control}
          name="soil_depth"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1">
                Soil Depth
                <FormInfoIcon onClick={() => setShowSoilDepthInfo(true)} />
              </FormLabel>
              <EnhancedSelect 
                onValueChange={(value) => field.onChange(parseInt(value))} 
                value={field.value !== undefined ? String(field.value) : ""}
              >
                <FormControl>
                  <EnhancedSelectTrigger className="border-gray-200 focus:border-emerald-500 focus:ring-emerald-200">
                    <EnhancedSelectValue placeholder="Select soil depth" />
                  </EnhancedSelectTrigger>
                </FormControl>
                <EnhancedSelectContent className="bg-white border border-gray-200 shadow-lg z-50">
                  <EnhancedSelectItem 
                    value="0"
                    className="hover:bg-emerald-50 focus:bg-emerald-100 data-[highlighted]:bg-emerald-50 data-[highlighted]:text-gray-900 focus:text-gray-900"
                  >
                    {getSoilDepthLabel(0, isMetric)}
                  </EnhancedSelectItem>
                  <EnhancedSelectItem 
                    value="1"
                    className="hover:bg-emerald-50 focus:bg-emerald-100 data-[highlighted]:bg-emerald-50 data-[highlighted]:text-gray-900 focus:text-gray-900"
                  >
                    {getSoilDepthLabel(1, isMetric)}
                  </EnhancedSelectItem>
                  <EnhancedSelectItem 
                    value="2"
                    className="hover:bg-emerald-50 focus:bg-emerald-100 data-[highlighted]:bg-emerald-50 data-[highlighted]:text-gray-900 focus:text-gray-900"
                  >
                    {getSoilDepthLabel(2, isMetric)}
                  </EnhancedSelectItem>
                </EnhancedSelectContent>
              </EnhancedSelect>
              <FormMessage />
            </FormItem>
          )}
        />
      )}

      <SoilTypeInfoModal open={showSoilTypeInfo} onOpenChange={setShowSoilTypeInfo} />
      <SoilPHInfoModal open={showSoilPHInfo} onOpenChange={setShowSoilPHInfo} />
      <SoilDepthInfoModal open={showSoilDepthInfo} onOpenChange={setShowSoilDepthInfo} />
    </div>
  );
};

export default SoilAndGrowingMediumSliders;
