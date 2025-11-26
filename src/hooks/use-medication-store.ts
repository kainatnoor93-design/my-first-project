'use client';

import { useState, useEffect, useCallback } from 'react';
import type { DosageLog, Medication } from '@/lib/types';
import { format, isSameDay, startOfDay } from 'date-fns';

const MEDS_STORAGE_KEY = 'mediminder_medications';
const LOGS_STORAGE_KEY = 'mediminder_logs';

const getInitialState = <T,>(key: string, defaultValue: T): T => {
  if (typeof window === 'undefined') {
    return defaultValue;
  }
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.warn(`Error reading localStorage key "${key}":`, error);
    return defaultValue;
  }
};

export const useMedicationStore = () => {
  const [medications, setMedications] = useState<Medication[]>(() =>
    getInitialState<Medication[]>(MEDS_STORAGE_KEY, [])
  );
  const [logs, setLogs] = useState<DosageLog[]>(() =>
    getInitialState<DosageLog[]>(LOGS_STORAGE_KEY, [])
  );
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (isInitialized) {
      try {
        window.localStorage.setItem(MEDS_STORAGE_KEY, JSON.stringify(medications));
      } catch (error) {
        console.error('Error setting medications in localStorage:', error);
      }
    }
  }, [medications, isInitialized]);

  useEffect(() => {
    if (isInitialized) {
      try {
        window.localStorage.setItem(LOGS_STORAGE_KEY, JSON.stringify(logs));
      } catch (error) {
        console.error('Error setting logs in localStorage:', error);
      }
    }
  }, [logs, isInitialized]);

  const generateTodaysDoses = useCallback(() => {
    const today = new Date();
    const todayStr = format(today, 'yyyy-MM-dd');
    const todaysLogs: DosageLog[] = [];
    
    medications.forEach(med => {
      const isDueToday = 
        med.schedule.frequency === 'daily' ||
        (med.schedule.frequency === 'specific_days' && med.schedule.days?.includes(today.getDay()));

      if (isDueToday) {
        med.schedule.times.forEach(time => {
          const [hours, minutes] = time.split(':');
          const scheduledAt = new Date(today);
          scheduledAt.setHours(parseInt(hours), parseInt(minutes), 0, 0);
          
          const logId = `${med.id}-${todayStr}-${time}`;

          // Check if log already exists in the current state
          const existingLog = logs.find(l => l.id === logId);

          if (!existingLog) {
            todaysLogs.push({
              id: logId,
              medicationId: med.id,
              medicationName: med.name,
              scheduledAt: scheduledAt.toISOString(),
              actionAt: null,
              status: 'upcoming',
            });
          }
        });
      }
    });

    if (todaysLogs.length > 0) {
        setLogs(prevLogs => {
            const newLogs = todaysLogs.filter(tl => !prevLogs.some(pl => pl.id === tl.id));
            return [...prevLogs, ...newLogs];
        });
    }

    // Mark past upcoming doses as missed
    setLogs(prevLogs => {
        let hasChanged = false;
        const updatedLogs = prevLogs.map(log => {
          if (log.status === 'upcoming' && new Date(log.scheduledAt) < new Date()) {
            hasChanged = true;
            return { ...log, status: 'missed' };
          }
          return log;
        });
        return hasChanged ? updatedLogs : prevLogs;
    });

  }, [medications, logs]);

  useEffect(() => {
    if (isInitialized) {
      generateTodaysDoses();
      const interval = setInterval(generateTodaysDoses, 60000); // Check every minute for missed doses
      return () => clearInterval(interval);
    }
  }, [isInitialized, generateTodaysDoses]);
  

  const addMedication = (medication: Omit<Medication, 'id'>) => {
    const newMedication = { ...medication, id: new Date().toISOString() };
    setMedications(prev => [...prev, newMedication]);
  };
  
  const updateMedication = (updatedMed: Medication) => {
    setMedications(prev => prev.map(med => med.id === updatedMed.id ? updatedMed : med));
    // After updating a medication, we might need to regenerate doses for today.
    // A simple way is to just call generateTodaysDoses, but that might lead to other issues.
    // For now, let's assume schedule changes will be reflected on the next day's generation.
    // A more robust solution might remove future logs for this med and regenerate them.
  };

  const deleteMedication = (medicationId: string) => {
    setMedications(prev => prev.filter(med => med.id !== medicationId));
    // Also remove any scheduled logs for today and the future for this medication
    const today = startOfDay(new Date());
    setLogs(prev => prev.filter(log => log.medicationId !== medicationId || new Date(log.scheduledAt) < today));
  };

  const logDosage = (logId: string, status: 'taken') => {
    const log = logs.find(l => l.id === logId);
    if (!log) return;

    const medication = medications.find(m => m.id === log.medicationId);
    
    setLogs(prev =>
      prev.map(l =>
        l.id === logId ? { ...l, status, actionAt: new Date().toISOString() } : l
      )
    );

    if (status === 'taken' && medication) {
      const newInventory = Math.max(0, medication.inventory - 1);
      updateMedication({ ...medication, inventory: newInventory });
    }
  };

  const getLogsForDate = useCallback((date: Date) => {
    return logs.filter(log => isSameDay(new Date(log.scheduledAt), date));
  }, [logs]);

  const getTodaysDoses = useCallback(() => {
    return getLogsForDate(new Date());
  }, [getLogsForDate]);

  return { 
    medications, 
    logs,
    isInitialized,
    addMedication, 
    updateMedication,
    deleteMedication,
    logDosage, 
    getTodaysDoses,
    getLogsForDate,
    setMedications, // For drag and drop reordering
  };
};
