
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { EnhancedSelect, EnhancedSelectContent, EnhancedSelectItem, EnhancedSelectTrigger, EnhancedSelectValue } from '@/components/ui/enhanced-select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { Plant, PlantingSpace } from '@/types';

const plantDetailsSchema = z.object({
  custom_plant_name: z.string().min(1, 'Plant name is required'),
  custom_scientific_name: z.string().min(1, 'Scientific name is required'),
  space_id: z.string().min(1, 'Space is required'),
  planting_date: z.date(),
  maturity_stage: z.enum(['seed', 'seedling', 'young', 'mature']),
  notes: z.string().optional(),
});

type PlantDetailsFormData = z.infer<typeof plantDetailsSchema>;

interface PlantDetailsFormProps {
  plant: Plant;
  spaces: PlantingSpace[];
  onSubmit: (data: Partial<Plant>) => Promise<void>;
  onCancel: () => void;
}

const PlantDetailsForm = ({ plant, spaces, onSubmit, onCancel }: PlantDetailsFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<PlantDetailsFormData>({
    resolver: zodResolver(plantDetailsSchema),
    defaultValues: {
      custom_plant_name: plant.custom_plant_name || plant.plant_name,
      custom_scientific_name: plant.custom_scientific_name || plant.scientific_name,
      space_id: plant.space_id,
      planting_date: new Date(plant.planting_date),
      maturity_stage: (plant.maturity_stage as 'seed' | 'seedling' | 'young' | 'mature') || 'seed',
      notes: plant.notes || '',
    },
  });

  const handleSubmit = async (data: PlantDetailsFormData) => {
    setIsSubmitting(true);
    try {
      await onSubmit({
        ...plant,
        custom_plant_name: data.custom_plant_name,
        custom_scientific_name: data.custom_scientific_name,
        space_id: data.space_id,
        planting_date: data.planting_date.toISOString().split('T')[0],
        maturity_stage: data.maturity_stage,
        notes: data.notes || undefined,
      });
    } catch (error) {
      console.error('Failed to update plant:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Edit Plant Details</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="custom_plant_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Plant Name</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="custom_scientific_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Scientific Name</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="space_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Growing Space</FormLabel>
                  <EnhancedSelect onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <EnhancedSelectTrigger>
                        <EnhancedSelectValue placeholder="Select a space" />
                      </EnhancedSelectTrigger>
                    </FormControl>
                    <EnhancedSelectContent>
                      {spaces.map((space) => (
                        <EnhancedSelectItem key={space.id} value={space.id}>
                          {space.name} ({space.is_indoor ? 'Indoor' : 'Outdoor'})
                        </EnhancedSelectItem>
                      ))}
                    </EnhancedSelectContent>
                  </EnhancedSelect>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="maturity_stage"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Growth Stage</FormLabel>
                  <EnhancedSelect onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <EnhancedSelectTrigger>
                        <EnhancedSelectValue />
                      </EnhancedSelectTrigger>
                    </FormControl>
                    <EnhancedSelectContent>
                      <EnhancedSelectItem value="seed">Seed</EnhancedSelectItem>
                      <EnhancedSelectItem value="seedling">Seedling</EnhancedSelectItem>
                      <EnhancedSelectItem value="young">Young Plant</EnhancedSelectItem>
                      <EnhancedSelectItem value="mature">Mature Plant</EnhancedSelectItem>
                    </EnhancedSelectContent>
                  </EnhancedSelect>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="planting_date"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Planting Date</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant="outline"
                          className="w-full justify-start text-left font-normal"
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {field.value ? format(field.value, 'PPP') : 'Pick a date'}
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        captionLayout="dropdown"
                        fromYear={2000}
                        toYear={new Date().getFullYear()}
                        selected={field.value}
                        onSelect={field.onChange}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Personal Notes</FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      placeholder="Add your personal notes about this plant..."
                      className="min-h-[100px] resize-none"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex gap-4 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                disabled={isSubmitting}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="flex-1"
              >
                {isSubmitting ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default PlantDetailsForm;
