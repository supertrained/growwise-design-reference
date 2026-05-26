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
import { getSliderLabel, getIrrigationOptions } from "../utils/sliderHelpers";
import { FormInfoIcon } from "@/components/ui/form-info-icon";
import RainExposureInfoModal from "./RainExposureInfoModal";
import IrrigationInfoModal from "./IrrigationInfoModal";
import WaterRetentionInfoModal from "./WaterRetentionInfoModal";

interface WaterManagementSlidersProps {
  form: UseFormReturn<z.infer<typeof outdoorEnvironmentSchema>>;
}

const WaterManagementSliders = ({ form }: WaterManagementSlidersProps) => {
  const irrigation = form.watch("irrigation");

  const [showRainExposureInfo, setShowRainExposureInfo] = useState(false);
  const [showIrrigationInfo, setShowIrrigationInfo] = useState(false);
  const [showWaterRetentionInfo, setShowWaterRetentionInfo] = useState(false);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h3 className="text-lg font-semibold text-blue-700 border-b border-blue-200 pb-2">Water Management</h3>
        
      </div>

      <FormField
        control={form.control}
        name="rain_exposure"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="flex items-center gap-1">
              Rain Exposure
              <FormInfoIcon onClick={() => setShowRainExposureInfo(true)} />
            </FormLabel>
            <EnhancedSelect onValueChange={(value) => field.onChange(Number(value))} value={field.value !== undefined ? field.value.toString() : ""}>
              <FormControl>
                <EnhancedSelectTrigger className="border-gray-200 focus:border-emerald-500 focus:ring-emerald-200">
                  <EnhancedSelectValue placeholder="Select rain exposure" />
                </EnhancedSelectTrigger>
              </FormControl>
              <EnhancedSelectContent className="bg-white border border-gray-200 shadow-lg z-50">
                <EnhancedSelectItem 
                  value="0"
                  className="hover:bg-emerald-50 focus:bg-emerald-100 data-[highlighted]:bg-emerald-50 data-[highlighted]:text-gray-900 focus:text-gray-900"
                >
                  Protected
                </EnhancedSelectItem>
                <EnhancedSelectItem 
                  value="1"
                  className="hover:bg-emerald-50 focus:bg-emerald-100 data-[highlighted]:bg-emerald-50 data-[highlighted]:text-gray-900 focus:text-gray-900"
                >
                  Partial
                </EnhancedSelectItem>
                <EnhancedSelectItem 
                  value="2"
                  className="hover:bg-emerald-50 focus:bg-emerald-100 data-[highlighted]:bg-emerald-50 data-[highlighted]:text-gray-900 focus:text-gray-900"
                >
                  Full Exposure
                </EnhancedSelectItem>
              </EnhancedSelectContent>
            </EnhancedSelect>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="irrigation"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="flex items-center gap-1">
              Irrigation Access
              <FormInfoIcon onClick={() => setShowIrrigationInfo(true)} />
            </FormLabel>
            <EnhancedSelect onValueChange={field.onChange} value={field.value || ""}>
              <FormControl>
                <EnhancedSelectTrigger className="border-gray-200 focus:border-emerald-500 focus:ring-emerald-200">
                  <EnhancedSelectValue placeholder="Select irrigation type" />
                </EnhancedSelectTrigger>
              </FormControl>
              <EnhancedSelectContent className="bg-white border border-gray-200 shadow-lg z-50">
                {getIrrigationOptions().map((option) => (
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
        name="water_retention"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="flex items-center gap-1">
              Water Retention
              <FormInfoIcon onClick={() => setShowWaterRetentionInfo(true)} />
            </FormLabel>
            <EnhancedSelect onValueChange={(value) => field.onChange(Number(value))} value={field.value !== undefined ? field.value.toString() : ""}>
              <FormControl>
                <EnhancedSelectTrigger className="border-gray-200 focus:border-emerald-500 focus:ring-emerald-200">
                  <EnhancedSelectValue placeholder="Select water retention" />
                </EnhancedSelectTrigger>
              </FormControl>
              <EnhancedSelectContent className="bg-white border border-gray-200 shadow-lg z-50">
                <EnhancedSelectItem 
                  value="0"
                  className="hover:bg-emerald-50 focus:bg-emerald-100 data-[highlighted]:bg-emerald-50 data-[highlighted]:text-gray-900 focus:text-gray-900"
                >
                  Drains Fast
                </EnhancedSelectItem>
                <EnhancedSelectItem 
                  value="1"
                  className="hover:bg-emerald-50 focus:bg-emerald-100 data-[highlighted]:bg-emerald-50 data-[highlighted]:text-gray-900 focus:text-gray-900"
                >
                  Moderate
                </EnhancedSelectItem>
                <EnhancedSelectItem 
                  value="2"
                  className="hover:bg-emerald-50 focus:bg-emerald-100 data-[highlighted]:bg-emerald-50 data-[highlighted]:text-gray-900 focus:text-gray-900"
                >
                  Stays Wet
                </EnhancedSelectItem>
              </EnhancedSelectContent>
            </EnhancedSelect>
            <FormMessage />
          </FormItem>
        )}
      />

      <RainExposureInfoModal open={showRainExposureInfo} onOpenChange={setShowRainExposureInfo} />
      <IrrigationInfoModal open={showIrrigationInfo} onOpenChange={setShowIrrigationInfo} />
      <WaterRetentionInfoModal open={showWaterRetentionInfo} onOpenChange={setShowWaterRetentionInfo} />
    </div>
  );
};

export default WaterManagementSliders;
