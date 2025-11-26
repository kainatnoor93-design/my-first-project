'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { TimeSlotPicker } from '@/components/appointments/time-slot-picker';
import { useAppointmentStore } from '@/hooks/use-appointment-store';
import { AppointmentForm } from '@/components/appointments/appointment-form';
import { AppointmentList } from '@/components/appointments/appointment-list';
import { CalendarPlus, MessageSquareText } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';
import { Appointment } from '@/lib/types';

export default function AppointmentsPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [lastAppointment, setLastAppointment] = useState<Appointment | null>(null);
  const { getAppointmentsForDate } = useAppointmentStore();
  
  const bookedTimes = date ? getAppointmentsForDate(date).filter(a => a.status === 'upcoming').map(a => a.time) : [];

  const handleBookingSuccess = (appointment: Appointment) => {
    setSelectedTime(null);
    setLastAppointment(appointment);
  };

  const handleSendWhatsApp = () => {
    if (!lastAppointment) return;
    const whatsAppNumber = "923353264979"; // The number you provided
    const message = `New Appointment Booking:\n\nPatient: ${lastAppointment.patientName}\nDate: ${format(new Date(lastAppointment.date), 'MMMM d, yyyy')}\nTime: ${lastAppointment.time}\nNotes: ${lastAppointment.notes || 'None'}`;
    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${whatsAppNumber}?text=${encodedMessage}`;
    window.open(url, '_blank');
    setLastAppointment(null);
  }

  return (
    <div className="flex flex-col gap-8 p-4 md:p-8">
      <header>
        <h1 className="text-3xl font-bold text-foreground font-headline flex items-center gap-2">
            <CalendarPlus className="h-8 w-8 text-primary"/>
            Book an Appointment
        </h1>
        <p className="text-muted-foreground">scheduled a session with doctor</p>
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
                                setLastAppointment(null);
                            }}
                            className="rounded-md border"
                        />
                    </div>
                    
                    <div className="space-y-4">
                        {date && !lastAppointment && (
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
                         {selectedTime && !lastAppointment &&(
                           <button onClick={() => setSelectedTime(null)} className="text-sm text-primary hover:underline w-full mt-2">
                             Back to time slots
                           </button>
                         )}
                         {lastAppointment && (
                            <div className="text-center p-4 bg-accent/20 rounded-lg">
                                <h3 className="font-semibold text-lg text-accent-foreground">Appointment Booked!</h3>
                                <p className="text-muted-foreground text-sm mb-4">Click below to send the details via WhatsApp.</p>
                                <Button onClick={handleSendWhatsApp} className="w-full">
                                    <MessageSquareText className="mr-2"/>
                                    Notify on WhatsApp
                                </Button>
                                <button onClick={() => setLastAppointment(null)} className="text-sm text-primary hover:underline w-full mt-4">
                                 Book another appointment
                               </button>
                            </div>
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
