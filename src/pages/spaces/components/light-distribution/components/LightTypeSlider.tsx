
import { Slider } from "@/components/ui/slider";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { UseFormReturn } from "react-hook-form";
import * as z from "zod";
import { outdoorEnvironmentSchema } from "../../../schemas/addSpaceSchemas";
import { LightTypeConfig } from "../constants";
import { Season } from "../types";

interface LightTypeSliderProps {
  form: UseFormReturn<z.infer<typeof outdoorEnvironmentSchema>>;
  season: Season;
  lightType: LightTypeConfig;
  currentValue: number;
  onValueChange: (value: number) => void;
}

const LightTypeSlider = ({
  form,
  season,
  lightType,
  currentValue,
  onValueChange
}: LightTypeSliderProps) => {
  const { key, label, description, icon: Icon, color, bgColor } = lightType;

  const formatHours = (hours: number) => {
    if (hours % 1 === 0) {
      return `${hours} hours`;
    } else {
      return `${hours} hours`;
    }
  };

  return (
    <FormField
      control={form.control}
      name={`light_distribution.${season}.${key}`}
      render={({ field }) => (
        <FormItem>
          <FormLabel className="flex items-center gap-2">
            <Icon className={`h-4 w-4 ${color}`} />
            <span>{label}</span>
          </FormLabel>
          <p className="text-xs text-gray-500 mb-2">{description}</p>
          <FormControl>
            <div className="space-y-3">
              <Slider
                min={0}
                max={12}
                step={0.5}
                value={[currentValue]}
                onValueChange={(value) => onValueChange(value[0])}
                className="w-full"
              />
              <div className={`p-2 rounded ${bgColor} text-center`}>
                <span className={`font-medium ${color}`}>
                  {formatHours(currentValue)}
                </span>
              </div>
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default LightTypeSlider;
