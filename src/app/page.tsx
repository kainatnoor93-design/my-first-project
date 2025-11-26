'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useMedicationStore } from '@/hooks/use-medication-store';
import { AlertCircle, Bell, CheckCircle2, Pill, History } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { differenceInDays, format, isToday } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function DashboardPage() {
  const { medications, logDosage, getTodaysDoses, getLogsForDate } = useMedicationStore();

  const upcomingDoses = useMemo(() => {
    return getTodaysDoses().sort((a, b) => a.scheduledAt.localeCompare(b.scheduledAt));
  }, [getTodaysDoses]);

  const refillAlerts = useMemo(() => {
    return medications.filter(med => med.inventory > 0 && med.inventory <= med.refillThreshold);
  }, [medications]);

  const adherence = useMemo(() => {
    const todayLogs = getLogsForDate(new Date());
    const takenCount = todayLogs.filter(log => log.status === 'taken').length;
    const totalDoses = upcomingDoses.length;
    if (totalDoses === 0) return 100;
    return Math.round((takenCount / totalDoses) * 100);
  }, [getLogsForDate, upcomingDoses]);

  const handleTakeDose = (logId: string) => {
    logDosage(logId, 'taken');
  };

  return (
    <div className="flex flex-col gap-8 p-4 md:p-8">
      <header>
        <h1 className="text-3xl font-bold text-foreground font-headline">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's your medication summary for today.</p>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Pill className="text-primary" />
              Today's Schedule
            </CardTitle>
            <CardDescription>
              {upcomingDoses.length > 0
                ? `You have ${upcomingDoses.length} dose(s) scheduled for today.`
                : 'You have no medication scheduled for today.'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {upcomingDoses.length > 0 ? (
              <ul className="space-y-4">
                {upcomingDoses.map(log => {
                  const isPast = new Date() > new Date(log.scheduledAt) && log.status === 'upcoming';
                  return (
                  <li key={log.id} className={`flex items-center justify-between p-3 rounded-lg transition-colors ${log.status === 'taken' ? 'bg-accent/50' : 'bg-card'}`}>
                    <div className="flex items-center gap-4">
                       <div className={`p-2 rounded-full ${log.status === 'taken' ? 'bg-accent' : 'bg-secondary'}`}>
                        {log.status === 'taken' ? <CheckCircle2 className="text-accent-foreground" /> : <Bell className="text-secondary-foreground" />}
                      </div>
                      <div>
                        <p className="font-semibold">{log.medicationName}</p>
                        <p className="text-sm text-muted-foreground">
                          Scheduled for {format(new Date(log.scheduledAt), 'p')}
                        </p>
                      </div>
                    </div>
                    {log.status === 'upcoming' ? (
                      <Button size="sm" onClick={() => handleTakeDose(log.id)}>
                        <CheckCircle2 className="mr-2 h-4 w-4" /> Mark as Taken
                      </Button>
                    ) : (
                       <Badge variant={log.status === 'taken' ? 'default' : 'destructive'} className={`${log.status === 'taken' && 'bg-accent text-accent-foreground'}`}>
                        {log.status === 'taken' ? `Taken at ${format(new Date(log.actionAt!), 'p')}` : 'Missed'}
                       </Badge>
                    )}
                  </li>
                )})}
              </ul>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <CheckCircle2 className="mx-auto h-12 w-12" />
                <p className="mt-2">All clear for today!</p>
                <Button variant="outline" asChild className="mt-4">
                   <Link href="/medications">
                    Manage Medications
                   </Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="text-destructive" />
                Refill Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              {refillAlerts.length > 0 ? (
                <ul className="space-y-3">
                  {refillAlerts.map(med => (
                    <li key={med.id} className="flex justify-between items-center text-sm p-2 bg-destructive/10 rounded-md">
                      <div>
                        <p className="font-semibold">{med.name}</p>
                        <p className="text-destructive">{med.inventory} doses remaining</p>
                      </div>
                      <Button size="sm" variant="ghost" asChild>
                        <Link href="/medications">Refill</Link>
                      </Button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground text-center py-4">No refill alerts.</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="text-primary" />
                Adherence
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-4xl font-bold font-headline text-primary">{adherence}%</p>
              <p className="text-sm text-muted-foreground">doses taken on time today.</p>
               <Button variant="outline" asChild className="mt-4 w-full">
                   <Link href="/history">
                    View Full History
                   </Link>
                </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
