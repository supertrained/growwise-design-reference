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
import { Input } from "@/components/ui/input";
import { useMeasurements } from "@/hooks/useMeasurements";
import { UseFormReturn } from "react-hook-form";
import * as z from "zod";
import { outdoorEnvironmentSchema } from "../schemas/addSpaceSchemas";

interface ContainerDimensionSelectorsProps {
  form: UseFormReturn<z.infer<typeof outdoorEnvironmentSchema>>;
  onDiameterChange: (value: string) => void;
  onDepthChange: (value: string) => void;
}

const ContainerDimensionSelectors = ({ 
  form, 
  onDiameterChange, 
  onDepthChange 
}: ContainerDimensionSelectorsProps) => {
  const { getContainerDiameterOptions, getContainerDepthOptions, getDistanceUnit, convertInputToStandardUnit, convertFromStandardUnit } = useMeasurements();
  const containerDiameter = form.watch("container_diameter");
  const containerDepth = form.watch("container_depth");
  const isCustomDiameter = containerDiameter === "custom";
  const isCustomDepth = containerDepth === "custom";
  const distanceUnit = getDistanceUnit();

  return (
    <div className="space-y-4">
      <FormField
        control={form.control}
        name="container_diameter"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="flex items-center gap-1">
              Pot Diameter
              <span className="text-red-500">*</span>
            </FormLabel>
            <EnhancedSelect onValueChange={onDiameterChange} defaultValue={field.value}>
              <FormControl>
                <EnhancedSelectTrigger className={`${!containerDiameter ? 'border-red-300 bg-red-50 ring-red-200' : 'border-gray-200'} focus:border-emerald-500 focus:ring-emerald-200`}>
                  <EnhancedSelectValue 
                    placeholder="Select pot diameter"
                    className={!containerDiameter ? 'text-red-400' : ''}
                  />
                </EnhancedSelectTrigger>
              </FormControl>
              <EnhancedSelectContent className="bg-white border border-gray-200 shadow-lg z-50">
                {getContainerDiameterOptions().map((option) => (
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

      {/* Custom diameter input field */}
      {isCustomDiameter && (
        <FormField
          control={form.control}
          name="custom_diameter_value"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1">
                Enter Diameter ({distanceUnit})
                <span className="text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  type="number"
                  min={1}
                  placeholder={`Enter diameter in ${distanceUnit}`}
                  value={field.value ? Math.round(convertFromStandardUnit(field.value)) : ""}
                  onChange={(e) => {
                    const displayValue = e.target.value ? Number(e.target.value) : undefined;
                    // Convert from user's display unit to standard unit (inches)
                    const standardValue = displayValue ? convertInputToStandardUnit(displayValue) : undefined;
                    field.onChange(standardValue);
                  }}
                  className="border-gray-200 focus:border-emerald-500 focus:ring-emerald-200"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      )}

      <FormField
        control={form.control}
        name="container_depth"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="flex items-center gap-1">
              Pot Depth
              <span className="text-red-500">*</span>
            </FormLabel>
            <EnhancedSelect onValueChange={onDepthChange} defaultValue={field.value}>
              <FormControl>
                <EnhancedSelectTrigger className={`${!containerDepth ? 'border-red-300 bg-red-50 ring-red-200' : 'border-gray-200'} focus:border-emerald-500 focus:ring-emerald-200`}>
                  <EnhancedSelectValue 
                    placeholder="Select pot depth"
                    className={!containerDepth ? 'text-red-400' : ''}
                  />
                </EnhancedSelectTrigger>
              </FormControl>
              <EnhancedSelectContent className="bg-white border border-gray-200 shadow-lg z-50">
                {getContainerDepthOptions().map((option) => (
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

      {/* Custom depth input field */}
      {isCustomDepth && (
        <FormField
          control={form.control}
          name="custom_depth_value"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1">
                Enter Depth ({distanceUnit})
                <span className="text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  type="number"
                  min={1}
                  placeholder={`Enter depth in ${distanceUnit}`}
                  value={field.value ? Math.round(convertFromStandardUnit(field.value)) : ""}
                  onChange={(e) => {
                    const displayValue = e.target.value ? Number(e.target.value) : undefined;
                    // Convert from user's display unit to standard unit (inches)
                    const standardValue = displayValue ? convertInputToStandardUnit(displayValue) : undefined;
                    field.onChange(standardValue);
                  }}
                  className="border-gray-200 focus:border-emerald-500 focus:ring-emerald-200"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      )}
    </div>
  );
};

export default ContainerDimensionSelectors;
