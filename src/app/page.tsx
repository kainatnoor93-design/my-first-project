'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useMedicationStore } from '@/hooks/use-medication-store';
import { Bell, CheckCircle2, Pill } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';
import Link from 'next/link';
import { WeightGoalCard } from '@/components/dashboard/weight-goal-card';
import { DailyHabitsCard } from '@/components/dashboard/daily-habits-card';
import { MotivationalQuote } from '@/components/dashboard/motivational-quote';
import { HealthProvider } from '@/hooks/use-health-store';

export default function DashboardPage() {
  const { logDosage, getTodaysDoses } = useMedicationStore();

  const upcomingDoses = useMemo(() => {
    return getTodaysDoses().sort((a, b) => a.scheduledAt.localeCompare(b.scheduledAt));
  }, [getTodaysDoses]);

  const handleTakeDose = (logId: string) => {
    logDosage(logId, 'taken');
  };

  return (
    <HealthProvider>
      <div className="flex flex-col gap-8 p-4 md:p-8">
        <header>
          <h1 className="text-3xl font-bold text-foreground font-headline">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's your wellness summary.</p>
        </header>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
             <MotivationalQuote />
             <WeightGoalCard />
             <DailyHabitsCard />
          </div>

          <div className="space-y-6">
            <Card>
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
                    {upcomingDoses.map(log => (
                      <li key={log.id} className={`flex items-center justify-between p-3 rounded-lg transition-colors ${log.status === 'taken' ? 'bg-green-100 dark:bg-green-900/30' : 'bg-card'}`}>
                        <div className="flex items-center gap-4">
                          <div className={`p-2 rounded-full ${log.status === 'taken' ? 'bg-green-500 text-white' : 'bg-secondary'}`}>
                            {log.status === 'taken' ? <CheckCircle2 /> : <Bell />}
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
                          <span className={`text-xs font-semibold ${log.status === 'taken' ? 'text-green-600' : 'text-red-500'}`}>
                            {log.status === 'taken' ? `Taken at ${format(new Date(log.actionAt!), 'p')}` : 'Missed'}
                          </span>
                        )}
                      </li>
                    ))}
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
          </div>
        </div>
      </div>
    </HealthProvider>
  );
}
