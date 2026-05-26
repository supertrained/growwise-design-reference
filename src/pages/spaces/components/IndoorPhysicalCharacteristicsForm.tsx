import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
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
import HumidityInfoModal from "./HumidityInfoModal";

interface IndoorPhysicalCharacteristicsFormProps {
  form: UseFormReturn<z.infer<typeof indoorEnvironmentSchema>>;
}

const IndoorPhysicalCharacteristicsForm = ({ form }: IndoorPhysicalCharacteristicsFormProps) => {
  const [showHumidityInfo, setShowHumidityInfo] = useState(false);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h3 className="text-lg font-semibold text-stone-700 border-b border-stone-200 pb-2">Physical Characteristics</h3>
        <p className="text-sm text-gray-600">Describe the physical properties of your indoor space</p>
      </div>

      <FormField
        control={form.control}
        name="is_humid_room"
        render={({ field }) => (
          <FormItem className="flex flex-row items-start space-x-3 space-y-0">
            <FormControl>
              <Checkbox
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            </FormControl>
            <div className="space-y-1 leading-none">
              <FormLabel className="flex items-center gap-1.5">
                High Humidity Room
                <FormInfoIcon 
                  onClick={() => setShowHumidityInfo(true)} 
                  ariaLabel="Learn about room humidity"
                />
              </FormLabel>
              <p className="text-sm text-gray-600">
                Is this a bathroom, kitchen, or other naturally humid space?
              </p>
            </div>
            <FormMessage />
          </FormItem>
        )}
      />

      <HumidityInfoModal 
        open={showHumidityInfo} 
        onOpenChange={setShowHumidityInfo} 
      />
    </div>
  );
};

export default IndoorPhysicalCharacteristicsForm;
