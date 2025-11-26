'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useMedicationStore } from '@/hooks/use-medication-store';
import { Medication } from '@/lib/types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { ToggleGroup, ToggleGroupItem } from '../ui/toggle-group';
import { useEffect } from 'react';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  dosage: z.string().min(1, 'Dosage is required.'),
  inventory: z.coerce.number().min(0, 'Inventory cannot be negative.'),
  refillThreshold: z.coerce.number().min(0, 'Threshold cannot be negative.'),
  schedule: z.object({
    frequency: z.enum(['daily', 'specific_days']),
    times: z.array(z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format (HH:MM)'))
      .min(1, "At least one time is required"),
    days: z.array(z.string()).optional(),
  }),
});

type FormValues = z.infer<typeof formSchema>;

const daysOfWeek = [
  { value: '0', label: 'S' },
  { value: '1', label: 'M' },
  { value: '2', label: 'T' },
  { value: '3', label: 'W' },
  { value: '4', label: 'T' },
  { value: '5', label: 'F' },
  { value: '6', label: 'S' },
];

interface AddMedicationFormProps {
  setDialogOpen: (open: boolean) => void;
  medicationToEdit?: Medication | null;
}

export function AddMedicationForm({ setDialogOpen, medicationToEdit }: AddMedicationFormProps) {
  const { addMedication, updateMedication } = useMedicationStore();
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: medicationToEdit ? {
      ...medicationToEdit,
      schedule: {
        ...medicationToEdit.schedule,
        days: medicationToEdit.schedule.days?.map(String)
      }
    } : {
      name: '',
      dosage: '',
      inventory: 30,
      refillThreshold: 7,
      schedule: {
        frequency: 'daily',
        times: ['08:00'],
        days: [],
      },
    },
  });

  const frequency = form.watch('schedule.frequency');
  
  useEffect(() => {
    if (frequency === 'daily') {
        form.setValue('schedule.days', []);
    }
  }, [frequency, form]);

  const onSubmit = (values: FormValues) => {
    const medicationData = {
        ...values,
        schedule: {
            ...values.schedule,
            days: values.schedule.days?.map(Number),
        }
    } as Omit<Medication, 'id'>;
    
    if (medicationToEdit) {
      updateMedication({ ...medicationData, id: medicationToEdit.id });
    } else {
      addMedication(medicationData);
    }
    
    setDialogOpen(false);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Medication Name</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Atorvastatin" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="dosage"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Dosage</FormLabel>
              <FormControl>
                <Input placeholder="e.g., 1 tablet, 20mg" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="inventory"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Inventory</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="e.g., 30" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="refillThreshold"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Refill Alert At</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="e.g., 7" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        
        <FormField
            control={form.control}
            name="schedule.frequency"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Frequency</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="specific_days">Specific days of week</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

        {frequency === 'specific_days' && (
          <FormField
            control={form.control}
            name="schedule.days"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Days of the Week</FormLabel>
                <FormControl>
                    <ToggleGroup type="multiple" variant="outline" className="justify-start" value={field.value} onValueChange={field.onChange}>
                      {daysOfWeek.map(day => (
                        <ToggleGroupItem key={day.value} value={day.value} aria-label={day.label}>
                          {day.label}
                        </ToggleGroupItem>
                      ))}
                    </ToggleGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
        
        <FormField
          control={form.control}
          name="schedule.times.0"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Time</FormLabel>
              <FormControl>
                <Input type="time" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit">{medicationToEdit ? 'Save Changes' : 'Add Medication'}</Button>
      </form>
    </Form>
  );
}
