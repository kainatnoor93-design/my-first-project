'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Appointment } from '@/lib/types';
import { isSameDay, startOfDay } from 'date-fns';

const APPOINTMENTS_STORAGE_KEY = 'mediminder_appointments';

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

export const useAppointmentStore = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    setAppointments(getInitialState<Appointment[]>(APPOINTMENTS_STORAGE_KEY, []));
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (isInitialized) {
      try {
        window.localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(appointments));
      } catch (error) {
        console.error('Error setting appointments in localStorage:', error);
      }
    }
  }, [appointments, isInitialized]);

  const addAppointment = (appointment: Omit<Appointment, 'id' | 'status'>) => {
    const newAppointment: Appointment = { 
      ...appointment, 
      id: new Date().toISOString(),
      status: 'upcoming',
    };
    setAppointments(prev => [...prev, newAppointment].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime() || a.time.localeCompare(b.time)));
    return newAppointment;
  };

  const cancelAppointment = (appointmentId: string) => {
    setAppointments(prev =>
      prev.map(app =>
        app.id === appointmentId ? { ...app, status: 'canceled' } : app
      )
    );
  };
  
  const completeAppointment = (appointmentId: string) => {
    setAppointments(prev =>
      prev.map(app =>
        app.id === appointmentId ? { ...app, status: 'completed' } : app
      )
    );
  };

  const getAppointmentsForDate = useCallback((date: Date) => {
    return appointments.filter(app => isSameDay(new Date(app.date), date));
  }, [appointments]);
  
  const getUpcomingAppointments = useCallback(() => {
    const today = startOfDay(new Date());
    return appointments.filter(app => app.status === 'upcoming' && new Date(app.date) >= today);
  }, [appointments]);

  return {
    appointments,
    isInitialized,
    addAppointment,
    cancelAppointment,
    completeAppointment,
    getAppointmentsForDate,
    getUpcomingAppointments,
  };
};
