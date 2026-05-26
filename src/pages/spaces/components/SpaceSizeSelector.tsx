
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
import { useMeasurements } from "@/hooks/useMeasurements";
import { UseFormReturn } from "react-hook-form";
import * as z from "zod";
import { outdoorEnvironmentSchema } from "../schemas/addSpaceSchemas";

interface SpaceSizeSelectorProps {
  form: UseFormReturn<z.infer<typeof outdoorEnvironmentSchema>>;
  onSizeChange: (value: string) => void;
  savedCustomDimensions: { width: number; depth: number } | null;
  infoIcon?: React.ReactNode;
}

const SpaceSizeSelector = ({ form, onSizeChange, savedCustomDimensions, infoIcon }: SpaceSizeSelectorProps) => {
  const { getSpaceSizeOptions, getContainerSizeOptions, getDistanceUnit } = useMeasurements();
  const groundType = form.watch("ground_type");
  const size = form.watch("size");
  const isContainer = groundType === "pot_container";

  const getCustomDimensionsLabel = () => {
    if (savedCustomDimensions) {
      const unit = getDistanceUnit();
      const roundedWidth = Math.round(savedCustomDimensions.width);
      const roundedDepth = Math.round(savedCustomDimensions.depth);
      return `Custom dimensions (${roundedWidth}${unit} x ${roundedDepth}${unit})`;
    }
    return isContainer ? "Custom pot dimensions" : "Custom dimensions";
  };

  const getSizeOptionsWithCustom = () => {
    const options = isContainer ? getContainerSizeOptions() : getSpaceSizeOptions();
    return options.map(option => {
      if (option.value === "custom") {
        return {
          ...option,
          label: getCustomDimensionsLabel()
        };
      }
      return option;
    });
  };

  return (
    <FormField
      control={form.control}
      name="size"
      render={({ field }) => (
        <FormItem>
          <FormLabel className="flex items-center gap-1">
            {isContainer ? "Pot Size" : "Space Size"}
            {infoIcon}
          </FormLabel>
          <EnhancedSelect onValueChange={onSizeChange} defaultValue={field.value}>
            <FormControl>
              <EnhancedSelectTrigger className="border-gray-200 focus:border-emerald-500 focus:ring-emerald-200">
                <EnhancedSelectValue placeholder={isContainer ? "Select pot size" : "Select space size"} />
              </EnhancedSelectTrigger>
            </FormControl>
            <EnhancedSelectContent className="bg-white border border-gray-200 shadow-lg z-50">
              {getSizeOptionsWithCustom().map((option) => (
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
  );
};

export default SpaceSizeSelector;
