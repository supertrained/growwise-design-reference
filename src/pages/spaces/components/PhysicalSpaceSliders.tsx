import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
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
import { getSliderLabel, getGroundTypeOptions } from "../utils/sliderHelpers";
import SpaceSizeSelector from "./SpaceSizeSelector";
import ContainerDimensionSelectors from "./ContainerDimensionSelectors";
import CustomDimensionsInput from "./CustomDimensionsInput";
import { FormInfoIcon } from "@/components/ui/form-info-icon";
import GroundTypeInfoModal from "./GroundTypeInfoModal";
import SpaceSizeInfoModal from "./SpaceSizeInfoModal";
import SlopeGradeInfoModal from "./SlopeGradeInfoModal";

interface PhysicalSpaceSlidersProps {
  form: UseFormReturn<z.infer<typeof outdoorEnvironmentSchema>>;
  onSizeChange: (value: string) => void;
  savedCustomDimensions: { width: number; depth: number } | null;
  showCustomDimensions: boolean;
  onCustomDimensionsSubmit: () => void;
}

const PhysicalSpaceSliders = ({ 
  form, 
  onSizeChange, 
  savedCustomDimensions, 
  showCustomDimensions, 
  onCustomDimensionsSubmit 
}: PhysicalSpaceSlidersProps) => {
  const groundType = form.watch("ground_type");
  const isContainer = groundType === "pot_container";

  const [showGroundTypeInfo, setShowGroundTypeInfo] = useState(false);
  const [showSpaceSizeInfo, setShowSpaceSizeInfo] = useState(false);
  const [showSlopeGradeInfo, setShowSlopeGradeInfo] = useState(false);

  const handleDiameterChange = (value: string) => {
    form.setValue("container_diameter", value);
  };

  const handleDepthChange = (value: string) => {
    form.setValue("container_depth", value);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h3 className="text-lg font-semibold text-stone-700 border-b border-stone-200 pb-2">Physical Space</h3>
        
      </div>

      <FormField
        control={form.control}
        name="ground_type"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="flex items-center gap-1">
              Ground Type 
              <span className="text-red-500">*</span>
              <FormInfoIcon onClick={() => setShowGroundTypeInfo(true)} />
            </FormLabel>
            <EnhancedSelect onValueChange={field.onChange} value={field.value || ""}>
              <FormControl>
                <EnhancedSelectTrigger className={`${!field.value ? 'border-red-300 bg-red-50 ring-red-200' : 'border-gray-200'} focus:border-emerald-500 focus:ring-emerald-200`}>
                  <EnhancedSelectValue 
                    placeholder="Select ground type" 
                    className={!field.value ? 'text-red-400' : ''}
                  />
                </EnhancedSelectTrigger>
              </FormControl>
              <EnhancedSelectContent className="bg-white border border-gray-200 shadow-lg z-50">
                {getGroundTypeOptions().map((option) => (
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

      {/* Container-specific dimensions */}
      {isContainer ? (
        <ContainerDimensionSelectors 
          form={form}
          onDiameterChange={handleDiameterChange}
          onDepthChange={handleDepthChange}
        />
      ) : (
        <>
          <SpaceSizeSelector 
            form={form}
            onSizeChange={onSizeChange}
            savedCustomDimensions={savedCustomDimensions}
            infoIcon={<FormInfoIcon onClick={() => setShowSpaceSizeInfo(true)} />}
          />

          {showCustomDimensions && (
            <CustomDimensionsInput 
              form={form}
              onSave={onCustomDimensionsSubmit}
            />
          )}
        </>
      )}

      {/* Container-specific drainage field */}
      {isContainer && (
        <FormField
          control={form.control}
          name="container_has_drainage"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel>
                  Has drainage holes
                </FormLabel>
                <p className="text-sm text-gray-600">
                  Does your pot or container have drainage holes at the bottom?
                </p>
              </div>
            </FormItem>
          )}
        />
      )}

      {/* Only show slope/grade for non-container spaces */}
      {!isContainer && (
        <FormField
          control={form.control}
          name="slope_grade"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1">
                Slope/Grade
                <FormInfoIcon onClick={() => setShowSlopeGradeInfo(true)} />
              </FormLabel>
              <EnhancedSelect onValueChange={(value) => field.onChange(Number(value))} value={field.value !== undefined ? field.value.toString() : ""}>
                <FormControl>
                  <EnhancedSelectTrigger className="border-gray-200 focus:border-emerald-500 focus:ring-emerald-200">
                    <EnhancedSelectValue placeholder="Select slope/grade" />
                  </EnhancedSelectTrigger>
                </FormControl>
                <EnhancedSelectContent className="bg-white border border-gray-200 shadow-lg z-50">
                  <EnhancedSelectItem 
                    value="0"
                    className="hover:bg-emerald-50 focus:bg-emerald-100 data-[highlighted]:bg-emerald-50 data-[highlighted]:text-gray-900 focus:text-gray-900"
                  >
                    Flat
                  </EnhancedSelectItem>
                  <EnhancedSelectItem 
                    value="1"
                    className="hover:bg-emerald-50 focus:bg-emerald-100 data-[highlighted]:bg-emerald-50 data-[highlighted]:text-gray-900 focus:text-gray-900"
                  >
                    Gentle Slope
                  </EnhancedSelectItem>
                  <EnhancedSelectItem 
                    value="2"
                    className="hover:bg-emerald-50 focus:bg-emerald-100 data-[highlighted]:bg-emerald-50 data-[highlighted]:text-gray-900 focus:text-gray-900"
                  >
                    Steep
                  </EnhancedSelectItem>
                </EnhancedSelectContent>
              </EnhancedSelect>
              <FormMessage />
            </FormItem>
          )}
        />
      )}

      <GroundTypeInfoModal open={showGroundTypeInfo} onOpenChange={setShowGroundTypeInfo} />
      <SpaceSizeInfoModal open={showSpaceSizeInfo} onOpenChange={setShowSpaceSizeInfo} />
      <SlopeGradeInfoModal open={showSlopeGradeInfo} onOpenChange={setShowSlopeGradeInfo} />
    </div>
  );
};

export default PhysicalSpaceSliders;
