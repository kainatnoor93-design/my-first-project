'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { useHealth } from '@/hooks/use-health-store';
import { Target } from 'lucide-react';

export function DailyHabitsCard() {
  const { habits, toggleHabit, isInitialized } = useHealth();

  if (!isInitialized) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Target className="text-primary"/>
            Daily Habits
        </CardTitle>
        <CardDescription>Stay on track by completing your daily wellness goals.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {habits.map((habit) => (
            <div key={habit.id} className="flex items-center space-x-3 rounded-lg bg-secondary/50 p-3">
              <Checkbox
                id={`habit-${habit.id}`}
                checked={habit.completed}
                onCheckedChange={() => toggleHabit(habit.id)}
              />
              <label
                htmlFor={`habit-${habit.id}`}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {habit.text}
              </label>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
