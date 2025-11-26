'use client';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { DosageLog } from '@/lib/types';
import { format } from 'date-fns';
import { CheckCircle2, AlertCircle, Clock } from 'lucide-react';

interface HistoryTableProps {
  logs: DosageLog[];
}

const statusConfig = {
    taken: {
        label: 'Taken',
        icon: <CheckCircle2 className="h-4 w-4 text-accent-foreground" />,
        badgeClass: 'bg-accent text-accent-foreground hover:bg-accent'
    },
    missed: {
        label: 'Missed',
        icon: <AlertCircle className="h-4 w-4 text-destructive-foreground" />,
        badgeClass: 'bg-destructive text-destructive-foreground hover:bg-destructive'
    },
    upcoming: {
        label: 'Upcoming',
        icon: <Clock className="h-4 w-4 text-secondary-foreground" />,
        badgeClass: 'bg-secondary text-secondary-foreground hover:bg-secondary'
    }
}

export function HistoryTable({ logs }: HistoryTableProps) {

  if (logs.length === 0) {
    return (
        <div className="text-center py-12 border-2 border-dashed rounded-lg">
            <p className="text-muted-foreground">No logs found for this date.</p>
        </div>
    )
  }
    
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Medication</TableHead>
          <TableHead>Scheduled Time</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Action Time</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {logs.sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime()).map((log) => (
          <TableRow key={log.id}>
            <TableCell className="font-medium">{log.medicationName}</TableCell>
            <TableCell>{format(new Date(log.scheduledAt), 'p')}</TableCell>
            <TableCell>
              <Badge className={cn('gap-1', statusConfig[log.status].badgeClass)}>
                {statusConfig[log.status].icon}
                {statusConfig[log.status].label}
              </Badge>
            </TableCell>
            <TableCell>
              {log.actionAt ? format(new Date(log.actionAt), 'p') : 'N/A'}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
