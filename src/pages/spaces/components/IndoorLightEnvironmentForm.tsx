import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { FormInfoIcon } from "@/components/ui/form-info-icon";
import { UseFormReturn } from "react-hook-form";
import * as z from "zod";
import { indoorEnvironmentSchema } from "../schemas/addSpaceSchemas";
import LightLevelInfoModal from "./LightLevelInfoModal";
import DraftInfoModal from "./DraftInfoModal";

interface IndoorLightEnvironmentFormProps {
  form: UseFormReturn<z.infer<typeof indoorEnvironmentSchema>>;
}

const windowDirections = [
  { id: "north", label: "North" },
  { id: "south", label: "South" },
  { id: "east", label: "East" },
  { id: "west", label: "West" },
  { id: "northeast", label: "Northeast" },
  { id: "northwest", label: "Northwest" },
  { id: "southeast", label: "Southeast" },
  { id: "southwest", label: "Southwest" },
];

const getLightLevelLabel = (level: number) => {
  switch (level) {
    case 0: return "Very Dark";
    case 1: return "Dim";
    case 2: return "Moderate";
    case 3: return "Bright";
    case 4: return "Very Bright";
    default: return "Moderate";
  }
};

const getDraftLevelLabel = (level: number) => {
  switch (level) {
    case 0: return "None";
    case 1: return "Low";
    case 2: return "Medium";
    case 3: return "High";
    default: return "None";
  }
};

const IndoorLightEnvironmentForm = ({ form }: IndoorLightEnvironmentFormProps) => {
  const [showLightLevelInfo, setShowLightLevelInfo] = useState(false);
  const [showDraftInfo, setShowDraftInfo] = useState(false);
  const selectedWindowDirections = form.watch("window_directions") || [];

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h3 className="text-lg font-semibold text-yellow-700 border-b border-yellow-200 pb-2">Light Environment</h3>
        <p className="text-sm text-gray-600">Tell us about the light conditions in this space</p>
      </div>

      <FormField
        control={form.control}
        name="window_directions"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="flex items-center gap-1">
              Window Directions 
              <span className="text-red-500">*</span>
            </FormLabel>
            <FormControl>
              <div className={`grid grid-cols-2 gap-3 p-4 rounded-lg border-2 ${selectedWindowDirections.length === 0 ? 'border-red-200 bg-red-50' : 'border-gray-200 bg-gray-50'}`}>
                {windowDirections.map((direction) => (
                  <div key={direction.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={direction.id}
                      checked={field.value?.includes(direction.id) || false}
                      onCheckedChange={(checked) => {
                        const currentValue = field.value || [];
                        if (checked) {
                          field.onChange([...currentValue, direction.id]);
                        } else {
                          field.onChange(currentValue.filter((value) => value !== direction.id));
                        }
                      }}
                    />
                    <label
                      htmlFor={direction.id}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      {direction.label}
                    </label>
                  </div>
                ))}
              </div>
            </FormControl>
            {selectedWindowDirections.length === 0 && (
              <p className="text-sm text-red-600 font-medium">Please select at least one window direction</p>
            )}
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="overall_light_level"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="flex items-center gap-1.5">
              Overall Light Level
              <FormInfoIcon 
                onClick={() => setShowLightLevelInfo(true)} 
                ariaLabel="Learn about light levels"
              />
            </FormLabel>
            <FormControl>
              <div className="space-y-3">
                <Slider
                  min={0}
                  max={4}
                  step={1}
                  value={[field.value ?? 2]}
                  onValueChange={(value) => field.onChange(value[0])}
                  className="w-full"
                />
                <p className="text-sm font-medium text-yellow-600">
                  {field.value !== undefined ? `${getLightLevelLabel(field.value)} (${field.value}/4)` : "Not set"}
                </p>
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="draft_level"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="flex items-center gap-1.5">
              Draft/Airflow Level
              <FormInfoIcon 
                onClick={() => setShowDraftInfo(true)} 
                ariaLabel="Learn about draft levels"
              />
            </FormLabel>
            <p className="text-xs text-muted-foreground mb-2">Is this area near doors, windows, or vents that cause air movement?</p>
            <FormControl>
              <div className="space-y-3">
                <Slider
                  min={0}
                  max={3}
                  step={1}
                  value={[field.value ?? 0]}
                  onValueChange={(value) => field.onChange(value[0])}
                  className="w-full"
                />
                <p className="text-sm font-medium text-sky-600">
                  {field.value !== undefined ? `${getDraftLevelLabel(field.value)} (${field.value}/3)` : "Not set"}
                </p>
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <LightLevelInfoModal 
        open={showLightLevelInfo} 
        onOpenChange={setShowLightLevelInfo} 
      />
      <DraftInfoModal 
        open={showDraftInfo} 
        onOpenChange={setShowDraftInfo} 
      />
    </div>
  );
};

export default IndoorLightEnvironmentForm;
