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
  const [medications, setMedications] = useState<Medication[]>([]);
  const [logs, setLogs] = useState<DosageLog[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    setMedications(getInitialState<Medication[]>(MEDS_STORAGE_KEY, []));
    setLogs(getInitialState<DosageLog[]>(LOGS_STORAGE_KEY, []));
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
    if (!isInitialized) return;

    const today = new Date();
    const todayStr = format(today, 'yyyy-MM-dd');
    let newLogsGenerated = false;

    setLogs(currentLogs => {
      const todaysLogsAlreadyGenerated = currentLogs.some(log => log.id.includes(todayStr));
      
      let logsToProcess = [...currentLogs];

      if (!todaysLogsAlreadyGenerated) {
        const generatedForToday: DosageLog[] = [];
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

              // Check if log already exists
              if (!currentLogs.find(l => l.id === logId) && !generatedForToday.find(l => l.id === logId)) {
                 generatedForToday.push({
                  id: logId,
                  medicationId: med.id,
                  medicationName: med.name,
                  scheduledAt: scheduledAt.toISOString(),
                  actionAt: null,
                  status: 'upcoming',
                });
                newLogsGenerated = true;
              }
            });
          }
        });

        if(generatedForToday.length > 0) {
          logsToProcess = [...logsToProcess, ...generatedForToday];
        }
      }

      // Mark past upcoming doses as missed
      let logsUpdated = false;
      const updatedLogs = logsToProcess.map(log => {
        if (log.status === 'upcoming' && new Date(log.scheduledAt) < new Date()) {
          logsUpdated = true;
          return { ...log, status: 'missed' };
        }
        return log;
      });

      if (newLogsGenerated || logsUpdated) {
        return updatedLogs;
      }
      
      return currentLogs;
    });

  }, [medications, isInitialized]);


  useEffect(() => {
    if (isInitialized) {
      generateTodaysDoses();
      const interval = setInterval(generateTodaysDoses, 60000);
      return () => clearInterval(interval);
    }
  }, [isInitialized, generateTodaysDoses]);
  

  const addMedication = (medication: Omit<Medication, 'id'>) => {
    const newMedication = { ...medication, id: new Date().toISOString() };
    setMedications(prev => [...prev, newMedication]);
  };
  
  const updateMedication = (updatedMed: Medication) => {
    setMedications(prev => prev.map(med => med.id === updatedMed.id ? updatedMed : med));
  };

  const deleteMedication = (medicationId: string) => {
    setMedications(prev => prev.filter(med => med.id !== medicationId));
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
      setMedications(prevMeds => prevMeds.map(m => m.id === medication.id ? { ...m, inventory: newInventory } : m));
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
  };
};
