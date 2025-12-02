'use client';
import { useState, useEffect } from 'react';
import type { DietPlanOutput } from '@/ai/schemas/diet-plan-schemas';

const DIET_PLAN_STORAGE_KEY = 'wellpath_diet_plan';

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

export const useDietPlanStore = () => {
  const [dietPlan, setDietPlanState] = useState<DietPlanOutput | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    setDietPlanState(getInitialState<DietPlanOutput | null>(DIET_PLAN_STORAGE_KEY, null));
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (isInitialized) {
      try {
        if (dietPlan) {
          window.localStorage.setItem(DIET_PLAN_STORAGE_KEY, JSON.stringify(dietPlan));
        } else {
          window.localStorage.removeItem(DIET_PLAN_STORAGE_KEY);
        }
      } catch (error) {
        console.error('Error setting diet plan in localStorage:', error);
      }
    }
  }, [dietPlan, isInitialized]);

  const setDietPlan = (plan: DietPlanOutput) => {
    setDietPlanState(plan);
  };

  const clearDietPlan = () => {
    setDietPlanState(null);
  };

  return {
    dietPlan,
    isInitialized,
    setDietPlan,
    clearDietPlan,
  };
};
