
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ArrowLeft, Loader2, Settings } from "lucide-react";
import { UseFormReturn } from "react-hook-form";
import { PreferencesData } from "../schemas/signupSchemas";

interface PreferencesStepProps {
  form: UseFormReturn<PreferencesData>;
  onSubmit: (data: PreferencesData) => void;
  onBack: () => void;
  isLoading: boolean;
}

export const PreferencesStep = ({
  form,
  onSubmit,
  onBack,
  isLoading,
}: PreferencesStepProps) => {
  return (
    <Card className="border-none shadow-lg rounded-xl">
      <CardHeader className="text-center">
        <Settings className="mx-auto h-12 w-12 text-emerald-600 mb-2" />
        <CardTitle className="text-2xl">Measurement Preferences</CardTitle>
        <CardDescription>Choose how you'd like to see measurements</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="weight"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel>Weight</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex space-x-2"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="metric" id="weight-metric" />
                        <label htmlFor="weight-metric" className="text-base">
                          Metric (g, kg)
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="imperial" id="weight-imperial" />
                        <label htmlFor="weight-imperial" className="text-base">
                          Imperial (oz, lb)
                        </label>
                      </div>
                    </RadioGroup>
                  </FormControl>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="volume"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel>Volume</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex space-x-2"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="metric" id="volume-metric" />
                        <label htmlFor="volume-metric" className="text-base">
                          Metric (ml, L)
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="imperial" id="volume-imperial" />
                        <label htmlFor="volume-imperial" className="text-base">
                          Imperial (fl oz, gal)
                        </label>
                      </div>
                    </RadioGroup>
                  </FormControl>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="temperature"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel>Temperature</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex space-x-2"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem
                          value="celsius"
                          id="temperature-celsius"
                        />
                        <label htmlFor="temperature-celsius" className="text-base">
                          Celsius (°C)
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem
                          value="fahrenheit"
                          id="temperature-fahrenheit"
                        />
                        <label
                          htmlFor="temperature-fahrenheit"
                          className="text-base"
                        >
                          Fahrenheit (°F)
                        </label>
                      </div>
                    </RadioGroup>
                  </FormControl>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="distance"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel>Distance</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex space-x-2"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="metric" id="distance-metric" />
                        <label htmlFor="distance-metric" className="text-base">
                          Metric (cm, m)
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem
                          value="imperial"
                          id="distance-imperial"
                        />
                        <label htmlFor="distance-imperial" className="text-base">
                          Imperial (in, ft)
                        </label>
                      </div>
                    </RadioGroup>
                  </FormControl>
                </FormItem>
              )}
            />

            <div className="flex justify-between pt-4">
              <Button type="button" variant="ghost" onClick={onBack}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              <Button 
                type="submit" 
                className="bg-emerald-600 hover:bg-emerald-700"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating Account...
                  </>
                ) : (
                  "Create Account"
                )}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};
