
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useMeasurements } from "@/hooks/useMeasurements";
import { UseFormReturn } from "react-hook-form";
import * as z from "zod";
import { outdoorEnvironmentSchema } from "../schemas/addSpaceSchemas";

interface CustomDimensionsInputProps {
  form: UseFormReturn<z.infer<typeof outdoorEnvironmentSchema>>;
  onSave: () => void;
}

const CustomDimensionsInput = ({ form, onSave }: CustomDimensionsInputProps) => {
  const { getDistanceUnit } = useMeasurements();

  return (
    <div className="space-y-4 p-4 border rounded-lg bg-gray-50">
      <div>
        <h3 className="text-sm font-medium">Custom Dimensions</h3>
        <p className="text-xs text-gray-500 mt-1">Surface area only - soil depth comes later</p>
      </div>
      <div className="grid grid-cols-2 gap-4 items-end">
        <FormField
          control={form.control}
          name="size_dimensions.width"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Width ({getDistanceUnit()})</FormLabel>
              <FormControl>
                <Input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  placeholder="Enter"
                  value={field.value ? Math.round(field.value) : ""}
                  onChange={(e) => {
                    const value = e.target.value;
                    // Only allow digits, no decimals or negative numbers
                    if (value === "" || /^[1-9]\d*$/.test(value)) {
                      field.onChange(value === "" ? undefined : parseInt(value, 10));
                    }
                  }}
                  onKeyDown={(e) => {
                    // Prevent decimal point, minus, plus, and e/E (scientific notation)
                    if (['.', '-', '+', 'e', 'E'].includes(e.key)) {
                      e.preventDefault();
                    }
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="size_dimensions.depth"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Length ({getDistanceUnit()})</FormLabel>
              <FormControl>
                <Input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  placeholder="Enter"
                  value={field.value ? Math.round(field.value) : ""}
                  onChange={(e) => {
                    const value = e.target.value;
                    // Only allow digits, no decimals or negative numbers
                    if (value === "" || /^[1-9]\d*$/.test(value)) {
                      field.onChange(value === "" ? undefined : parseInt(value, 10));
                    }
                  }}
                  onKeyDown={(e) => {
                    // Prevent decimal point, minus, plus, and e/E (scientific notation)
                    if (['.', '-', '+', 'e', 'E'].includes(e.key)) {
                      e.preventDefault();
                    }
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
      <Button
        type="button"
        onClick={onSave}
        className="w-full bg-emerald-600 hover:bg-emerald-700"
      >
        Save Custom Dimensions
      </Button>
    </div>
  );
};

export default CustomDimensionsInput;
