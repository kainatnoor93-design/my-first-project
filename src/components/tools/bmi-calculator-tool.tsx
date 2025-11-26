'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { HeartPulse, Scale } from 'lucide-react';
import { cn } from '@/lib/utils';

const formSchema = z.object({
  age: z.coerce.number().min(1, "Age must be a positive number."),
  unit: z.enum(['metric', 'imperial']),
  heightCm: z.coerce.number().optional(),
  heightFt: z.coerce.number().optional(),
  heightIn: z.coerce.number().optional(),
  weightKg: z.coerce.number().optional(),
  weightLb: z.coerce.number().optional(),
}).refine(data => {
    if (data.unit === 'metric') {
        return data.heightCm && data.heightCm > 0 && data.weightKg && data.weightKg > 0;
    }
    if (data.unit === 'imperial') {
        return data.heightFt && data.heightFt > 0 && data.weightLb && data.weightLb > 0;
    }
    return false;
}, {
    message: "Please fill in all required fields for the selected unit system.",
    path: ['unit'],
});

type BmiResult = {
  value: number;
  category: string;
  color: string;
};

export function BmiCalculatorTool() {
  const [result, setResult] = useState<BmiResult | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      age: undefined,
      unit: 'metric',
      heightCm: undefined,
      heightFt: undefined,
      heightIn: 0,
      weightKg: undefined,
      weightLb: undefined,
    },
  });

  const unit = form.watch('unit');

  function onSubmit(values: z.infer<typeof formSchema>) {
    let bmi = 0;
    if (values.unit === 'metric' && values.heightCm && values.weightKg) {
      const heightInMeters = values.heightCm / 100;
      bmi = values.weightKg / (heightInMeters * heightInMeters);
    } else if (values.unit === 'imperial' && values.heightFt && values.weightLb) {
      const heightInInches = (values.heightFt * 12) + (values.heightIn || 0);
      bmi = (values.weightLb / (heightInInches * heightInInches)) * 703;
    }

    if (bmi > 0) {
        let category = '';
        let color = '';
        if (bmi < 18.5) {
            category = 'Underweight';
            color = 'text-blue-500';
        } else if (bmi >= 18.5 && bmi < 25) {
            category = 'Normal weight';
            color = 'text-green-500';
        } else if (bmi >= 25 && bmi < 30) {
            category = 'Overweight';
            color = 'text-yellow-500';
        } else {
            category = 'Obese';
            color = 'text-red-500';
        }
        setResult({ value: parseFloat(bmi.toFixed(1)), category, color });
    }
  }
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>BMI Calculator</CardTitle>
        <CardDescription>Calculate your Body Mass Index (BMI) to assess your body fat based on your height and weight.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
             <div className="grid grid-cols-2 gap-4">
               <FormField
                control={form.control}
                name="age"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Age</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 25" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="unit"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Unit System</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a unit system" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="metric">Metric (kg, cm)</SelectItem>
                        <SelectItem value="imperial">Imperial (lb, ft, in)</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {unit === 'metric' ? (
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="weightKg"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Weight (kg)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 70" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="heightCm"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Height (cm)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 175" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <FormField
                  control={form.control}
                  name="weightLb"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Weight (lb)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 155" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className='flex gap-2 items-end'>
                    <FormField
                    control={form.control}
                    name="heightFt"
                    render={({ field }) => (
                        <FormItem className='flex-grow'>
                        <FormLabel>Height (ft & in)</FormLabel>
                        <FormControl>
                            <Input type="number" placeholder="e.g., 5" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="heightIn"
                    render={({ field }) => (
                        <FormItem>
                        <FormControl>
                            <Input type="number" placeholder="e.g., 9" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                </div>
              </div>
            )}
            
            <Button type="submit">
                <Scale className="mr-2 h-4 w-4" />
                Calculate BMI
            </Button>
          </form>
        </Form>
        {form.formState.errors.unit && <p className="mt-4 text-destructive text-sm">{form.formState.errors.unit.message}</p>}


        {result && (
          <div className="mt-8">
            <Card className="bg-secondary/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <HeartPulse className="h-5 w-5 text-primary"/>
                  Your BMI Result
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                  <p className={cn("text-5xl font-bold font-headline", result.color)}>{result.value}</p>
                  <p className={cn("text-lg font-semibold mt-2", result.color)}>{result.category}</p>
                  <p className="text-xs text-muted-foreground mt-2">A healthy BMI range is typically 18.5 to 24.9.</p>
              </CardContent>
            </Card>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
