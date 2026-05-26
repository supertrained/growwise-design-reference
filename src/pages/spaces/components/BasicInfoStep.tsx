
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { ArrowLeft, ArrowRight, Home, Sun } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useGardenToggle } from "@/context/GardenToggleContext";
import { basicInfoSchema } from "../schemas/addSpaceSchemas";

interface BasicInfoStepProps {
  onSubmit: (data: z.infer<typeof basicInfoSchema>) => void;
  onBack: () => void;
  defaultValues?: {
    name: string;
    is_indoor: boolean;
  };
  isEditMode?: boolean;
}

const BasicInfoStep = ({ onSubmit, onBack, defaultValues, isEditMode = false }: BasicInfoStepProps) => {
  const navigate = useNavigate();
  const { setActiveView } = useGardenToggle();
  const form = useForm<z.infer<typeof basicInfoSchema>>({
    resolver: zodResolver(basicInfoSchema),
    defaultValues: defaultValues || {
      name: "",
      is_indoor: true,
    },
  });

  // Reset form when defaultValues change (for edit mode pre-filling)
  useEffect(() => {
    if (defaultValues && defaultValues.name) {
      form.reset(defaultValues);
    }
  }, [defaultValues?.name, defaultValues?.is_indoor]);

  console.log("BasicInfoStep - Rendered with defaultValues:", defaultValues);
  console.log("BasicInfoStep - Current form values:", form.getValues());
  console.log("BasicInfoStep - Form errors:", form.formState.errors);

  const handleSubmit = (data: z.infer<typeof basicInfoSchema>) => {
    console.log("BasicInfoStep - Form submitted with data:", data);
    onSubmit(data);
  };

  // Watch the is_indoor value to determine theme colors
  const isIndoor = form.watch("is_indoor");

  return (
    <Card className="border-none shadow-md">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <CardContent className="pt-6 space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-xl font-semibold">
                {isEditMode ? "Update your planting space" : "Let's create a new planting space"}
              </h2>
            </div>

            {/* Basic Information Section */}
            <div className="space-y-4 py-4 px-4 rounded-lg bg-gray-50">
              <h3 className="font-semibold text-emerald-700 border-b border-emerald-200 pb-2">Basic Information</h3>
              
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Space Name</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        placeholder={isEditMode && defaultValues?.name ? defaultValues.name : "Enter space name"}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Location Type Section with Dynamic Theming */}
            <div className={`space-y-4 py-4 px-4 rounded-lg transition-all duration-300 ${
              isIndoor ? 'bg-blue-50' : 'bg-green-50'
            }`}>
              <h3 className={`font-semibold border-b pb-2 transition-all duration-300 ${
                isIndoor 
                  ? 'text-blue-700 border-blue-200' 
                  : 'text-green-700 border-green-200'
              }`}>
                Location Type
              </h3>
              
              <FormField
                control={form.control}
                name="is_indoor"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>
                      {isEditMode ? "Update your growing environment" : "Choose your growing environment"}
                    </FormLabel>
                    <div className="flex items-center space-x-4">
                      <div 
                        className={`flex items-center justify-center w-24 h-20 rounded-lg cursor-pointer transition-all duration-300 ${
                          field.value 
                            ? 'bg-blue-100 border-2 border-blue-500 shadow-md transform scale-105' 
                            : 'bg-white border-2 border-gray-200 hover:border-blue-300 hover:bg-blue-25'
                        }`} 
                        onClick={() => {
                          console.log("BasicInfoStep - Indoor selected");
                          field.onChange(true);
                        }}
                      >
                        <div className="flex flex-col items-center">
                          <Home className={`h-6 w-6 transition-colors duration-300 ${
                            field.value ? 'text-blue-600' : 'text-gray-400'
                          }`} />
                          <span className={`text-sm mt-1 font-medium transition-colors duration-300 ${
                            field.value ? 'text-blue-700' : 'text-gray-500'
                          }`}>
                            Indoor
                          </span>
                        </div>
                      </div>
                      <div 
                        className={`flex items-center justify-center w-24 h-20 rounded-lg cursor-pointer transition-all duration-300 ${
                          !field.value 
                            ? 'bg-green-100 border-2 border-green-500 shadow-md transform scale-105' 
                            : 'bg-white border-2 border-gray-200 hover:border-green-300 hover:bg-green-25'
                        }`} 
                        onClick={() => {
                          console.log("BasicInfoStep - Outdoor selected");
                          field.onChange(false);
                        }}
                      >
                        <div className="flex flex-col items-center">
                          <Sun className={`h-6 w-6 transition-colors duration-300 ${
                            !field.value ? 'text-green-600' : 'text-gray-400'
                          }`} />
                          <span className={`text-sm mt-1 font-medium transition-colors duration-300 ${
                            !field.value ? 'text-green-700' : 'text-gray-500'
                          }`}>
                            Outdoor
                          </span>
                        </div>
                      </div>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </CardContent>
          <CardFooter className="flex justify-between border-t pt-4">
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setActiveView('spaces');
                navigate('/garden');
              }}
            >
              <ArrowLeft className="mr-2 h-4 w-4" /> Back
            </Button>
            <Button 
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-700"
              disabled={!form.formState.isValid && form.formState.isSubmitted}
            >
              Continue <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
};

export default BasicInfoStep;
