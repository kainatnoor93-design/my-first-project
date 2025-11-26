'use client';
import { useAppointmentStore } from '@/hooks/use-appointment-store';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { CalendarCheck, CalendarX, CheckCircle, Clock } from 'lucide-react';

const statusConfig = {
    upcoming: {
        label: 'Upcoming',
        icon: <Clock className="h-4 w-4" />,
        badgeClass: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
    },
    completed: {
        label: 'Completed',
        icon: <CheckCircle className="h-4 w-4" />,
        badgeClass: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
    },
    canceled: {
        label: 'Canceled',
        icon: <CalendarX className="h-4 w-4" />,
        badgeClass: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
    }
}


export function AppointmentList() {
    const { appointments, cancelAppointment, isInitialized } = useAppointmentStore();
    
    if (!isInitialized) {
        return <p>Loading appointments...</p>
    }

    if (appointments.length === 0) {
        return (
            <Card className="text-center py-12 border-2 border-dashed">
                <CardHeader>
                    <CardTitle className="flex justify-center items-center gap-2">
                         <CalendarCheck className="h-8 w-8 text-primary"/>
                         No Appointments Yet
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">You have no upcoming or past appointments.</p>
                    <p className="text-sm text-muted-foreground">Use the calendar to book your first one.</p>
                </CardContent>
            </Card>
        );
    }
    
    return (
        <div className="space-y-4">
            {appointments.map(app => (
                <Card key={app.id} className={cn("transition-all", app.status !== 'upcoming' && 'opacity-60')}>
                    <CardHeader className="flex flex-row items-center justify-between">
                         <div>
                            <CardTitle>{format(new Date(app.date), 'EEEE, MMMM d, yyyy')}</CardTitle>
                            <CardDescription>at {app.time}</CardDescription>
                         </div>
                         <Badge className={cn('gap-1.5', statusConfig[app.status].badgeClass)}>
                            {statusConfig[app.status].icon}
                            {statusConfig[app.status].label}
                         </Badge>
                    </CardHeader>
                    <CardContent className="flex items-center justify-between">
                        <div>
                            <p className="font-semibold">{app.patientName}</p>
                            {app.notes && <p className="text-sm text-muted-foreground mt-1 italic">"{app.notes}"</p>}
                        </div>
                        {app.status === 'upcoming' && (
                            <Button variant="outline" size="sm" onClick={() => cancelAppointment(app.id)}>
                                <CalendarX className="mr-2 h-4 w-4" />
                                Cancel
                            </Button>
                        )}
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
