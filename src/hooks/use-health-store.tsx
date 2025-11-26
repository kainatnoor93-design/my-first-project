'use client';

import { useState, useEffect, useCallback, createContext, useContext } from 'react';

interface Habit {
  id: number;
  text: string;
  completed: boolean;
}

interface HealthState {
  currentWeight: number;
  targetWeight: number;
  habits: Habit[];
  isInitialized: boolean;
  setCurrentWeight: (weight: number) => void;
  setTargetWeight: (weight: number) => void;
  toggleHabit: (id: number) => void;
}

const HEALTH_STORAGE_KEY = 'mediminder_health';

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

const defaultHabits: Habit[] = [
  { id: 1, text: 'Drink 8 glasses of water', completed: false },
  { id: 2, text: 'Exercise for 30 minutes', completed: false },
  { id: 3, text: 'Eat 5 servings of fruit and veg', completed: false },
  { id: 4, text: 'Get 8 hours of sleep', completed: false },
];

const HealthContext = createContext<HealthState | undefined>(undefined);

export const HealthProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, setState] = useState(() =>
    getInitialState(HEALTH_STORAGE_KEY, {
      currentWeight: 75,
      targetWeight: 70,
      habits: defaultHabits,
    })
  );
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (isInitialized) {
      try {
        // Reset habits daily
        const lastVisit = getInitialState<string>('last_visit_date', '');
        const today = new Date().toISOString().split('T')[0];
        if (lastVisit !== today) {
          setState(s => ({...s, habits: defaultHabits }));
          window.localStorage.setItem('last_visit_date', today);
        }
        window.localStorage.setItem(HEALTH_STORAGE_KEY, JSON.stringify(state));
      } catch (error) {
        console.error('Error saving health state to localStorage:', error);
      }
    }
  }, [state, isInitialized]);

  const setCurrentWeight = (weight: number) => {
    setState(s => ({ ...s, currentWeight: weight }));
  };

  const setTargetWeight = (weight: number) => {
    setState(s => ({ ...s, targetWeight: weight }));
  };

  const toggleHabit = (id: number) => {
    setState(s => ({
      ...s,
      habits: s.habits.map(h => (h.id === id ? { ...h, completed: !h.completed } : h)),
    }));
  };

  const value = {
    ...state,
    isInitialized,
    setCurrentWeight,
    setTargetWeight,
    toggleHabit,
  };

  return <HealthContext.Provider value={value}>{children}</HealthContext.Provider>;
};

export const useHealth = () => {
  const context = useContext(HealthContext);
  if (context === undefined) {
    throw new Error('useHealth must be used within a HealthProvider');
  }
  return context;
};
