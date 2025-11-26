'use client';

import { useState } from 'react';
import { HistoryTable } from '@/components/medications/history-table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar as CalendarIcon, History } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { useMedicationStore } from '@/hooks/use-medication-store';

export default function HistoryPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const { getLogsForDate } = useMedicationStore();
  const logs = date ? getLogsForDate(date) : [];

  return (
    <div className="flex flex-col gap-8 p-4 md:p-8">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground font-headline">Dosage History</h1>
          <p className="text-muted-foreground">Review your medication adherence over time.</p>
        </div>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant={"outline"}
              className={cn(
                "w-[280px] justify-start text-left font-normal",
                !date && "text-muted-foreground"
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {date ? format(date, "PPP") : <span>Pick a date</span>}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </header>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="text-primary"/>
            Logs for {date ? format(date, "MMMM d, yyyy") : "..."}
          </CardTitle>
          <CardDescription>
            A log of all scheduled doses for the selected date.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <HistoryTable logs={logs} />
        </CardContent>
      </Card>
    </div>
  );
}
