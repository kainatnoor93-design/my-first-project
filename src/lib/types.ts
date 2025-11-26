export interface Medication {
  id: string;
  name: string;
  dosage: string; // e.g., "1 pill"
  schedule: {
    frequency: 'daily' | 'specific_days';
    times: string[]; // e.g., ["08:00", "20:00"]
    days?: number[]; // for specific_days, 0=Sun, 1=Mon, etc.
  };
  inventory: number; // total pills
  refillThreshold: number; // e.g., when 14 pills are left
}

export interface DosageLog {
  id: string;
  medicationId: string;
  medicationName: string;
  scheduledAt: string; // ISO string
  actionAt: string | null; // ISO string, null if missed and not yet acted upon
  status: 'taken' | 'missed' | 'upcoming';
}

export interface Appointment {
  id: string;
  date: string; // ISO string for the date part
  time: string; // "HH:mm" format
  patientName: string;
  notes?: string;
  status: 'upcoming' | 'completed' | 'canceled';
}
