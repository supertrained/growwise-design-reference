
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import {
  Form,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { indoorEnvironmentSchema } from "../schemas/addSpaceSchemas";
import IndoorPhysicalCharacteristicsForm from "./IndoorPhysicalCharacteristicsForm";
import IndoorLightEnvironmentForm from "./IndoorLightEnvironmentForm";

interface IndoorEnvironmentStepProps {
  onSubmit: (data: z.infer<typeof indoorEnvironmentSchema>) => void;
  onBack: () => void;
  defaultValues?: any;
}

const IndoorEnvironmentStep = ({ onSubmit, onBack, defaultValues }: IndoorEnvironmentStepProps) => {
  console.log("IndoorEnvironmentStep - Rendered with defaultValues:", defaultValues);
  
  const form = useForm<z.infer<typeof indoorEnvironmentSchema>>({
    resolver: zodResolver(indoorEnvironmentSchema),
    defaultValues: defaultValues || {
      is_humid_room: false,
      window_directions: [],
      overall_light_level: undefined,
      draft_level: undefined,
    },
  });

  // Reset form when defaultValues change (for edit mode pre-filling)
  useEffect(() => {
    if (defaultValues && Object.keys(defaultValues).length > 0) {
      form.reset(defaultValues);
    }
  }, [defaultValues]);

  console.log("IndoorEnvironmentStep - Current form values:", form.getValues());
  console.log("IndoorEnvironmentStep - Form errors:", form.formState.errors);

  const handleSubmit = (data: z.infer<typeof indoorEnvironmentSchema>) => {
    console.log("IndoorEnvironmentStep - Form submitted with data:", data);
    onSubmit(data);
  };

  // Check if form is valid by looking at errors and required fields
  const isFormValid = () => {
    const values = form.getValues();
    const errors = form.formState.errors;
    
    // Check if there are any validation errors
    if (Object.keys(errors).length > 0) {
      return false;
    }
    
    // Check required fields are filled
    if (!values.window_directions || values.window_directions.length === 0) {
      return false;
    }
    
    return true;
  };

  return (
    <Card className="border-none shadow-md mb-4">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <CardContent className="pt-6 space-y-8">
            <div className="text-center mb-6">
              <h2 className="text-xl font-semibold">Indoor Environment</h2>
              <p className="text-gray-500 text-sm">
                Tell us about the conditions in this indoor space
              </p>
            </div>

            {/* Physical Characteristics Section */}
            <div className="space-y-4 py-4 px-4 rounded-lg bg-stone-50">
              <IndoorPhysicalCharacteristicsForm form={form} />
            </div>

            {/* Light Environment Section */}
            <div className="space-y-4 py-4 px-4 rounded-lg bg-yellow-50">
              <IndoorLightEnvironmentForm form={form} />
            </div>
          </CardContent>
          <CardFooter className="flex justify-between border-t pt-4 pb-4 bg-white sticky bottom-0">
            <Button
              type="button"
              variant="ghost"
              onClick={onBack}
            >
              <ArrowLeft className="mr-2 h-4 w-4" /> Back
            </Button>
            <Button 
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-700"
              disabled={!isFormValid()}
            >
              Continue <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
};

export default IndoorEnvironmentStep;
