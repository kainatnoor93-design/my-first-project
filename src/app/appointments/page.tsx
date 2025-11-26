'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { TimeSlotPicker } from '@/components/appointments/time-slot-picker';
import { useAppointmentStore } from '@/hooks/use-appointment-store';
import { AppointmentForm } from '@/components/appointments/appointment-form';
import { AppointmentList } from '@/components/appointments/appointment-list';
import { CalendarPlus } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function AppointmentsPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const { getAppointmentsForDate } = useAppointmentStore();
  
  const bookedTimes = date ? getAppointmentsForDate(date).filter(a => a.status === 'upcoming').map(a => a.time) : [];

  const handleBookingSuccess = () => {
    setSelectedTime(null);
    // You might want to show a toast notification here
  };

  return (
    <div className="flex flex-col gap-8 p-4 md:p-8">
      <header>
        <h1 className="text-3xl font-bold text-foreground font-headline flex items-center gap-2">
            <CalendarPlus className="h-8 w-8 text-primary"/>
            Book an Appointment
        </h1>
        <p className="text-muted-foreground">Schedule a session with a dietitian.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
            <Card>
                <CardContent className="p-2 md:p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex justify-center">
                        <Calendar
                            mode="single"
                            selected={date}
                            onSelect={(d) => {
                                setDate(d);
                                setSelectedTime(null);
                            }}
                            className="rounded-md border"
                        />
                    </div>
                    
                    <div className="space-y-4">
                        {date && (
                            !selectedTime ? (
                                <TimeSlotPicker 
                                    date={date}
                                    bookedTimes={bookedTimes}
                                    selectedTime={selectedTime}
                                    onTimeSelect={setSelectedTime}
                                />
                            ) : (
                                <AppointmentForm 
                                    date={date}
                                    time={selectedTime}
                                    onBookingSuccess={handleBookingSuccess}
                                />
                            )
                        )}
                         {selectedTime && (
                           <button onClick={() => setSelectedTime(null)} className="text-sm text-primary hover:underline w-full mt-2">
                             Back to time slots
                           </button>
                         )}
                    </div>
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-1 space-y-4">
             <h2 className="text-2xl font-bold text-foreground font-headline">Your Appointments</h2>
             <Separator />
            <div className="max-h-[600px] overflow-y-auto pr-2">
              <AppointmentList />
            </div>
        </div>
      </div>
    </div>
  );
}
