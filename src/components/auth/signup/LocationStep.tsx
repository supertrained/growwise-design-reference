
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
  FormDescription,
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
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { UseFormReturn } from "react-hook-form";
import { LocationData } from "../schemas/signupSchemas";
import { timezones } from "../constants/timezones";
import { useMeasurements } from "@/hooks/useMeasurements";
import AddressAutocomplete from "@/components/profile/AddressAutocomplete";
import { useEffect } from "react";

interface LocationStepProps {
  form: UseFormReturn<LocationData>;
  onSubmit: (data: LocationData) => void;
  onBack: () => void;
  isLoading?: boolean;
}

export const LocationStep = ({
  form,
  onSubmit,
  onBack,
  isLoading = false,
}: LocationStepProps) => {
  const { getHardinessZoneOptions } = useMeasurements();

  const handleAddressChange = (address: string, coordinates?: { lat: number; lng: number }, timezone?: string) => {
    form.setValue("address", address);
    if (coordinates) {
      form.setValue("coordinates", coordinates);
    }
    if (timezone) {
      form.setValue("timezone", timezone);
      console.log("Auto-selected timezone:", timezone);
      // Trigger form validation to show the updated timezone
      form.trigger("timezone");
    }
  };

  // Watch for timezone changes to ensure the select shows the current value
  const currentTimezone = form.watch("timezone");

  useEffect(() => {
    // Ensure the form re-renders when timezone changes
    if (currentTimezone) {
      form.trigger("timezone");
    }
  }, [currentTimezone, form]);

  return (
    <Card className="border-none shadow-lg rounded-xl">
      <CardHeader className="text-center">
        <MapPin className="mx-auto h-12 w-12 text-emerald-600 mb-2" />
        <CardTitle className="text-2xl">Garden Location</CardTitle>
        <CardDescription>Help us provide personalized growing advice</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form 
            onSubmit={form.handleSubmit(onSubmit)} 
            className="space-y-4"
            onChange={() => form.trigger()}
          >
            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Address</FormLabel>
                  <FormControl>
                    <AddressAutocomplete
                      value={field.value}
                      onChange={handleAddressChange}
                      placeholder="123 Garden Street, City, State"
                    />
                  </FormControl>
                  <FormDescription>
                    We use this to provide weather and seasonal guidance
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="timezone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Timezone</FormLabel>
                  <EnhancedSelect 
                    value={field.value || ""} 
                    onValueChange={(value) => {
                      field.onChange(value);
                      console.log("Timezone manually selected:", value);
                    }}
                  >
                    <FormControl>
                      <EnhancedSelectTrigger>
                        <EnhancedSelectValue 
                          placeholder="Select your timezone"
                        />
                      </EnhancedSelectTrigger>
                    </FormControl>
                    <EnhancedSelectContent>
                      {timezones.map((timezone) => (
                        <EnhancedSelectItem key={timezone.value} value={timezone.value}>
                          {timezone.label}
                        </EnhancedSelectItem>
                      ))}
                    </EnhancedSelectContent>
                  </EnhancedSelect>
                  <FormDescription>
                    {currentTimezone 
                      ? "Timezone automatically detected from your address" 
                      : "Timezone will be automatically detected when you select an address"
                    }
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="hardiness_zone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Hardiness Zone</FormLabel>
                  <EnhancedSelect 
                    value={field.value || ""} 
                    onValueChange={(value) => {
                      field.onChange(value);
                      console.log("Hardiness zone selected:", value);
                    }}
                  >
                    <FormControl>
                      <EnhancedSelectTrigger>
                        <EnhancedSelectValue placeholder="Select your hardiness zone" />
                      </EnhancedSelectTrigger>
                    </FormControl>
                    <EnhancedSelectContent className="max-h-60">
                      {getHardinessZoneOptions().map((zone) => (
                        <EnhancedSelectItem key={zone.value} value={zone.value}>
                          {zone.label}
                        </EnhancedSelectItem>
                      ))}
                    </EnhancedSelectContent>
                   </EnhancedSelect>
                   <FormDescription>
                     Your hardiness zone determines which plants will thrive in your climate. Find yours by searching "USDA hardiness zone [your location]" online. This helps the Sage garden companion provide accurate plant recommendations.
                   </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-between pt-4">
              <Button type="button" variant="ghost" onClick={onBack} disabled={isLoading}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              <Button 
                type="submit" 
                className="bg-emerald-600 hover:bg-emerald-700"
                disabled={!form.formState.isValid || form.formState.isSubmitting || isLoading}
              >
                {isLoading ? "Creating Account..." : "Continue"} <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};
