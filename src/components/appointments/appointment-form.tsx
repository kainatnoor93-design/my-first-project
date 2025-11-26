'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '../ui/textarea';
import { useAppointmentStore } from '@/hooks/use-appointment-store';
import { format } from 'date-fns';
import { Appointment } from '@/lib/types';

const formSchema = z.object({
  patientName: z.string().min(2, 'Name must be at least 2 characters.'),
  notes: z.string().optional(),
});

interface AppointmentFormProps {
  date: Date;
  time: string;
  onBookingSuccess: (appointment: Appointment) => void;
}

export function AppointmentForm({ date, time, onBookingSuccess }: AppointmentFormProps) {
  const { addAppointment } = useAppointmentStore();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      patientName: 'John Doe',
      notes: '',
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    const newAppointment = addAppointment({
      date: date.toISOString(),
      time,
      ...values,
    });
    if (newAppointment) {
      onBookingSuccess(newAppointment);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <h3 className="text-lg font-semibold text-center">Confirm Booking</h3>
        <p className="text-center text-muted-foreground">
            You are booking an appointment for {format(date, 'MMMM d, yyyy')} at {time}.
        </p>
        <FormField
          control={form.control}
          name="patientName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Your Name</FormLabel>
              <FormControl>
                <Input placeholder="Enter your full name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="notes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Notes for the dietitian (optional)</FormLabel>
              <FormControl>
                <Textarea placeholder="Anything you want to mention beforehand?" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className='w-full'>Confirm Appointment</Button>
      </form>
    </Form>
  );
}
